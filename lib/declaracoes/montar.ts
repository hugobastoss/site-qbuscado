import type { Modelo } from "@/lib/declaracoes/modelos";
import type {
  AjustesDeclaracao,
  DadosEmissao,
  DadosEmpresa,
  DadosLicitacao,
  DeclaracaoMontada,
  Paragrafo,
  Trecho,
} from "@/lib/declaracoes/tipos";

/**
 * Transforma um modelo + os dados do formulário numa declaração pronta
 * (DeclaracaoMontada), que a prévia, o PDF e o Word desenham do mesmo jeito.
 */

/** O que sai no lugar de um campo em branco, para preencher à mão. */
export const EM_BRANCO = "__________";

const ROTULOS: Record<string, string> = {
  EMPRESA_RAZAO_SOCIAL: "Razão social",
  EMPRESA_CNPJ: "CNPJ",
  EMPRESA_ENDERECO: "Endereço da empresa",
  EMPRESA_CIDADE: "Cidade da empresa",
  EMPRESA_UF: "UF da empresa",
  REPRESENTANTE_NOME: "Nome do representante legal",
  REPRESENTANTE_CPF: "CPF do representante legal",
  REPRESENTANTE_CARGO: "Cargo do representante legal",
  CREDENCIADO_NOME: "Nome do credenciado",
  CREDENCIADO_CPF: "CPF do credenciado",
  CREDENCIADO_RG: "RG do credenciado",
  DO_EDITAL: "Modalidade e número da licitação",
  LOCAL: "Cidade da assinatura",
};

const MESES = [
  "janeiro", "fevereiro", "março", "abril", "maio", "junho",
  "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
];

/** "2026-12-01" -> "1º de dezembro de 2026". */
export function dataPorExtenso(iso: string): string {
  const [ano, mes, dia] = iso.split("-").map(Number);
  if (!ano || !mes || !dia) return "";
  return `${dia === 1 ? "1º" : dia} de ${MESES[mes - 1]} de ${ano}`;
}

