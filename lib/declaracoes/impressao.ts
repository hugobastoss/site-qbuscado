import type { DadosEmissao, DeclaracaoMontada, Paragrafo } from "@/lib/declaracoes/tipos";

/**
 * Versão para imprimir ou salvar em PDF: uma página HTML própria, aberta numa
 * aba nova, com o mesmo layout do Word (A4, Arial 11, logotipo no topo e
 * rodapé repetidos em cada página). O PDF sai pelo "Salvar como PDF" da janela
 * de impressão do navegador, sem biblioteca extra.
 */

function escapar(texto: string): string {
  return texto
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function html(p: Paragrafo): string {
  return p.trechos.map((t) => (t.negrito ? `<strong>${escapar(t.texto)}</strong>` : escapar(t.texto))).join("");
}

function declaracaoEmHtml(d: DeclaracaoMontada): string {
  const cabecalho = d.cabecalho.map((p) => `<p class="ref">${html(p)}</p>`).join("");
  const objeto = d.objeto ? `<p class="objeto">${html(d.objeto)}</p>` : "";
  const corpo = d.corpo.map((p) => `<p class="${p.tipo}">${html(p)}</p>`).join("");
  const linhas = (lista: string[]) =>
    lista.map((linha, i) => (i === 0 ? `<strong>${escapar(linha)}</strong>` : escapar(linha))).join("<br>");
  const assinatura = linhas(d.assinatura);
  const segunda = d.segundaAssinatura
    ? `<div class="fecho segunda"><p class="local">${escapar(d.segundaAssinatura.titulo)}</p><div class="assinatura"><span class="linha"></span>${linhas(d.segundaAssinatura.linhas)}</div></div>`
    : "";
  return `
<table class="folha"><thead><tr><td><div class="espaco-topo"></div></td></tr></thead>
<tbody><tr><td>
  ${cabecalho ? `<div class="cabecalho">${cabecalho}</div>` : ""}
  ${objeto}
  <h1>${escapar(d.titulo.toUpperCase())}</h1>
  ${corpo}
  <div class="fecho">
    <p class="local">${escapar(d.localData)}</p>
    <div class="assinatura"><span class="linha"></span>${assinatura}</div>
  </div>
  ${segunda}
</td></tr></tbody>
<tfoot><tr><td><div class="espaco-rodape"></div></td></tr></tfoot></table>`;
}

export function montarHtmlDeImpressao(
  declaracoes: DeclaracaoMontada[],
  emissao: DadosEmissao,
  rodape: string[],
  titulo: string,
): string {
  const comLogo = emissao.timbrado && emissao.logo;
  const comRodape = emissao.timbrado && rodape.length > 0;
  const topo = comLogo ? `<div class="topo"><img src="${emissao.logo!.dataUrl}" alt="Logotipo"></div>` : "";
  const rodapeHtml = comRodape
    ? `<div class="rodape">${rodape.map((l, i) => (i === 0 ? `<strong>${escapar(l)}</strong>` : escapar(l))).join("<br>")}</div>`
    : "";

  return `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapar(titulo)}</title>
<style>
  @page { size: A4; margin: 1cm 2.2cm 0.8cm; }
  * { box-sizing: border-box; }
  html, body { margin: 0; background: #fff; color: #000; }
  body { font-family: Arial, Helvetica, sans-serif; font-size: 11pt; line-height: 1.4; }
  .barra { position: sticky; top: 0; display: flex; flex-wrap: wrap; gap: 8px 16px; align-items: center;
    padding: 12px 16px; background: #0f172a; color: #fff; font-size: 14px; z-index: 2; }
  .barra button { font: inherit; font-weight: 700; padding: 8px 14px; border: 2px solid #fff;
    border-radius: 10px; background: #38bdf8; color: #020617; cursor: pointer; }
  .papel { max-width: 21cm; margin: 0 auto; padding: 0 2.2cm; }
  .topo { position: fixed; top: 0; left: 0; right: 0; }
  .topo img { display: block; height: 2cm; max-width: 16cm; object-fit: contain; }
  .rodape { position: fixed; bottom: 0; left: 0; right: 0; text-align: center; font-size: 7.5pt;
    line-height: 1.3; color: #808080; }
  table.folha { width: 100%; border-collapse: collapse; }
  table.folha td { padding: 0; vertical-align: top; }
  table.folha + table.folha { break-before: page; }
  .espaco-topo { height: ${comLogo ? "3cm" : "1cm"}; }
  .espaco-rodape { height: ${comRodape ? "2.2cm" : "1.8cm"}; }
  .ref { margin: 0; }
  .cabecalho { margin-bottom: 10pt; }
  .objeto { margin: 0 0 14pt; text-align: justify; line-height: 1.3; }
  h1 { font-size: 11pt; text-align: center; margin: 6pt 0 14pt; break-after: avoid; }
  p.texto { margin: 0 0 8pt; text-align: justify; text-indent: 1.25cm; }
  p.continuacao { margin: 4pt 0 8pt; text-align: justify; }
  p.item { margin: 0 0 4pt 1cm; text-align: justify; line-height: 1.3; }
  .fecho { break-inside: avoid; }
  .local { margin: 18pt 0 40pt; }
  .segunda { margin-top: 12pt; }
  .assinatura { text-align: center; line-height: 1.3; }
  .assinatura .linha { display: block; width: 9cm; margin: 0 auto 4pt; border-top: 1px solid #000; }
  @media screen {
    body { background: #e2e8f0; }
    .papel { background: #fff; padding: 1cm 2.2cm; margin: 16px auto; box-shadow: 0 1px 6px rgba(0,0,0,.2); }
    .topo, .rodape { position: static; }
    .topo { margin-bottom: 12px; }
    .rodape { margin-top: 24px; }
    .espaco-topo, .espaco-rodape { display: none; }
    table.folha + table.folha { border-top: 2px dashed #cbd5e1; margin-top: 24px; padding-top: 24px; }
    table.folha + table.folha td { padding-top: 24px; }
  }
  @media print {
    .barra { display: none; }
    .papel { padding: 0; max-width: none; }
  }
</style></head>
<body>
<div class="barra">
  <button type="button" onclick="window.print()">Imprimir / Salvar PDF</button>
  <span>Na janela de impressão, escolha <strong>Salvar como PDF</strong> para baixar o arquivo.</span>
</div>
<div class="papel">
${topo}
${declaracoes.map(declaracaoEmHtml).join("\n")}
${rodapeHtml}
</div>
<script>addEventListener("load", function () { setTimeout(function () { window.print(); }, 300); });</script>
</body></html>`;
}

/**
 * Abre a versão para impressão numa aba nova. Se o navegador bloquear a aba,
 * imprime por um iframe escondido na própria página.
 */
export function abrirParaImprimir(documento: string) {
  const janela = window.open("", "_blank");
  if (janela) {
    janela.document.open();
    janela.document.write(documento);
    janela.document.close();
    return;
  }
  const iframe = document.createElement("iframe");
  iframe.setAttribute("aria-hidden", "true");
  iframe.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;";
  iframe.srcdoc = documento;
  document.body.appendChild(iframe);
  setTimeout(() => iframe.remove(), 60_000);
}
