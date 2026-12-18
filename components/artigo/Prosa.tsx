import type { ReactNode } from "react";
import Link from "next/link";

/**
 * Peças de texto dos artigos de /guias. Cada artigo (lib/guias/*.tsx) é escrito
 * com elas, para todos terem o mesmo ritmo de leitura sem depender de um plugin
 * de tipografia.
 */

const TEXTO = "text-[15px] leading-7 text-ink-700 dark:text-ink-300";

export function Secao({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="mt-10 first:mt-0">
      <h2 className="text-lg font-semibold tracking-tight text-ink-900 dark:text-ink-50">{titulo}</h2>
      {children}
    </section>
  );
}

export function Subtitulo({ children }: { children: ReactNode }) {
  return <h3 className="mt-6 text-base font-semibold text-ink-900 dark:text-ink-50">{children}</h3>;
}

export function P({ children }: { children: ReactNode }) {
  return <p className={`mt-3 ${TEXTO}`}>{children}</p>;
}

export function Lista({ children, numerada = false }: { children: ReactNode; numerada?: boolean }) {
  const classe = `mt-3 space-y-2 pl-5 ${TEXTO} ${numerada ? "list-decimal" : "list-disc"}`;
  return numerada ? <ol className={classe}>{children}</ol> : <ul className={classe}>{children}</ul>;
}

export function Item({ children }: { children: ReactNode }) {
  return <li className="pl-1">{children}</li>;
}

/** Caixa de destaque para um aviso ou um resumo. */
export function Destaque({ titulo, children }: { titulo?: string; children: ReactNode }) {
  return (
    <div className="mt-5 rounded-[10px] border border-primary-200 bg-primary-50 p-4 dark:border-primary-900 dark:bg-primary-900/30">
      {titulo && <p className="text-sm font-semibold text-primary-900 dark:text-primary-100">{titulo}</p>}
      <div className={`${titulo ? "mt-1" : ""} text-sm leading-6 text-primary-900/90 dark:text-primary-100/90`}>
        {children}
      </div>
    </div>
  );
}

/** Link interno (outra página do QBuscado). */
export function L({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium text-primary-600 hover:underline dark:text-primary-400">
      {children}
    </Link>
  );
}