function semAcento(texto: string): string {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

// Palavras em que a terminação engana: "a base", "a rede", "o sistema".
const FEMININAS = new Set(["base", "rede", "sede", "ordem", "unidade", "caixa"]);
const MASCULINAS = new Set(["sistema", "programa", "dia"]);

/**
 * Gênero do nome de um órgão ou de uma modalidade, pela primeira palavra:
 * "Prefeitura" e "Concorrência" são femininos; "Município" e "Pregão",
 * masculinos. null quando não dá para saber (uma sigla sozinha, por exemplo).
 */
export function generoDoNome(nome: string): "m" | "f" | null {
  const palavras = nome.trim().split(/\s+/);
  if (palavras.length < 2 && /^[A-Z0-9]+$/.test(palavras[0] ?? "")) return null;
  const primeira = semAcento(palavras[0] ?? "").replace(/[^a-z]/g, "");
  if (!primeira) return null;
  if (FEMININAS.has(primeira)) return "f";
  if (MASCULINAS.has(primeira)) return "m";
  if (/(cao|sao|dade|ncia|gem|a)$/.test(primeira)) return "f";
  return "m";
}

function de(nome: string): string {
  const g = generoDoNome(nome);
  return g === "f" ? "da" : g === "m" ? "do" : "do(a)";
}

function em(nome: string): string {
  const g = generoDoNome(nome);
  return g === "f" ? "na" : g === "m" ? "no" : "no(a)";
}

function por(nome: string): string {
  const g = generoDoNome(nome);
  return g === "f" ? "pela" : g === "m" ? "pelo" : "pelo(a)";
}

function o(nome: string): string {
  const g = generoDoNome(nome);
  return g === "f" ? "a" : g === "m" ? "o" : "o(a)";
}

function promovido(nome: string): string {
  return generoDoNome(nome) === "f" ? "promovida" : "promovido";
}

/** "Pregão - Eletrônico" (como vem do PNCP) -> "Pregão Eletrônico". */
export function normalizarModalidade(modalidade: string): string {
  return modalidade.replace(/\s+-\s+/g, " ").replace(/\s+/g, " ").trim();
}

/** "Pregão Eletrônico nº 12/2026", ou "" sem modalidade nem número. */
export function referenciaDaLicitacao(licitacao: DadosLicitacao): string {
  const modalidade = normalizarModalidade(licitacao.modalidade);
  const numero = licitacao.numero.trim();
  if (modalidade && numero) return `${modalidade} nº ${numero}`;
  if (numero) return `Licitação nº ${numero}`;
  return modalidade;
}

type Contexto = Record<string, string>;

function montarContexto(
  empresa: DadosEmpresa,
  licitacao: DadosLicitacao,
  assinante: "representante" | "credenciado",
  campos: Record<string, string>,
): Contexto {
  const orgao = licitacao.orgao.trim();
  const referencia = referenciaDaLicitacao(licitacao);
  const processo = licitacao.processo.trim();
  const pessoa = assinante === "credenciado" ? empresa.credenciado : empresa.representante;

  const promocao = orgao ? `, ${promovido(referencia || "licitação")} ${por(orgao)} ${orgao}` : "";
  let paraRepresentar = "para representá-la em procedimento licitatório, ";
  if (referencia) {
    paraRepresentar = `para representá-la ${em(referencia)} ${referencia}${
      processo ? `, Processo Administrativo nº ${processo}` : ""
    }${promocao}, `;
  } else if (orgao) {
    paraRepresentar = `para representá-la em licitação promovida ${por(orgao)} ${orgao}, `;
  }

  const contexto: Contexto = {
    EMPRESA_RAZAO_SOCIAL: empresa.razaoSocial,
    EMPRESA_CNPJ: empresa.cnpj,
    EMPRESA_ENDERECO: empresa.endereco,
    EMPRESA_CIDADE: empresa.cidade,
    EMPRESA_UF: empresa.uf,
    REPRESENTANTE_NOME: empresa.representante.nome,
    REPRESENTANTE_CPF: empresa.representante.cpf,
    REPRESENTANTE_CARGO: empresa.representante.cargo || "representante legal",
    CREDENCIADO_NOME: empresa.credenciado.nome,
    CREDENCIADO_CPF: empresa.credenciado.cpf,
    CREDENCIADO_RG: empresa.credenciado.rg,
    ASSINANTE_NOME: pessoa.nome,
    ASSINANTE_CPF: pessoa.cpf,
    ASSINANTE_CARGO: pessoa.cargo || (assinante === "credenciado" ? "credenciado(a)" : "representante legal"),
    EDITAL_ORGAO: orgao,
    EDITAL_REFERENCIA: referencia,
    // Sem licitação informada, o texto fica genérico em vez de deixar lacuna.
    DO_ORGAO: orgao ? `${de(orgao)} ${orgao}` : "do órgão ou entidade contratante",
    DO_EDITAL: referencia ? `${de(referencia)} ${referencia}` : "",
    PARA_REPRESENTAR: paraRepresentar,
    PARTICIPACAO: referencia
      ? `para fins de participação ${em(referencia)} ${referencia}${promocao}, `
      : orgao
        ? `para fins de participação em licitação promovida ${por(orgao)} ${orgao}, `
        : "",
  };
  for (const [id, valor] of Object.entries(campos)) contexto[`CAMPO_${id}`] = valor;
  // Só espaços conta como vazio. PARA_REPRESENTAR e PARTICIPACAO terminam em ", " de propósito.
  for (const chave of Object.keys(contexto)) {
    if (!contexto[chave].trim()) contexto[chave] = "";
    else if (chave !== "PARA_REPRESENTAR" && chave !== "PARTICIPACAO") contexto[chave] = contexto[chave].trim();
  }
  return contexto;
}

/** Troca {{CAMPO}} pelos dados; campo vazio vira lacuna e entra nas pendências. */
function preencher(texto: string, contexto: Contexto, rotulos: Record<string, string>, pendencias: Set<string> | null) {
  return texto.replace(/\{\{([A-Za-z0-9_]+)\}\}/g, (_, chave: string) => {
    const valor = contexto[chave];
    if (valor) return valor;
    if (chave === "PARTICIPACAO") return "";
    pendencias?.add(rotulos[chave] ?? chave);
    // "decorrente da licitação nº ____" em vez de "decorrente ____".
    return chave === "DO_EDITAL" ? `da licitação nº ${EM_BRANCO}` : EM_BRANCO;
  });
}

const LINHA_DE_ITEM = /^(\(\s*X?\s*\)|[a-z]\)|-)\s/i;

