import type { Metadata } from "next";
import { GuiaFerramenta } from "@/components/GuiaFerramenta";
import { CardSugestoes } from "@/components/declaracoes/CardSugestoes";
import { ModelosClient } from "@/components/declaracoes/ModelosClient";

export const metadata: Metadata = {
  title: "Modelos de declaração para licitação em Word e PDF | QBuscado",
  description:
    "Todos os modelos de declaração para licitação da Lei 14.133/2021, como habilitação, menor, reserva de cargos, ME/EPP, procuração e credenciamento. Escolha, adicione ao carrinho e baixe em Word ou PDF.",
};

export default function ModelosPage() {
  return (
    <>
      {/* Sem useSearchParams: a vitrine inteira vai no HTML estático. */}
      <ModelosClient />
      <CardSugestoes />
      <GuiaFerramenta caminho="/modelos" />
      {/* Respiro no fim da página para a barra fixa do carrinho no celular não cobrir o guia. */}
      <div className="h-20 lg:hidden" aria-hidden />
    </>
  );
}
