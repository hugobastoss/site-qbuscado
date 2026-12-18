import type { Metadata } from "next";
import { GuiaFerramenta } from "@/components/GuiaFerramenta";
import { ProdutosSaudeClient } from "@/components/ProdutosSaudeClient";

export const metadata: Metadata = {
  title: "Consultar Produtos para Saúde | QBuscado",
  description: "Verifique o registro de dispositivos médicos e materiais hospitalares na ANVISA.",
};

export default function ProdutosSaudePage() {
  return (
    <>
      <ProdutosSaudeClient />
      <GuiaFerramenta caminho="/produtos-saude" />
    </>
  );
}