/** "texto com **negrito**" -> trechos. */
export function trechos(texto: string, negritoBase = false): Trecho[] {
  return texto
    .split("**")
    .map((parte, i) => ({ texto: parte, negrito: negritoBase || i % 2 === 1 }))
    .filter((t) => t.texto);
}

export function paragrafos(texto: string): Paragrafo[] {
  return texto
    .split("\n")
    .map((linha) => linha.trim())
    .filter(Boolean)
    .map((linha) => ({
      tipo: LINHA_DE_ITEM.test(linha) ? "item" : /^[a-zà-ú]/.test(linha) ? "continuacao" : "texto",
      trechos: trechos(linha),
    }));
}

function abertura(contexto: Contexto, rotulos: Record<string, string>, pendencias: Set<string>, corpo: string) {
  const qualificacao = preencher(
    "A empresa **{{EMPRESA_RAZAO_SOCIAL}}**, inscrita no CNPJ sob o nº {{EMPRESA_CNPJ}}, com sede em {{EMPRESA_ENDERECO}}, {{EMPRESA_CIDADE}}/{{EMPRESA_UF}}, neste ato representada por {{ASSINANTE_NOME}}, {{ASSINANTE_CARGO}}, inscrito(a) no CPF sob o nº {{ASSINANTE_CPF}}, ",
    contexto,
    rotulos,
    pendencias,
  );
  if (contexto.PARTICIPACAO) return `${qualificacao}**DECLARA**, ${contexto.PARTICIPACAO}${corpo}`;
  // "DECLARA que..." sem vírgula; "DECLARA, sob as penas da lei, que..." com.
  return `${qualificacao}**DECLARA**${corpo.startsWith("que") ? " " : ", "}${corpo}`;
}

