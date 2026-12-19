import type { DeclaracaoMontada, Logo, Paragrafo } from "@/lib/declaracoes/tipos";

function Trechos({ paragrafo }: { paragrafo: Paragrafo }) {
  return (
    <>
      {paragrafo.trechos.map((t, i) => (t.negrito ? <strong key={i}>{t.texto}</strong> : <span key={i}>{t.texto}</span>))}
    </>
  );
}

interface FolhaDeclaracaoProps {
  declaracao: DeclaracaoMontada;
  logo: Logo | null;
  rodape: string[];
}

/**
 * Prévia em "papel": o mesmo conteúdo que vai para o Word e o PDF, com fonte
 * e proporções parecidas. Fica branca também no tema escuro, como a folha
 * impressa.
 */
export function FolhaDeclaracao({ declaracao: d, logo, rodape }: FolhaDeclaracaoProps) {
  return (
    <div
      className="rounded-md bg-white px-5 py-6 text-[13px] leading-relaxed text-black shadow-[0_1px_4px_rgba(0,0,0,0.25)] sm:px-8 sm:py-8"
      style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
    >
      {logo && (
        // eslint-disable-next-line @next/next/no-img-element -- imagem local em data URL, não passa pelo otimizador
        <img src={logo.dataUrl} alt="Logotipo" className="mb-5 h-12 w-auto max-w-[70%] object-contain" />
      )}

      {d.cabecalho.length > 0 && (
        <div className="mb-3">
          {d.cabecalho.map((p, i) => (
            <p key={i}>
              <Trechos paragrafo={p} />
            </p>
          ))}
        </div>
      )}
      {d.objeto && (
        <p className="mb-4 sm:text-justify">
          <Trechos paragrafo={d.objeto} />
        </p>
      )}

      <p className="mb-4 text-center font-bold">{d.titulo.toUpperCase()}</p>

      {d.corpo.map((p, i) =>
        p.tipo === "item" ? (
          <p key={i} className="mb-1.5 ml-6 sm:text-justify">
            <Trechos paragrafo={p} />
          </p>
        ) : (
          <p key={i} className={p.tipo === "continuacao" ? "mb-2.5 mt-1.5 sm:text-justify" : "mb-2.5 indent-10 sm:text-justify"}>
            <Trechos paragrafo={p} />
          </p>
        ),
      )}

      <p className="mb-10 mt-5">{d.localData}</p>
      <div className="text-center">
        <span className="mx-auto mb-1 block w-56 max-w-full border-t border-black" aria-hidden />
        {d.assinatura.map((linha, i) => (
          <p key={i} className={i === 0 ? "font-bold" : undefined}>
            {linha}
          </p>
        ))}
      </div>

      {d.segundaAssinatura && (
        <>
          <p className="mb-10 mt-8">{d.segundaAssinatura.titulo}</p>
          <div className="text-center">
            <span className="mx-auto mb-1 block w-56 max-w-full border-t border-black" aria-hidden />
            {d.segundaAssinatura.linhas.map((linha, i) => (
              <p key={i} className={i === 0 ? "font-bold" : undefined}>
                {linha}
              </p>
            ))}
          </div>
        </>
      )}

      {rodape.length > 0 && (
        <div className="mt-8 border-t border-neutral-200 pt-2 text-center text-[10px] leading-snug text-neutral-500">
          {rodape.map((linha, i) => (
            <p key={i} className={i === 0 ? "font-bold" : undefined}>
              {linha}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
