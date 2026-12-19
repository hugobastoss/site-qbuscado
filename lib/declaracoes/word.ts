import type { DadosEmissao, DeclaracaoMontada, Paragrafo } from "@/lib/declaracoes/tipos";

/**
 * Gera o .docx no próprio navegador. A biblioteca `docx` só é carregada quando
 * a pessoa clica em "Baixar Word" (import dinâmico), para não pesar na página.
 *
 * Medidas em twips (1 cm = 567) e tamanho de fonte em meios-pontos (11 pt = 22).
 */
const CM = 567;
const LINHA_DA_ASSINATURA = "_".repeat(48);

export async function gerarWord(
  declaracoes: DeclaracaoMontada[],
  emissao: DadosEmissao,
  rodape: string[],
): Promise<Blob> {
  const {
    AlignmentType,
    Document,
    Footer,
    Header,
    ImageRun,
    Packer,
    Paragraph,
    TextRun,
  } = await import("docx");

  function runs(p: Paragrafo, extra: { size?: number } = {}) {
    return p.trechos.map((t) => new TextRun({ text: t.texto, bold: t.negrito, ...extra }));
  }

  function cabecalhoDaPagina() {
    if (!emissao.timbrado || !emissao.logo) return undefined;
    const { dataUrl, largura, altura } = emissao.logo;
    // 2 cm de altura (75 px a 96 dpi), sem passar de 16 cm de largura.
    let h = 75;
    let w = (largura / altura) * h;
    if (w > 605) {
      w = 605;
      h = (altura / largura) * w;
    }
    return new Header({
      children: [
        new Paragraph({
          alignment: AlignmentType.LEFT,
          children: [
            new ImageRun({
              type: "png",
              data: dataUrl,
              transformation: { width: Math.round(w), height: Math.round(h) },
              altText: { name: "Logotipo", description: "Logotipo da empresa", title: "Logotipo" },
            }),
          ],
        }),
      ],
    });
  }

  function rodapeDaPagina() {
    if (!emissao.timbrado || rodape.length === 0) return undefined;
    return new Footer({
      children: rodape.map(
        (linha, i) =>
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 0 },
            children: [new TextRun({ text: linha, bold: i === 0, size: 15, color: "808080" })],
          }),
      ),
    });
  }

  const secoes = declaracoes.map((d) => {
    const filhos: InstanceType<typeof Paragraph>[] = [];

    d.cabecalho.forEach((p, i) => {
      filhos.push(new Paragraph({ spacing: { after: i === d.cabecalho.length - 1 ? 200 : 0 }, children: runs(p) }));
    });
    if (d.objeto) {
      filhos.push(new Paragraph({ alignment: AlignmentType.JUSTIFIED, spacing: { after: 280 }, children: runs(d.objeto) }));
    }
    filhos.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        keepNext: true,
        spacing: { before: d.cabecalho.length || d.objeto ? 120 : 0, after: 280 },
        children: [new TextRun({ text: d.titulo.toUpperCase(), bold: true })],
      }),
    );
    for (const p of d.corpo) {
      filhos.push(
        p.tipo === "item"
          ? new Paragraph({
              alignment: AlignmentType.JUSTIFIED,
              indent: { left: CM },
              spacing: { after: 80, line: 312 },
              children: runs(p),
            })
          : new Paragraph({
              alignment: AlignmentType.JUSTIFIED,
              indent: p.tipo === "texto" ? { firstLine: Math.round(1.25 * CM) } : undefined,
              spacing: { after: 160, line: 336 },
              children: runs(p),
            }),
      );
    }
    filhos.push(
      new Paragraph({ spacing: { before: 240, after: 800 }, keepNext: true, children: [new TextRun(d.localData)] }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        keepNext: true,
        spacing: { after: 40 },
        children: [new TextRun(LINHA_DA_ASSINATURA)],
      }),
      ...d.assinatura.map(
        (linha, i) =>
          new Paragraph({
            alignment: AlignmentType.CENTER,
            keepNext: i < d.assinatura.length - 1,
            spacing: { after: 0 },
            children: [new TextRun({ text: linha, bold: i === 0 })],
          }),
      ),
    );
    if (d.segundaAssinatura) {
      const { titulo, linhas } = d.segundaAssinatura;
      filhos.push(
        new Paragraph({ spacing: { before: 480, after: 800 }, keepNext: true, children: [new TextRun(titulo)] }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          keepNext: true,
          spacing: { after: 40 },
          children: [new TextRun(LINHA_DA_ASSINATURA)],
        }),
        ...linhas.map(
          (linha, i) =>
            new Paragraph({
              alignment: AlignmentType.CENTER,
              keepNext: i < linhas.length - 1,
              spacing: { after: 0 },
              children: [new TextRun({ text: linha, bold: i === 0 })],
            }),
        ),
      );
    }

    // Cada seção ganha cabeçalho e rodapé próprios: o Word não compartilha um entre seções.
    const cabecalho = cabecalhoDaPagina();
    const rodapeDoc = rodapeDaPagina();
    return {
      properties: {
        page: {
          size: { width: 11906, height: 16838 },
          margin: {
            top: 2 * CM,
            bottom: Math.round(2.6 * CM),
            left: Math.round(2.2 * CM),
            right: Math.round(2.2 * CM),
            header: CM,
            footer: Math.round(0.8 * CM),
          },
        },
      },
      headers: cabecalho ? { default: cabecalho } : undefined,
      footers: rodapeDoc ? { default: rodapeDoc } : undefined,
      children: filhos,
    };
  });

  const documento = new Document({
    creator: "QBuscado",
    title: declaracoes.length === 1 ? declaracoes[0].titulo : "Declarações",
    styles: { default: { document: { run: { font: "Arial", size: 22 } } } },
    sections: secoes,
  });
  return Packer.toBlob(documento);
}

/** Dispara o download de um Blob no navegador. */
export function baixarArquivo(blob: Blob, nome: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = nome;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
