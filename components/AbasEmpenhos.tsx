"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { cn } from "@/lib/cn";

const ABAS = [
  { href: "/empenhos-federal", rotulo: "Governo federal" },
  { href: "/empenhos-am", rotulo: "Governo do Amazonas" },
] as const;

/** Troca entre as duas telas de empenhos a receber, levando o CNPJ junto. */
export function AbasEmpenhos() {
  const pathname = usePathname();
  const cnpj = useSearchParams().get("cnpj");

  return (
    <nav aria-label="Esfera do governo" className="flex gap-1 rounded-xl border-2 border-linha bg-white p-1 shadow-nb dark:bg-ink-900 sm:w-fit">
      {ABAS.map((a) => {
        const ativa = pathname === a.href;
        return (
          <Link
            key={a.href}
            href={cnpj ? `${a.href}?cnpj=${encodeURIComponent(cnpj)}` : a.href}
            aria-current={ativa ? "page" : undefined}
            className={cn(
              "flex-1 rounded-lg px-3 py-1.5 text-center text-sm font-semibold transition-colors sm:flex-none",
              ativa
                ? "bg-brand-cyan text-ink-950"
                : "text-ink-600 hover:bg-ink-100 hover:text-ink-900 dark:text-ink-300 dark:hover:bg-ink-800 dark:hover:text-ink-50",
            )}
          >
            {a.rotulo}
          </Link>
        );
      })}
    </nav>
  );
}
