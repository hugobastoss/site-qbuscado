import type { MetadataRoute } from "next";
import { COR_BARRA_CLARA } from "@/lib/theme";

/**
 * Manifesto do app: permite "instalar" o QBuscado na tela inicial do celular e
 * abri-lo em tela cheia, sem a barra do navegador, como um app nativo.
 * Os ícones ficam em public/app/ (o "maskable" tem margem para o recorte
 * redondo ou quadrado que o Android aplica).
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "QBuscado: Consulta inteligente de dados públicos",
    short_name: "QBuscado",
    description:
      "Licitações, empresas, sanções, emendas parlamentares, convênios e outros dados públicos num só lugar, direto das fontes oficiais.",
    lang: "pt-BR",
    dir: "ltr",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: COR_BARRA_CLARA,
    theme_color: COR_BARRA_CLARA,
    categories: ["business", "government", "utilities"],
    icons: [
      { src: "/app/icone-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/app/icone-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/app/icone-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Licitações", short_name: "Licitações", url: "/licitacoes", icons: [{ src: "/app/icone-192.png", sizes: "192x192" }] },
      { name: "Consultar CNPJ", short_name: "CNPJ", url: "/cnpj", icons: [{ src: "/app/icone-192.png", sizes: "192x192" }] },
      { name: "Guias", short_name: "Guias", url: "/guias", icons: [{ src: "/app/icone-192.png", sizes: "192x192" }] },
    ],
  };
}
