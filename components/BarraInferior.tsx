"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Building2, House, Menu, Search } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

interface Aba {
  href: string;
  rotulo: string;
  icone: LucideIcon;
  ativa: (caminho: string) => boolean;
}

/** As telas mais usadas ficam a um toque. As demais estão no Menu, que abre a gaveta. */
const ABAS: Aba[] = [
  { href: "/", rotulo: "Início", icone: House, ativa: (c) => c === "/" },
  { href: "/licitacoes", rotulo: "Licitações", icone: Search, ativa: (c) => c === "/licitacoes" },
  { href: "/cnpj", rotulo: "CNPJ", icone: Building2, ativa: (c) => c === "/cnpj" },
  { href: "/guias", rotulo: "Guias", icone: BookOpen, ativa: (c) => c === "/guias" || c.startsWith("/guias/") },
];

const CLASSE_ITEM =
  "flex min-w-0 flex-col items-center justify-center gap-1 text-[11px] font-semibold leading-none select-none [-webkit-touch-callout:none]";

/** O ícone fica numa "pílula" que se acende na aba atual, como nos apps nativos. */
function Pilula({ ativa, icone: Icone }: { ativa: boolean; icone: LucideIcon }) {
  return (
    <span
      className={cn(
        "flex h-7 w-14 items-center justify-center rounded-full border-2 transition-colors",
        ativa ? "border-linha bg-brand-cyan text-ink-950" : "border-transparent",
      )}
    >
      <Icone className="h-5 w-5" aria-hidden strokeWidth={ativa ? 2.4 : 2} />
    </span>
  );
}

/**
 * Barra de navegação fixa no pé da tela, no celular e no tablet (abaixo de 1024 px,
 * onde não há menu lateral). Respeita a barra de gestos do aparelho
 * (safe-area-inset-bottom). O espaço que ela ocupa é reservado no <body>
 * (app/layout.tsx) e na paginação, que gruda logo acima dela.
 */
export function BarraInferior({ menuAberto, onAbrirMenu }: { menuAberto: boolean; onAbrirMenu: () => void }) {
  const caminho = usePathname();
  const algumaAbaAtiva = ABAS.some((aba) => aba.ativa(caminho));

  return (
    <nav
      aria-label="Navegação rápida"
      className="fixed inset-x-0 bottom-0 z-40 border-t-[3px] border-linha bg-white pb-[env(safe-area-inset-bottom)] dark:bg-ink-900 lg:hidden"
    >
      <ul className="mx-auto grid h-16 max-w-xl grid-cols-5">
        {ABAS.map((aba) => {
          const ativa = aba.ativa(caminho);
          return (
            <li key={aba.href} className="flex">
              <Link
                href={aba.href}
                aria-current={ativa ? "page" : undefined}
                className={cn(
                  CLASSE_ITEM,
                  "flex-1",
                  ativa ? "text-ink-950 dark:text-ink-50" : "text-ink-500 dark:text-ink-400",
                )}
              >
                <Pilula ativa={ativa} icone={aba.icone} />
                <span className="max-w-full truncate px-0.5">{aba.rotulo}</span>
              </Link>
            </li>
          );
        })}
        <li className="flex">
          <button
            type="button"
            onClick={(e) => {
              // O Safari não dá foco a um botão no clique. Com o foco aqui, a gaveta sabe
              // pra quem devolvê-lo ao fechar (ver components/ui/Drawer.tsx).
              e.currentTarget.focus();
              onAbrirMenu();
            }}
            aria-expanded={menuAberto}
            className={cn(
              CLASSE_ITEM,
              "flex-1",
              // Numa tela que não tem aba própria (CPF, Sanções...), o Menu é que fica aceso.
              !algumaAbaAtiva || menuAberto ? "text-ink-950 dark:text-ink-50" : "text-ink-500 dark:text-ink-400",
            )}
          >
            <Pilula ativa={!algumaAbaAtiva || menuAberto} icone={Menu} />
            <span>Menu</span>
          </button>
        </li>
      </ul>
    </nav>
  );
}
