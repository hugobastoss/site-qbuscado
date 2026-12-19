import type { Artigo } from "./tipos";
import { artigo as encontrarLicitacoes } from "./como-encontrar-licitacoes-abertas";
import { artigo as primeiraLicitacao } from "./como-participar-da-primeira-licitacao";
import { artigo as ataRegistroPreco } from "./ata-de-registro-de-preco-e-adesao";
import { artigo as empenhoLiquidacaoPagamento } from "./empenho-liquidacao-e-pagamento";
import { artigo as checarFornecedor } from "./como-checar-um-fornecedor";
import { artigo as ceisCnep } from "./ceis-e-cnep-empresas-sancionadas";
import { artigo as emendas } from "./como-acompanhar-emendas-parlamentares";
import { artigo as pregaoEletronico } from "./como-funciona-o-pregao-eletronico";
import { artigo as dispensa } from "./dispensa-de-licitacao";
import { artigo as convenios } from "./convenios-federais";
import { artigo as numeroProcesso } from "./numero-do-processo-judicial";
import { artigo as ncm } from "./como-encontrar-o-ncm";
import { artigo as registroAnvisa } from "./registro-anvisa-produtos-para-saude";
import { artigo as certidoes } from "./certidoes-para-licitacao";
import { artigo as pequenasEmpresas } from "./me-epp-e-mei-em-licitacoes";
import { artigo as dadosCnpj } from "./como-ler-os-dados-de-um-cnpj";
import { artigo as contratos } from "./contratos-prazos-aditivos-e-reajuste";
import { artigo as novaLei } from "./nova-lei-de-licitacoes";
import { artigo as declaracoes } from "./declaracoes-para-licitacao";
import { artigo as modalidades } from "./modalidades-de-licitacao";
import { artigo as habilitacao } from "./documentos-de-habilitacao";
import { artigo as garantia } from "./garantia-contratual";

export type { Artigo } from "./tipos";

/**
 * Todos os artigos de /guias, na ordem em que aparecem na lista. Um artigo novo:
 * crie o arquivo em lib/guias/ (copie um existente) e acrescente-o aqui. O sitemap,
 * a lista de guias e o "Leia também" das ferramentas se atualizam sozinhos.
 */
export const ARTIGOS: Artigo[] = [
  encontrarLicitacoes,
  primeiraLicitacao,
  novaLei,
  modalidades,
  pregaoEletronico,
  dispensa,
  habilitacao,
  certidoes,
  declaracoes,
  pequenasEmpresas,
  ataRegistroPreco,
  contratos,
  garantia,
  empenhoLiquidacaoPagamento,
  checarFornecedor,
  dadosCnpj,
  ceisCnep,
  emendas,
  convenios,
  numeroProcesso,
  ncm,
  registroAnvisa,
];

export function buscarArtigo(slug: string): Artigo | undefined {
  return ARTIGOS.find((a) => a.slug === slug);
}

/** Artigos que citam uma ferramenta (por exemplo "/licitacoes"). */
export function artigosDaFerramenta(caminho: string): Artigo[] {
  return ARTIGOS.filter((a) => a.ferramentas.includes(caminho));
}

/** "2026-12-18" -> "18 de dezembro de 2026", sem depender do fuso de quem roda. */
export function formatarDataArtigo(iso: string): string {
  const [ano, mes, dia] = iso.split("-").map(Number);
  const meses = [
    "janeiro", "fevereiro", "março", "abril", "maio", "junho",
    "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
  ];
  return `${dia} de ${meses[mes - 1]} de ${ano}`;
}
