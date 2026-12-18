import type { ComponentType } from "react";

export interface Artigo {
  /** Vira o endereço: /guias/{slug}. */
  slug: string;
  titulo: string;
  /** Uma ou duas frases: aparece na lista de guias e na descrição para o Google. */
  descricao: string;
  /** Datas no formato AAAA-MM-DD. */
  publicadoEm: string;
  atualizadoEm?: string;
  /** Telas do QBuscado relacionadas, como "/licitacoes". Viram links no fim do artigo e
   *  fazem o artigo aparecer no "Leia também" do guia dessas ferramentas. */
  ferramentas: string[];
  Conteudo: ComponentType;
}
