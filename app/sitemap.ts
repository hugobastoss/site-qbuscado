import type { MetadataRoute } from "next";
import { CABECALHOS } from "@/lib/cabecalhos";
import { URL_DO_SITE } from "@/lib/site";

// As telas de ferramenta vêm de CABECALHOS (toda ferramenta tem um cabeçalho lá), então
// uma ferramenta nova entra no sitemap sem precisar lembrar daqui.
const PAGINAS_INSTITUCIONAIS = ["/sobre", "/contato", "/termos-de-uso", "/politica-de-privacidade", "/lgpd"];

export default function sitemap(): MetadataRoute.Sitemap {
  const ferramentas = Object.keys(CABECALHOS).filter((caminho) => caminho !== "/ajuda");

  return [
    { url: URL_DO_SITE, changeFrequency: "weekly", priority: 1 },
    ...ferramentas.map((caminho) => ({
      url: `${URL_DO_SITE}${caminho}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    { url: `${URL_DO_SITE}/ajuda`, changeFrequency: "monthly", priority: 0.6 },
    ...PAGINAS_INSTITUCIONAIS.map((caminho) => ({
      url: `${URL_DO_SITE}${caminho}`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
