import { Suspense } from "react";
import type { Metadata } from "next";
import { EsqueletoFerramenta } from "@/components/EsqueletoFerramenta";
import { GuiaFerramenta } from "@/components/GuiaFerramenta";
import { CardSugestoes } from "@/components/declaracoes/CardSugestoes";
import { DeclaracoesClient } from "@/components/declaracoes/DeclaracoesClient";

export const metadata: Metadata = {
  title: "Gerador de declarações para licitação grátis | QBuscado",
  description:
    "Gere as declarações exigidas em licitações (Lei 14.133/2021) com os dados da sua empresa: habilitação, menor, reserva de cargos, ME/EPP, elaboração independente e mais. Baixe em Word ou PDF.",
};

export default function DeclaracoesPage() {
  return (
    <>
      {/* O formulário lê a licitação da URL (useSearchParams) e os dados salvos no aparelho: só existe no navegador. */}
      <Suspense fallback={<EsqueletoFerramenta />}>
        <DeclaracoesClient />
      </Suspense>
      <CardSugestoes />
      <GuiaFerramenta caminho="/declaracoes" />
      {/* Respiro no fim da página para a barra fixa de download do celular não cobrir o guia. */}
      <div className="h-20 lg:hidden" aria-hidden />
    </>
  );
}