export function montarDeclaracao(
  modelo: Modelo,
  empresa: DadosEmpresa,
  licitacao: DadosLicitacao,
  emissao: DadosEmissao,
  ajustes: AjustesDeclaracao = {},
): DeclaracaoMontada {
  const assinante = modelo.assinante ?? emissao.assinante;
  // Campos opcionais viram texto pronto (com ou sem o valor) antes do preenchimento, então
  // nunca viram lacuna nem pendência; o texto pronto pode até ser vazio.
  const textosOpcionais: [string, string][] = (modelo.campos ?? []).flatMap((campo) => {
    if (!campo.opcional) return [];
    const valor = (ajustes.campos?.[campo.id] ?? "").trim();
    const texto = valor ? campo.opcional.preenchido(valor, { o, de, em, por }) : campo.opcional.vazio;
    return [[`{{CAMPO_${campo.id}}}`, texto]];
  });
  const semOpcionais = (texto: string) =>
    textosOpcionais.reduce((acc, [token, valor]) => acc.split(token).join(valor), texto);
  const contexto = montarContexto(empresa, licitacao, assinante, ajustes.campos ?? {});
  const quem = assinante === "credenciado" ? "do credenciado" : "do representante legal";
  const rotulos = {
    ...ROTULOS,
    ASSINANTE_NOME: `Nome ${quem}`,
    ASSINANTE_CPF: `CPF ${quem}`,
    ...Object.fromEntries((modelo.campos ?? []).map((c) => [`CAMPO_${c.id}`, c.rotulo])),
    ...modelo.rotulos,
  };
  const pendencias = new Set<string>();

  // Opções: com uma marcada, lacunas das outras não contam como pendência.
  const escolha = ajustes.opcao === undefined ? null : ajustes.opcao;
  const linhasOpcoes = (modelo.opcoes ?? [])
    .map((opcao, i) => {
      const conta = escolha === null || escolha === i;
      return `${escolha === i ? "(X)" : "( )"} ${preencher(semOpcionais(opcao), contexto, rotulos, conta ? pendencias : null)}`;
    })
    .join("\n");

  let corpo = semOpcionais(modelo.corpo).replace("{{OPCOES}}", linhasOpcoes);
  corpo = preencher(corpo, contexto, rotulos, pendencias);
  if (modelo.abertura === "padrao") corpo = abertura(contexto, rotulos, pendencias, corpo);

  let corpoTexto = corpo;
  if (ajustes.textoEditado !== undefined) {
    corpoTexto = ajustes.textoEditado;
    pendencias.clear();
    if (corpoTexto.includes(EM_BRANCO)) pendencias.add("Lacunas (__________) no texto editado");
  }

  const orgao = licitacao.orgao.trim();
  const referencia = referenciaDaLicitacao(licitacao);
  const processo = licitacao.processo.trim();
  const cabecalho: Paragrafo[] = [];
  if ((orgao || referencia) && !modelo.semReferencia) {
    cabecalho.push({ tipo: "texto", trechos: [{ texto: generoDoNome(orgao) === "m" ? "Ao" : "À", negrito: false }] });
    if (orgao) cabecalho.push({ tipo: "texto", trechos: [{ texto: orgao, negrito: true }] });
    const ref = [referencia && `Ref.: ${referencia}`, processo && `Processo nº ${processo}`].filter(Boolean).join(" – ");
    if (ref) cabecalho.push({ tipo: "texto", trechos: [{ texto: ref, negrito: true }] });
  }
  const objetoTexto = licitacao.objeto.trim().replace(/\s+/g, " ");
  const objeto: Paragrafo | null = objetoTexto && !modelo.semReferencia
    ? { tipo: "texto", trechos: [{ texto: "Objeto: ", negrito: true }, { texto: objetoTexto, negrito: false }] }
    : null;

  const local = emissao.local.trim();
  if (!local) pendencias.add(ROTULOS.LOCAL);
  const localData = `${local || EM_BRANCO}, ${dataPorExtenso(emissao.data) || EM_BRANCO}.`;

  const pessoa = assinante === "credenciado" ? empresa.credenciado : empresa.representante;
  const assinatura = [
    empresa.razaoSocial.trim(),
    pessoa.nome.trim(),
    pessoa.cpf.trim() && `CPF nº ${pessoa.cpf.trim()}`,
    contexto.ASSINANTE_CARGO,
  ].filter(Boolean);

  const extra = modelo.segundaAssinatura;
  const segundaAssinatura =
    extra && ajustes.campos?.[extra.campo] === "sim"
      ? {
          titulo: extra.titulo,
          linhas: [
            empresa.credenciado.nome.trim(),
            empresa.credenciado.cpf.trim() && `CPF nº ${empresa.credenciado.cpf.trim()}`,
            extra.papel,
          ].filter(Boolean),
        }
      : null;

  return {
    id: modelo.id,
    titulo: modelo.titulo,
    cabecalho,
    objeto,
    corpo: paragrafos(corpoTexto),
    corpoTexto,
    localData,
    assinatura,
    segundaAssinatura,
    pendencias: [...pendencias],
  };
}

/** Linhas do rodapé do papel timbrado. A primeira sai em negrito. */
export function linhasDoRodape(empresa: DadosEmpresa): string[] {
  const cidadeUf = [empresa.cidade.trim(), empresa.uf.trim()].filter(Boolean).join("/");
  return [
    empresa.razaoSocial.trim(),
    [empresa.cnpj.trim() && `CNPJ nº ${empresa.cnpj.trim()}`, empresa.endereco.trim(), cidadeUf].filter(Boolean).join(" · "),
    [empresa.telefone.trim() && `Tel. ${empresa.telefone.trim()}`, empresa.email.trim()].filter(Boolean).join(" · "),
  ].filter(Boolean);
}

/** Nome de arquivo sem caracteres que o Windows recusa. */
export function nomeDeArquivo(texto: string): string {
  return (
    texto
      .replace(/[\\/:*?"<>|\r\n\t]+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 90)
      .trim() || "declaracoes"
  );
}
