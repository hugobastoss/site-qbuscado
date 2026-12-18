import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import { Header } from "@/components/Header";
import { COR_BARRA_CLARA, COR_BARRA_ESCURA, SCRIPT_INICIALIZACAO_TEMA } from "@/lib/theme";
import { SCRIPT_INICIALIZACAO_MENU } from "@/lib/menu-lateral";
import { URL_DO_SITE } from "@/lib/site";
import "./globals.css";

// Hospedadas pelo próprio Next (sem chamada ao Google em runtime). As variáveis
// alimentam --font-sans e --font-serif do @theme em globals.css.
// Space Grotesk é variável (300 a 700): cobre todos os pesos que o site usa.
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });
// Só o itálico: a serifa aparece apenas em palavras de destaque (classe font-serif italic).
const serifa = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(URL_DO_SITE),
  // Comprova ao Google Search Console que o site é nosso (propriedade https://qbuscado.vercel.app/).
  // Não remover: sem ela a propriedade perde a verificação.
  verification: { google: "Lf-V1DuHd42UpjZZOpvFkvTa9RD8E7OzurG3Qu2kpEE" },
  title: "QBuscado: Consulta inteligente de dados públicos",
  description:
    "Consulte licitações, empresas, sanções, emendas parlamentares, convênios e outros dados públicos num só lugar, direto das fontes oficiais: PNCP, Receita Federal, Portal da Transparência, TCU e outras.",
  applicationName: "QBuscado",
  // Instalado na tela inicial do iPhone, abre em tela cheia, como um app.
  appleWebApp: { capable: true, title: "QBuscado", statusBarStyle: "default" },
  formatDetection: { telephone: false },
};

// "cover" deixa a página ocupar a tela toda, inclusive atrás do notch e da barra de
// gestos; as áreas seguras são respeitadas com env(safe-area-inset-*) (ver a barra
// inferior em components/BarraInferior.tsx). A cor da barra do sistema segue o tema:
// aqui, pela preferência do sistema; com o tema escolhido na mão, por lib/theme.ts.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: COR_BARRA_CLARA },
    { media: "(prefers-color-scheme: dark)", color: COR_BARRA_ESCURA },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`h-full antialiased ${grotesk.variable} ${serifa.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Google AdSense (anúncios automáticos). Fica no <head> de todas as
            páginas porque é o que o Google pede e onde ele verifica o site. */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3182317110126336"
          crossOrigin="anonymous"
        />
      </head>
      <body
        className="flex min-h-full flex-col pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0"
        suppressHydrationWarning
      >
        <Script id="tema-inicial" strategy="beforeInteractive">
          {SCRIPT_INICIALIZACAO_TEMA + SCRIPT_INICIALIZACAO_MENU}
        </Script>
        <Header />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
