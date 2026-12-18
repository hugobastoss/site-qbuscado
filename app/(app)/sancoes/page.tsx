import type { Metadata } from "next";
import { GuiaFerramenta } from "@/components/GuiaFerramenta";
import { SancoesClient } from "@/components/SancoesClient";

export const metadata: Metadata = {
  title: "Consultar Sanções | QBuscado",
  description: "Verifique se uma empresa está impedida ou punida (CEIS/CNEP) diretamente no Portal da Transparência.",
};

export default function SancoesPage() {
  return (
    <>
      <SancoesClient />
      <GuiaFerramenta caminho="/sancoes" />
    </>
  );
}
