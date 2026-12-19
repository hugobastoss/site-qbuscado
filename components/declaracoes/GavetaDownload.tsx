"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { AlertTriangle, Check, ChevronLeft, ChevronRight, FileDown, FileSignature, Printer } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

interface GavetaDownloadProps {
  aberta: boolean;
  onAlternar: (aberta: boolean) => void;
  total: number;
  /** [campo, em quantas declarações ele ficou em branco]. */
  pendencias: [string, number][];
  gerandoWord: boolean;
  onWord: () => void;
  onPdf: () => void;
}

/**
 * Gaveta na borda direita da tela, com o resumo e os botões de download.
 * Fechada, mostra só a lingueta: quantas declarações e quantos campos estão em
 * branco. Abre e fecha na horizontal, sem cobrir a tela inteira, então dá para
 * continuar preenchendo com ela aberta. Fechada, o painel fica fora da tela
 * (elemento fixo fora da tela não cria rolagem horizontal).
 *
 * No celular não há lingueta: quem abre é o botão da barra de baixo
 * (DeclaracoesClient).
 */
export function GavetaDownload({ aberta, onAlternar, total, pendencias, gerandoWord, onWord, onPdf }: GavetaDownloadProps) {
  const fecharRef = useRef<HTMLButtonElement>(null);
  const emBranco = pendencias.length;

  useEffect(() => {
    if (!aberta) return;
    fecharRef.current?.focus({ preventScroll: true });
    const aoTeclar = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") onAlternar(false);
    };
    document.addEventListener("keydown", aoTeclar);
    return () => document.removeEventListener("keydown", aoTeclar);
  }, [aberta, onAlternar]);

  const titulo =
    total === 0 ? "Nenhuma declaração marcada" : total === 1 ? "1 declaração pronta" : `${total} declarações prontas`;
  const resumoLingueta = `${total} ${total === 1 ? "declaração" : "declarações"}, ${
    emBranco === 0 ? "nenhum campo em branco" : `${emBranco} ${emBranco === 1 ? "campo" : "campos"} em branco`
  }`;

  return (
    <div
      style={{ "--gaveta": "min(20rem, calc(100vw - 3.5rem))" } as CSSProperties}
      className={cn(
        "fixed right-0 top-20 z-20 flex items-start transition-transform duration-300 ease-out motion-reduce:transition-none sm:top-28",
        aberta ? "translate-x-0" : "translate-x-(--gaveta)",
      )}
    >
      {/* Lingueta: sempre visível no computador, mesmo com a gaveta fechada. */}
      <button
        type="button"
        onClick={() => onAlternar(!aberta)}
        aria-expanded={aberta}
        aria-controls="gaveta-download"
        aria-label={`${aberta ? "Fechar" : "Abrir"} painel de download: ${resumoLingueta}`}
        title={resumoLingueta}
        className="-mr-0.5 mt-6 hidden w-11 flex-col items-center gap-2 rounded-l-xl border-2 border-r-0 border-linha bg-brand-cyan px-1 py-3 text-ink-950 shadow-drawer transition duration-100 hover:-translate-x-0.5 lg:flex"
      >
        <FileSignature className="h-5 w-5" aria-hidden />
        <span className="text-base font-bold leading-none">{total}</span>
        <span className="text-xs font-bold uppercase tracking-wider [writing-mode:vertical-rl] rotate-180">
          Baixar
        </span>
        {emBranco > 0 ? (
          <span className="flex min-w-7 flex-col items-center gap-0.5 rounded-lg border-2 border-linha bg-warning-100 px-1 py-1 text-xs font-bold leading-none text-ink-950">
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden />
            {emBranco}
          </span>
        ) : (
          total > 0 && (
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border-2 border-linha bg-success-100 text-ink-950">
              <Check className="h-4 w-4" aria-hidden />
            </span>
          )
        )}
        {aberta ? <ChevronRight className="h-4 w-4" aria-hidden /> : <ChevronLeft className="h-4 w-4" aria-hidden />}
      </button>

      <aside
        id="gaveta-download"
        aria-label="Baixar declarações"
        inert={!aberta}
        className="max-h-[calc(100dvh-13rem)] w-(--gaveta) overflow-y-auto rounded-l-[14px] border-2 border-r-0 border-linha bg-white p-5 shadow-drawer dark:bg-ink-900 lg:max-h-[calc(100dvh-9rem)]"
      >
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-lg font-bold text-ink-900 dark:text-ink-50">{titulo}</h2>
          <button
            ref={fecharRef}
            type="button"
            onClick={() => onAlternar(false)}
            aria-label="Fechar painel de download"
            className="-mr-1 -mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-500 hover:bg-ink-100 hover:text-ink-900 dark:text-ink-400 dark:hover:bg-ink-800 dark:hover:text-ink-50"
          >
            <ChevronRight className="h-5 w-5" aria-hidden />
          </button>
        </div>
        <p className="mt-1 text-sm text-ink-600 dark:text-ink-300">Um único arquivo, com cada declaração numa página.</p>

        {emBranco > 0 ? (
          <div className="mt-4 rounded-xl border-2 border-warning-600 bg-warning-50 p-3 text-sm text-ink-900 dark:bg-ink-800 dark:text-ink-50">
            <p className="flex items-center gap-1.5 font-semibold">
              <AlertTriangle className="h-4 w-4 shrink-0 text-warning-600" aria-hidden />
              {emBranco} {emBranco === 1 ? "campo em branco" : "campos em branco"}
            </p>
            <p className="mt-1 text-xs text-ink-600 dark:text-ink-300">Eles saem como “__________” para preencher à mão.</p>
            <ul className="mt-2 list-disc space-y-0.5 pl-5">
              {pendencias.map(([campo, vezes]) => (
                <li key={campo}>
                  {campo}
                  {vezes > 1 && <span className="text-ink-500 dark:text-ink-400"> ({vezes} declarações)</span>}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          total > 0 && (
            <p className="mt-4 flex items-center gap-1.5 rounded-xl border-2 border-success-600 bg-success-50 p-3 text-sm font-semibold text-ink-900 dark:bg-ink-800 dark:text-ink-50">
              <Check className="h-4 w-4 shrink-0 text-success-600" aria-hidden />
              Todos os campos preenchidos
            </p>
          )
        )}

        <div className="mt-4 flex flex-col gap-2">
          <Button
            fullWidth
            disabled={total === 0}
            loading={gerandoWord}
            leftIcon={<FileDown className="h-4 w-4" aria-hidden />}
            onClick={onWord}
          >
            Baixar Word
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
        <p className="mt-3 text-xs text-ink-500 dark:text-ink-400">
          Modelos de referência: se o edital trouxer modelo próprio, use o texto dele. Confira tudo antes de assinar:
          declaração falsa é infração (Lei 14.133/2021, art. 155, VIII) e pode ser crime.
        </p>
      </aside>

    </div>
  );
}
