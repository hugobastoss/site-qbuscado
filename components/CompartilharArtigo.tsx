"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Check, Link2, Mail, MessageCircle, Share2 } from "lucide-react";
import { cn } from "@/lib/cn";

interface CompartilharArtigoProps {
  /** Endereço completo do artigo (com https://). */
  url: string;
  titulo: string;
  /** Só os atalhos principais (WhatsApp, LinkedIn e copiar), para o topo do artigo. */
  compacto?: boolean;
  className?: string;
}

// Fundo e texto ficam fora da base: o cn só junta classes, sem resolver conflitos.
const CLASSE_BASE =
  "inline-flex h-9 items-center gap-1.5 rounded-xl border-2 border-linha px-3 text-sm font-semibold shadow-nb transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-nb-press";
const CLASSE_BOTAO = `${CLASSE_BASE} bg-white text-ink-900 dark:bg-ink-900 dark:text-ink-50`;
const CLASSE_DESTAQUE = `${CLASSE_BASE} bg-primary-500 text-ink-950`;

// O compartilhamento nativo (navigator.share) existe no celular e em alguns navegadores
// de computador. No servidor nunca existe: o botão só aparece depois de hidratar.
const semInscricao = () => () => {};
const temCompartilhamentoNativo = () => typeof navigator !== "undefined" && typeof navigator.share === "function";
const noServidor = () => false;

/**
 * Botões para compartilhar um guia. São links comuns para cada rede (sem scripts de
 * terceiros, então nada rastreia o leitor) e, quando o navegador oferece, o menu de
 * compartilhamento do próprio aparelho.
 */
export function CompartilharArtigo({ url, titulo, compacto = false, className }: CompartilharArtigoProps) {
  const nativo = useSyncExternalStore(semInscricao, temCompartilhamentoNativo, noServidor);
  const [copiado, setCopiado] = useState<"nao" | "sim" | "falhou">("nao");

  useEffect(() => {
    if (copiado === "nao") return;
    const timer = setTimeout(() => setCopiado("nao"), 2500);
    return () => clearTimeout(timer);
  }, [copiado]);

  const u = encodeURIComponent(url);
  const t = encodeURIComponent(titulo);
  const todasAsRedes = [
    { nome: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${titulo} ${url}`)}`, icone: MessageCircle },
    { nome: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { nome: "X", href: `https://x.com/intent/post?text=${t}&url=${u}` },
    { nome: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
  ];
  // No topo, só os atalhos principais. Se o aparelho tem o menu nativo (que já inclui
  // as outras redes), fica só o WhatsApp, para caber numa linha no celular.
  const redes = compacto ? todasAsRedes.slice(0, nativo ? 1 : 2) : todasAsRedes;

  async function copiarLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopiado("sim");
    } catch {
      setCopiado("falhou");
    }
  }

  async function compartilharNativo() {
    try {
      await navigator.share({ title: titulo, url });
    } catch {
      // O leitor fechou o menu sem escolher: nada a fazer.
    }
  }

  // Na versão compacta, no celular, os botões com ícone mostram só o ícone (o nome
  // continua no aria-label), para a linha caber na tela.
  const classeRotulo = compacto ? "sr-only sm:not-sr-only" : undefined;

  return (
    <div className={cn("flex flex-wrap items-center gap-2.5", className)}>
      {nativo && (
        <button type="button" onClick={compartilharNativo} className={CLASSE_DESTAQUE}>
          <Share2 className="h-4 w-4" aria-hidden />
          Compartilhar
        </button>
      )}
      {redes.map(({ nome, href, icone: Icone }) => (
        <a
          key={nome}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={CLASSE_BOTAO}
          aria-label={`Compartilhar no ${nome} (abre em nova aba)`}
        >
          {Icone && <Icone className="h-4 w-4" aria-hidden />}
          <span className={Icone ? classeRotulo : undefined}>{nome}</span>
        </a>
      ))}
      {!compacto && (
        <a href={`mailto:?subject=${t}&body=${encodeURIComponent(`${titulo}\n${url}`)}`} className={CLASSE_BOTAO}>
          <Mail className="h-4 w-4" aria-hidden />
          E-mail
        </a>
      )}
      <button type="button" onClick={copiarLink} className={CLASSE_BOTAO}>
        {copiado === "sim" ? <Check className="h-4 w-4" aria-hidden /> : <Link2 className="h-4 w-4" aria-hidden />}
        <span className={classeRotulo}>
          {copiado === "sim" ? "Link copiado" : copiado === "falhou" ? "Não deu para copiar" : "Copiar link"}
        </span>
      </button>
      <span className="sr-only" aria-live="polite">
        {copiado === "sim" ? "Link copiado" : copiado === "falhou" ? "Não foi possível copiar o link" : ""}
      </span>
    </div>
  );
}
