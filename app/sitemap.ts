import type { MetadataRoute } from "next";
import { CABECALHOS } from "@/lib/cabecalhos";
import { ARTIGOS } from "@/lib/guias";
import { URL_DO_SITE } from "@/lib/site";

// As telas de ferramenta vêm de CABECALHOS (toda ferramenta tem um cabeçalho lá) e os
// artigos, de lib/guias: uma ferramenta ou um artigo novo entra no sitemap sem precisar
// lembrar daqui.
const PAGINAS_FORA_DAS_FERRAMENTAS = new Set(["/ajuda", "/guias"]);
const PAGINAS_INSTITUCIONAIS = ["/sobre", "/contato", "/termos-de-uso", "/politica-de-privacidade", "/lgpd"];

export default function sitemap(): MetadataRoute.Sitemap {
  const ferramentas = Object.keys(CABECALHOS).filter((caminho) => !PAGINAS_FORA_DAS_FERRAMENTAS.has(caminho));

  return [
    { url: URL_DO_SITE, changeFrequency: "weekly", priority: 1 },
    ...ferramentas.map((caminho) => ({
      url: `${URL_DO_SITE}${caminho}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    { url: `${URL_DO_SITE}/guias`, changeFrequency: "weekly", priority: 0.7 },
    ...ARTIGOS.map((artigo) => ({
      url: `${URL_DO_SITE}/guias/${artigo.slug}`,
      lastModified: artigo.atualizadoEm ?? artigo.publicadoEm,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${URL_DO_SITE}/ajuda`, changeFrequency: "monthly", priority: 0.6 },
    ...PAGINAS_INSTITUCIONAIS.map((caminho) => ({
      url: `${URL_DO_SITE}${caminho}`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
