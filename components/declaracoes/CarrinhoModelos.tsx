"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, FileDown, PenLine, Printer, ShoppingBasket, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import type { Modelo } from "@/lib/declaracoes/modelos";

interface CarrinhoModelosProps {
  aberto: boolean;
  onAlternar: (aberto: boolean) => void;
  itens: Modelo[];
  onRemover: (id: string) => void;
  onEsvaziar: () => void;
  gerandoWord: boolean;
  onWord: () => void;
  onPdf: () => void;
  /** Link do gerador já com os modelos do carrinho marcados. */
  linkGerador: string;
}

/**
 * Carrinho da vitrine de modelos: gaveta na borda direita, no mesmo formato da
 * gaveta de download do gerador (GavetaDownload). Fechada, mostra só a lingueta
 * com a quantidade. No celular, quem abre é a barra de baixo (ModelosClient).
 */
export function CarrinhoModelos({
  aberto,
  onAlternar,
  itens,
  onRemover,
  onEsvaziar,
  gerandoWord,
  onWord,
  onPdf,
  linkGerador,
}: CarrinhoModelosProps) {
  const fecharRef = useRef<HTMLButtonElement>(null);
  const total = itens.length;

  useEffect(() => {
    if (!aberto) return;
    fecharRef.current?.focus({ preventScroll: true });
    const aoTeclar = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") onAlternar(false);
    };
    document.addEventListener("keydown", aoTeclar);
    return () => document.removeEventListener("keydown", aoTeclar);
  }, [aberto, onAlternar]);

  const resumo = total === 0 ? "carrinho vazio" : `${total} ${total === 1 ? "modelo" : "modelos"} no carrinho`;

  return (
    <div
      style={{ "--gaveta": "min(21rem, calc(100vw - 3.5rem))" } as CSSProperties}
      className={cn(
        "fixed right-0 top-20 z-20 flex items-start transition-transform duration-300 ease-out motion-reduce:transition-none sm:top-28",
        aberto ? "translate-x-0" : "translate-x-(--gaveta)",
      )}
    >
      <button
        type="button"
        onClick={() => onAlternar(!aberto)}
        aria-expanded={aberto}
        aria-controls="carrinho-modelos"
        aria-label={`${aberto ? "Fechar" : "Abrir"} carrinho: ${resumo}`}
        title={resumo}
        className="-mr-0.5 mt-6 hidden w-11 flex-col items-center gap-2 rounded-l-xl border-2 border-r-0 border-linha bg-brand-cyan px-1 py-3 text-ink-950 shadow-drawer transition duration-100 hover:-translate-x-0.5 lg:flex"
      >
        <ShoppingBasket className="h-5 w-5" aria-hidden />
        <span className="text-base font-bold leading-none">{total}</span>
        <span className="rotate-180 text-xs font-bold uppercase tracking-wider [writing-mode:vertical-rl]">Carrinho</span>
        {aberto ? <ChevronRight className="h-4 w-4" aria-hidden /> : <ChevronLeft className="h-4 w-4" aria-hidden />}
      </button>

      <aside
        id="carrinho-modelos"
        aria-label="Carrinho de modelos"
        inert={!aberto}
        className="max-h-[calc(100dvh-13rem)] w-(--gaveta) overflow-y-auto rounded-l-[14px] border-2 border-r-0 border-linha bg-white p-5 shadow-drawer dark:bg-ink-900 lg:max-h-[calc(100dvh-9rem)]"
      >
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-lg font-bold text-ink-900 dark:text-ink-50">
            {total === 0 ? "Carrinho vazio" : `Carrinho (${total})`}
          </h2>
          <button
            ref={fecharRef}
            type="button"
            onClick={() => onAlternar(false)}
            aria-label="Fechar carrinho"
            className="-mr-1 -mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-500 hover:bg-ink-100 hover:text-ink-900 dark:text-ink-400 dark:hover:bg-ink-800 dark:hover:text-ink-50"
          >
            <ChevronRight className="h-5 w-5" aria-hidden />
          </button>
        </div>

        {total === 0 ? (
          <p className="mt-2 text-sm text-ink-600 dark:text-ink-300">
            Clique em “Adicionar” nos modelos que o edital pede. Eles saem num arquivo só, um por página.
          </p>
        ) : (
          <>
            <ul className="mt-3 flex flex-col gap-1.5">
              {itens.map((modelo) => (
                <li
                  key={modelo.id}
                  className="flex items-start gap-2 rounded-lg border-2 border-ink-200 px-2.5 py-2 text-sm text-ink-900 dark:border-ink-700 dark:text-ink-50"
                >
                  <span className="min-w-0 flex-1 leading-snug">{modelo.titulo}</span>
                  <button
                    type="button"
                    onClick={() => onRemover(modelo.id)}
                    aria-label={`Tirar do carrinho: ${modelo.titulo}`}
                    className="-mr-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-ink-500 hover:bg-ink-100 hover:text-ink-900 dark:text-ink-400 dark:hover:bg-ink-800 dark:hover:text-ink-50"
                  >
                    <X className="h-4 w-4" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
            <Button
              variant="ghost"
              size="sm"
              className="mt-1"
              leftIcon={<Trash2 className="h-4 w-4" aria-hidden />}
              onClick={onEsvaziar}
            >
              Esvaziar
            </Button>
          </>
        )}

        <div className="mt-4 flex flex-col gap-2">
          <Button
            fullWidth
            disabled={total === 0}
            loading={gerandoWord}
            leftIcon={<FileDown className="h-4 w-4" aria-hidden />}
            onClick={onWord}
          >
            Baixar em branco (Word)
          </Button>
          <Button
            fullWidth
            variant="secondary"
            disabled={total === 0}
            leftIcon={<Printer className="h-4 w-4" aria-hidden />}
            onClick={onPdf}
          >
            Imprimir ou PDF
          </Button>
        </div>

        <div className="mt-4 rounded-xl border-2 border-linha bg-brand-cyan p-3 text-sm text-ink-950">
          <p className="font-semibold">Prefere já preenchido?</p>
          <p className="mt-0.5 text-xs">
            Leve {total > 0 ? "estes modelos" : "a seleção"} para o gerador e preencha com os dados da empresa e da
            licitação.
          </p>
          <Link
            href={linkGerador}
            className="mt-2 inline-flex h-9 items-center gap-1.5 rounded-xl border-2 border-linha bg-white px-3 text-sm font-semibold text-ink-950 shadow-nb transition duration-100 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-nb-press"
          >
            <PenLine className="h-4 w-4" aria-hidden />
            Preencher no gerador
          </Link>
        </div>

        <p className="mt-3 text-xs text-ink-500 dark:text-ink-400">
          Os modelos saem com “__________” nos campos para preencher à mão. Se o edital trouxer modelo próprio, use o
          texto dele.
        </p>
      </aside>
    </div>
  );
}
