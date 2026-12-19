import Link from "next/link";
import { ExternalLink, MessageSquareWarning } from "lucide-react";

const QUADRO_DE_SUGESTOES = "https://qbuscado.userjot.com";

/**
 * Convite para relatar erro num modelo ou pedir uma declaração que falta.
 * Componente de servidor: vai no HTML inicial, entre o gerador e o guia.
 */
export function CardSugestoes() {
  return (
    <section aria-labelledby="sugestoes-declaracoes" className="px-4 pb-6 sm:px-6 lg:px-8 lg:pb-8">
      <div className="flex flex-col gap-4 rounded-[14px] border-2 border-linha bg-brand-cyan p-5 text-ink-950 shadow-card sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-3">
          <MessageSquareWarning className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          <div>
            <h2 id="sugestoes-declaracoes" className="text-base font-bold tracking-tight">
              Achou um erro ou faltou alguma declaração?
            </h2>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed">
              Se um texto cita a lei errada, está desatualizado ou se o edital pede uma declaração que não está aqui,
              conte para a gente. Mande o nome da declaração e, se puder, o texto do modelo do edital. O quadro de
              sugestões é público: não inclua dados da sua empresa.
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
          <a
            href={QUADRO_DE_SUGESTOES}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border-2 border-linha bg-white px-4 text-sm font-semibold text-ink-950 shadow-nb transition duration-100 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-nb-press active:translate-x-[3px] active:translate-y-[3px] active:shadow-none sm:h-10"
          >
            Enviar sugestão ou erro
            <ExternalLink className="h-4 w-4" aria-hidden />
            <span className="sr-only">(abre em nova aba)</span>
          </a>
          <Link href="/contato" className="text-xs font-medium underline underline-offset-2 hover:no-underline">
            Outros canais de contato
          </Link>
        </div>
      </div>
    </section>
  );
}
