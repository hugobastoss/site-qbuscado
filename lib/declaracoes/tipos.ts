/**
 * Tipos do gerador de declarações (/declaracoes). Tudo roda no navegador:
 * nada disso vai para o servidor.
 */

/** Porte da empresa. "" = ainda não informado. */
export type Porte = "" | "MEI" | "ME" | "EPP" | "DEMAIS";

export interface Pessoa {
  nome: string;
  cpf: string;
  rg: string;
  cargo: string;
}

export interface DadosEmpresa {
  razaoSocial: string;
  cnpj: string;
  porte: Porte;
  /** Rua, número e bairro. */
  endereco: string;
  cidade: string;
  uf: string;
  telefone: string;
  email: string;
  representante: Pessoa;
  credenciado: Pessoa;
}

export interface DadosLicitacao {
  orgao: string;
  /** Ex.: "Pregão Eletrônico". */
  modalidade: string;
  /** Ex.: "12/2026". */
  numero: string;
  processo: string;
  objeto: string;
}

export type Assinante = "representante" | "credenciado";

export interface Logo {
  /** Imagem já reduzida, em data URL PNG. */
  dataUrl: string;
  largura: number;
  altura: number;
}

export interface DadosEmissao {
  /** Cidade/UF que sai na linha de local e data. */
  local: string;
  /** AAAA-MM-DD. */
  data: string;
  assinante: Assinante;
  /** Logotipo no topo e dados da empresa no rodapé. */
  timbrado: boolean;
  logo: Logo | null;
}

/** Escolhas feitas para cada declaração marcada. */
export interface AjustesDeclaracao {
  /** Opção marcada com X, quando o modelo tem opções. null = deixar para marcar à mão. */
  opcao?: number | null;
  /** Campos próprios do modelo (ex.: data da vistoria). */
  campos?: Record<string, string>;
  /** Texto editado pela pessoa. Substitui o corpo gerado. */
  textoEditado?: string;
}

/* ------------------------------------------------------------ documento */

export interface Trecho {
  texto: string;
  negrito: boolean;
}

export interface Paragrafo {
  /**
   * "item" = linha de lista ("a)", "( )"), recuada e sem recuo de primeira linha.
   * "continuacao" = frase que segue uma lista (começa com minúscula), sem recuo.
   */
  tipo: "texto" | "item" | "continuacao";
  trechos: Trecho[];
}

/** Uma declaração pronta para virar prévia, PDF ou Word. */
export interface DeclaracaoMontada {
  id: string;
  titulo: string;
  /** "À", órgão e referência, já com o negrito marcado. Vazio quando não há licitação. */
  cabecalho: Paragrafo[];
  objeto: Paragrafo | null;
  corpo: Paragrafo[];
  /** Texto do corpo, como a pessoa pode editar (com ** para negrito). */
  corpoTexto: string;
  localData: string;
  assinatura: string[];
  /** Assinatura extra (ex.: procurador "ciente e de acordo"), ou null. */
  segundaAssinatura: { titulo: string; linhas: string[] } | null;
  /** Campos que ficaram em branco nesta declaração. */
  pendencias: string[];
}

export interface Rodape {
  linhas: Trecho[][];
}
