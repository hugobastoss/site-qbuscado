import { Suspense } from "react";
import type { Metadata } from "next";
import { EsqueletoFerramenta } from "@/components/EsqueletoFerramenta";
import { GuiaFerramenta } from "@/components/GuiaFerramenta";
import { SinapseClient } from "@/components/SinapseClient";

export const metadata: Metadata = {
  title: "Rastros: Mapa de Relações | QBuscado",
  description:
    "Mapa de relações entre empresas, sócios, órgãos que contratam e sanções, com os cruzamentos entre elas (versão beta).",
};

export default function RastrosPage() {
  return (
    <>
      <Suspense fallback={<EsqueletoFerramenta />}>
        <SinapseClient />
      </Suspense>
      <GuiaFerramenta caminho="/rastros" />
    </>
  );
}
