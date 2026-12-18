import Link from "next/link";
import { AJUDA_FERRAMENTAS } from "@/lib/ajuda-ferramentas";
import { artigosDaFerramenta } from "@/lib/guias";
import { GUIAS_FERRAMENTAS } from "@/lib/guias-ferramentas";

const CLASSE_SUBTITULO = "text-sm font-semibold text-ink-900 dark:text-ink-50";
const CLASSE_TEXTO = "text-sm leading-relaxed text-ink-700 dark:text-ink-300";

/**
 * Texto explicativo abaixo de uma ferramenta: o que é, como usar, o que a busca
 * traz e perguntas frequentes. Componente de servidor, fora do <Suspense> da
 * página, para o texto ir no HTML inicial (as ferramentas em si só aparecem
 * depois que o JavaScript carrega). O conteúdo fica em lib/guias-ferramentas.ts.
 */
export function GuiaFerramenta({ caminho }: { caminho: string }) {
  const guia = GUIAS_FERRAMENTAS[caminho];
  if (!guia) return null;
  const ajuda = AJUDA_FERRAMENTAS[caminho];
  const leiaTambem = artigosDaFerramenta(caminho);
  const idTitulo = `guia-${caminho.replace(/\W/g, "")}`;

  return (
    <section aria-labelledby={idTitulo} className="px-4 pb-6 sm:px-6 lg:px-8 lg:pb-8">
      <div className="rounded-[10px] border border-ink-200 bg-white p-5 shadow-card dark:border-ink-700 dark:bg-ink-900 sm:p-6">
        <h2 id={idTitulo} className="text-base font-semibold tracking-tight text-ink-900 dark:text-ink-50">
          {guia.titulo}
        </h2>
        <div className={`mt-3 max-w-3xl space-y-3 ${CLASSE_TEXTO}`}>
          {guia.introducao.map((paragrafo) => (
            <p key={paragrafo}>{paragrafo}</p>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div>
            <h3 className={CLASSE_SUBTITULO}>Como usar</h3>
            <ol className={`mt-2 list-decimal space-y-1.5 pl-5 ${CLASSE_TEXTO}`}>
              {guia.passos.map((passo) => (
                <li key={passo}>{passo}</li>
              ))}
            </ol>
          </div>

          {ajuda && (
            <div>
              <h3 className={CLASSE_SUBTITULO}>O que a busca traz</h3>
              <ul className={`mt-2 list-disc space-y-1.5 pl-5 ${CLASSE_TEXTO}`}>
                {ajuda.retorna.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-ink-500 dark:text-ink-400">Fonte: {ajuda.fonte}.</p>
            </div>
          )}
        </div>

        {guia.dicas && guia.dicas.length > 0 && (
          <div className="mt-6">
            <h3 className={CLASSE_SUBTITULO}>Dicas</h3>
            <ul className={`mt-2 max-w-3xl list-disc space-y-1.5 pl-5 ${CLASSE_TEXTO}`}>
              {guia.dicas.map((dica) => (
                <li key={dica}>{dica}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6">
          <h3 className={CLASSE_SUBTITULO}>Perguntas frequentes</h3>
          <dl className="mt-2 max-w-3xl space-y-4">
            {guia.perguntas.map(({ pergunta, resposta }) => (
              <div key={pergunta}>
                <dt className="text-sm font-medium text-ink-800 dark:text-ink-100">{pergunta}</dt>
                <dd className={`mt-1 ${CLASSE_TEXTO}`}>{resposta}</dd>
              </div>
            ))}
          </dl>
        </div>

        {leiaTambem.length > 0 && (
          <div className="mt-6">
            <h3 className={CLASSE_SUBTITULO}>Leia também</h3>
            <ul className={`mt-2 max-w-3xl list-disc space-y-1.5 pl-5 ${CLASSE_TEXTO}`}>
              {leiaTambem.map((artigo) => (
                <li key={artigo.slug}>
                  <Link
                    href={`/guias/${artigo.slug}`}
                    className="font-medium text-primary-600 hover:underline dark:text-primary-400"
                  >
                    {artigo.titulo}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="mt-6 border-t border-ink-100 pt-4 text-xs text-ink-500 dark:border-ink-800 dark:text-ink-400">
          Veja o que cada consulta do QBuscado faz na página de{" "}
          <Link href="/ajuda" className="font-medium text-primary-600 hover:underline dark:text-primary-400">
            Ajuda
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
