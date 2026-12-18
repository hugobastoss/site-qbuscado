import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { BookOpen } from "lucide-react";
import { ARTIGOS } from "@/lib/guias";
import { GRUPOS } from "@/lib/menu-ferramentas";

export const metadata: Metadata = {
  title: "QBuscado: Consulta inteligente de dados públicos",
  description:
    "Licitações, empresas, sanções, emendas parlamentares, convênios e outros dados públicos num só lugar, direto das fontes oficiais.",
};

export default function InicioPage() {
  return (
    <div className="flex flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      {/* Abertura em faixa ciano: o fundo é sempre claro, então o contorno interno
          e o texto ficam escuros também no modo escuro. */}
      <section className="rounded-[14px] border-[3px] border-linha bg-brand-cyan p-6 text-ink-950 shadow-card sm:p-8">
        <span className="inline-block rounded-[10px] border-2 border-ink-950 bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wide shadow-[3px_3px_0_0_var(--color-ink-950)]">
          Dados públicos, direto das fontes oficiais
        </span>
        <h1 className="mt-5 text-4xl font-bold leading-[1.02] tracking-tight sm:text-6xl">
          Menos busca. Mais <em className="font-serif text-[1.1em] font-normal italic">informação</em>.
        </h1>
        <p className="mt-4 max-w-2xl text-base font-medium sm:text-lg">
          Licitações, empresas, sanções, emendas parlamentares, convênios e outros dados públicos num só lugar.
        </p>
      </section>

      {GRUPOS.map((grupo) => (
        <div key={grupo.titulo}>
          <p className="mb-3 text-sm font-bold uppercase tracking-wide text-ink-900 dark:text-ink-50">
            {grupo.titulo}
          </p>
          {/* No celular, 2 colunas com o ícone em cima, como a tela inicial de um app. */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {grupo.itens.map(({ href, label, icone: Icone, beta }) => (
              <Link
                key={href}
                href={href}
                className="flex min-h-24 flex-col items-start justify-between gap-2.5 rounded-[14px] border-2 border-linha bg-white p-3.5 shadow-card sm:min-h-0 sm:flex-row sm:items-center sm:justify-start sm:gap-3 sm:p-4 transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-card-hover active:translate-x-0.5 active:translate-y-0.5 active:shadow-nb-press hover:bg-ink-50 dark:bg-ink-900 dark:hover:bg-ink-800"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-linha bg-brand-cyan text-ink-950">
                  <Icone className="h-4 w-4" aria-hidden />
                </span>
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold leading-tight text-ink-800 dark:text-ink-100 sm:font-medium">
                  {label}
                  {beta && <Badge tone="accent">Beta</Badge>}
                </span>
              </Link>
            ))}
          </div>
        </div>
      ))}

      <div>
        <div className="mb-3 flex items-baseline justify-between gap-3">
          <p className="text-sm font-bold uppercase tracking-wide text-ink-900 dark:text-ink-50">Guias</p>
          <Link href="/guias" className="text-sm font-semibold text-primary-600 underline decoration-2 underline-offset-4 dark:text-primary-400">
            Ver todos
          </Link>
        </div>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ARTIGOS.slice(0, 6).map((artigo) => (
            <li key={artigo.slug}>
              <Link
                href={`/guias/${artigo.slug}`}
                className="flex h-full items-start gap-3 rounded-[14px] border-2 border-linha bg-white p-4 shadow-card transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-card-hover active:translate-x-0.5 active:translate-y-0.5 active:shadow-nb-press hover:bg-ink-50 dark:bg-ink-900 dark:hover:bg-ink-800"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-linha bg-brand-cyan text-ink-950">
                  <BookOpen className="h-4 w-4" aria-hidden />
                </span>
                <span className="text-sm font-medium text-ink-800 dark:text-ink-100">{artigo.titulo}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
