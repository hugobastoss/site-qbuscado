import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ARTIGOS, formatarDataArtigo } from "@/lib/guias";

export const metadata: Metadata = {
  title: "Guias | QBuscado",
  description:
    "Guias práticos sobre licitações, atas de registro de preço, pagamentos do governo, sanções, checagem de fornecedores e emendas parlamentares.",
};

export default function GuiasPage() {
  return (
    <div className="flex flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="rounded-[14px] border-2 border-linha bg-white p-5 shadow-card dark:bg-ink-900 sm:p-6">
        <h1 className="text-3xl font-bold tracking-tight text-ink-900 dark:text-ink-50 sm:text-4xl">
          Guias <em className="font-serif text-[1.1em] font-normal italic">práticos</em>
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-600 dark:text-ink-300">
          Explicações práticas para quem vende para o governo, contrata empresas ou acompanha o dinheiro público: como
          encontrar licitações, o que fazer antes de participar, como funcionam as atas e os pagamentos e como checar
          um fornecedor. Cada guia aponta para as consultas do QBuscado que ajudam a colocar a explicação em prática.
        </p>
      </div>

      <ul className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        {ARTIGOS.map((artigo) => (
          <li key={artigo.slug}>
            <Link
              href={`/guias/${artigo.slug}`}
              className="group flex h-full flex-col rounded-[14px] border-2 border-linha bg-white p-5 shadow-card transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-card-hover active:translate-x-0.5 active:translate-y-0.5 active:shadow-nb-press hover:bg-ink-50 dark:bg-ink-900 dark:hover:bg-ink-800"
            >
              <h2 className="text-base font-bold text-ink-900 group-hover:text-primary-700 dark:text-ink-50 dark:group-hover:text-primary-300">
                {artigo.titulo}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600 dark:text-ink-300">{artigo.descricao}</p>
              <p className="mt-4 flex items-center justify-between text-xs text-ink-500 dark:text-ink-400">
                <span>{formatarDataArtigo(artigo.atualizadoEm ?? artigo.publicadoEm)}</span>
                <span className="inline-flex items-center gap-1 font-medium text-primary-600 dark:text-primary-400">
                  Ler guia <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </span>
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
