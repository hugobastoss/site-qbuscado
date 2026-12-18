import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import { CompartilharArtigo } from "@/components/CompartilharArtigo";
import { CABECALHOS } from "@/lib/cabecalhos";
import { ARTIGOS, buscarArtigo, formatarDataArtigo } from "@/lib/guias";
import { URL_DO_SITE } from "@/lib/site";

// Só existem os artigos cadastrados em lib/guias: qualquer outro endereço é 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return ARTIGOS.map((artigo) => ({ slug: artigo.slug }));
}

export async function generateMetadata(props: PageProps<"/guias/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const artigo = buscarArtigo(slug);
  if (!artigo) return {};
  return {
    title: `${artigo.titulo} | QBuscado`,
    description: artigo.descricao,
    alternates: { canonical: `/guias/${artigo.slug}` },
    openGraph: {
      type: "article",
      title: artigo.titulo,
      description: artigo.descricao,
      publishedTime: artigo.publicadoEm,
      modifiedTime: artigo.atualizadoEm ?? artigo.publicadoEm,
    },
  };
}

export default async function ArtigoPage(props: PageProps<"/guias/[slug]">) {
  const { slug } = await props.params;
  const artigo = buscarArtigo(slug);
  if (!artigo) notFound();

  const { Conteudo } = artigo;
  const urlDoArtigo = `${URL_DO_SITE}/guias/${artigo.slug}`;
  const outros = ARTIGOS.filter((a) => a.slug !== artigo.slug);
  const dadosEstruturados = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: artigo.titulo,
    description: artigo.descricao,
    datePublished: artigo.publicadoEm,
    dateModified: artigo.atualizadoEm ?? artigo.publicadoEm,
    inLanguage: "pt-BR",
    mainEntityOfPage: urlDoArtigo,
    author: { "@type": "Organization", name: "QBuscado", url: URL_DO_SITE },
    publisher: { "@type": "Organization", name: "QBuscado", url: URL_DO_SITE },
  };

  return (
    <div className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <script
        type="application/ld+json"
        // Escapa "<" para o JSON não conseguir fechar a tag <script>.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados).replace(/</g, "\\u003c") }}
      />

      <article className="mx-auto max-w-3xl">
        <nav aria-label="Você está em" className="text-xs text-ink-500 dark:text-ink-400">
          <ol className="flex flex-wrap items-center gap-1">
            <li>
              <Link href="/" className="hover:text-ink-800 hover:underline dark:hover:text-ink-100">
                Início
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="h-3 w-3" />
            </li>
            <li>
              <Link href="/guias" className="hover:text-ink-800 hover:underline dark:hover:text-ink-100">
                Guias
              </Link>
            </li>
          </ol>
        </nav>

        <div className="mt-4 rounded-[14px] border-2 border-linha bg-white p-5 shadow-card dark:bg-ink-900 sm:p-8">
          <header>
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-ink-900 dark:text-ink-50 sm:text-4xl">{artigo.titulo}</h1>
            <p className="mt-3 text-base leading-7 text-ink-600 dark:text-ink-300">{artigo.descricao}</p>
            <p className="mt-3 text-xs text-ink-500 dark:text-ink-400">
              Publicado em {formatarDataArtigo(artigo.publicadoEm)}
              {artigo.atualizadoEm && ` · Atualizado em ${formatarDataArtigo(artigo.atualizadoEm)}`}
            </p>
            <CompartilharArtigo url={urlDoArtigo} titulo={artigo.titulo} compacto className="mt-5" />
          </header>

          <div className="mt-8 border-t border-ink-100 pt-8 dark:border-ink-800">
            <Conteudo />
          </div>

          <p className="mt-10 border-t border-ink-100 pt-4 text-xs leading-relaxed text-ink-500 dark:border-ink-800 dark:text-ink-400">
            Este guia tem caráter informativo e não substitui orientação jurídica ou contábil. Leis, regulamentos e
            editais mudam: confira sempre o texto oficial e as regras de cada contratação.
          </p>
        </div>

        <section
          aria-labelledby="compartilhar-guia"
          className="mt-8 rounded-[14px] border-2 border-linha bg-brand-cyan p-5 text-ink-950 shadow-card sm:p-6"
        >
          <h2 id="compartilhar-guia" className="text-lg font-bold">
            Este guia foi <em className="font-serif text-[1.1em] font-normal italic">útil</em>? Compartilhe.
          </h2>
          <p className="mt-1 text-sm">Mande para quem também lida com licitações, contratos ou dinheiro público.</p>
          <CompartilharArtigo url={urlDoArtigo} titulo={artigo.titulo} className="mt-4" />
        </section>

        {artigo.ferramentas.length > 0 && (
          <section aria-labelledby="ferramentas-do-guia" className="mt-8">
            <h2 id="ferramentas-do-guia" className="text-sm font-bold text-ink-900 dark:text-ink-50">
              Consultas usadas neste guia
            </h2>
            <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {artigo.ferramentas.map((caminho) => {
                const cabecalho = CABECALHOS[caminho];
                if (!cabecalho) return null;
                return (
                  <li key={caminho}>
                    <Link
                      href={caminho}
                      className="flex h-full flex-col rounded-[14px] border-2 border-linha bg-white p-4 shadow-card transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-card-hover active:translate-x-0.5 active:translate-y-0.5 active:shadow-nb-press hover:bg-ink-50 dark:bg-ink-900 dark:hover:bg-ink-800"
                    >
                      <span className="text-sm font-medium text-ink-900 dark:text-ink-50">{cabecalho.titulo}</span>
                      <span className="mt-1 text-xs text-ink-500 dark:text-ink-400">{cabecalho.descricao}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        <section aria-labelledby="outros-guias" className="mt-8">
          <h2 id="outros-guias" className="text-sm font-bold text-ink-900 dark:text-ink-50">
            Outros guias
          </h2>
          <ul className="mt-3 divide-y divide-ink-100 rounded-[14px] border-2 border-linha bg-white shadow-card dark:divide-ink-800 dark:bg-ink-900">
            {outros.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/guias/${a.slug}`}
                  className="flex items-center justify-between gap-3 px-4 py-3 text-sm text-ink-700 hover:bg-ink-50 hover:text-ink-900 dark:text-ink-200 dark:hover:bg-ink-800 dark:hover:text-ink-50"
                >
                  {a.titulo}
                  <ArrowRight className="h-4 w-4 shrink-0 text-ink-400" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
