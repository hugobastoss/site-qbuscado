"use client";

import { useRef, useState } from "react";
import type { ComponentType } from "react";
import * as Collapsible from "@radix-ui/react-collapsible";
import {
  Ambulance,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  FlaskConical,
  HeartPulse,
  Pill,
  ShieldCheck,
  Smile,
  SprayCan,
  Stethoscope,
  Syringe,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PESQUISAS_RAPIDAS, type PesquisaRapida } from "@/lib/data/dominio";
import { cn } from "@/lib/cn";

const ICONE_POR_ID: Record<string, ComponentType<{ className?: string }>> = {
  medicamentos: Pill,
  hospitalar: HeartPulse,
  odontologico: Smile,
  laboratorio: FlaskConical,
  equipamentos_medicos: Stethoscope,
  epi: ShieldCheck,
  vacinas: Syringe,
  limpeza: SprayCan,
  ambulancias: Ambulance,
};

interface QuickSearchesProps {
  onSelecionar: (pesquisa: PesquisaRapida) => void;
  idAtivo?: string;
}

export function QuickSearches({ onSelecionar, idAtivo }: QuickSearchesProps) {
  const [aberto, setAberto] = useState(false);
  const [podeVoltar, setPodeVoltar] = useState(false);
  const [podeAvancar, setPodeAvancar] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  function atualizarSetas() {
    const el = scrollRef.current;
    if (!el) return;
    setPodeVoltar(el.scrollLeft > 4);
    setPodeAvancar(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }

  function rolar(direcao: -1 | 1) {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direcao * el.clientWidth * 0.8, behavior: "smooth" });
  }

  const CLASSE_SETA =
    "hidden sm:flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-linha bg-white text-ink-700 hover:bg-ink-50 hover:text-ink-950 disabled:cursor-not-allowed disabled:opacity-30 dark:bg-ink-900 dark:text-ink-200 dark:hover:bg-ink-800 dark:hover:text-ink-50";

  return (
    <Collapsible.Root
      open={aberto}
      onOpenChange={(proximo) => {
        setAberto(proximo);
        if (proximo) requestAnimationFrame(atualizarSetas);
      }}
    >
      <h2>
        <Collapsible.Trigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="md"
            leftIcon={<Zap className="h-4 w-4" aria-hidden />}
            rightIcon={
              aberto ? (
                <ChevronUp className="h-4 w-4" aria-hidden />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden />
              )
            }
          >
            Pesquisas rápidas
          </Button>
        </Collapsible.Trigger>
      </h2>

      <Collapsible.Content className="overflow-hidden data-[state=open]:animate-[collapsible-down_200ms_ease-out] data-[state=closed]:animate-[collapsible-up_200ms_ease-out]">
        <div className="mt-2 flex items-center gap-2">
          <button
            type="button"
            onClick={() => rolar(-1)}
            disabled={!podeVoltar}
            aria-label="Ver pesquisas anteriores"
            className={CLASSE_SETA}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden />
          </button>

          <div
            ref={scrollRef}
            onScroll={atualizarSetas}
            className="flex flex-1 gap-3 overflow-x-auto scroll-smooth scrollbar-oculta snap-x snap-mandatory pt-1 pr-2 pb-3 pl-1"
          >
            {PESQUISAS_RAPIDAS.map((pesquisa) => {
              const Icone = ICONE_POR_ID[pesquisa.id] ?? Pill;
              const ativo = idAtivo === pesquisa.id;
              return (
                <button
                  key={pesquisa.id}
                  type="button"
                  onClick={() => onSelecionar(pesquisa)}
                  className={cn(
                    "flex shrink-0 basis-[43%] snap-start flex-col items-start gap-1 rounded-xl border-2 border-linha p-2.5 text-left transition duration-150",
                    "sm:basis-[31%] md:basis-[23%] lg:basis-[calc((100%-2rem)/5)]",
                    "hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-card-hover active:translate-x-0.5 active:translate-y-0.5 active:shadow-nb-press",
                    ativo
                      ? "bg-brand-cyan shadow-nb [&_span]:text-ink-950"
                      : "bg-white shadow-nb dark:bg-ink-900",
                  )}
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary-50 text-primary-600 dark:bg-primary-900 dark:text-primary-400">
                    <Icone className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="text-xs font-semibold text-ink-900 dark:text-ink-50">{pesquisa.titulo}</span>
                  <span className="text-xs text-ink-500 dark:text-ink-400">{pesquisa.descricao}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => rolar(1)}
            disabled={!podeAvancar}
            aria-label="Ver mais pesquisas"
            className={CLASSE_SETA}
          >
            <ChevronRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </Collapsible.Content>
    </Collapsible.Root>
  );
}
