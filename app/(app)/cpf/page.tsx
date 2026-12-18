import type { Metadata } from "next";
import { GuiaFerramenta } from "@/components/GuiaFerramenta";
import { CpfClient } from "@/components/CpfClient";

export const metadata: Metadata = {
  title: "Consultar CPF | QBuscado",
  description:
    "Sanções, pessoa politicamente exposta (PEP), vínculo de servidor e contratos federais de um CPF, no Portal da Transparência.",
};

export default function CpfPage() {
  return (
    <>
      <CpfClient />
      <GuiaFerramenta caminho="/cpf" />
    </>
  );
}
