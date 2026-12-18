"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { BarraInferior } from "@/components/BarraInferior";
import { MenuFerramentas } from "@/components/MenuFerramentas";
import { Badge } from "@/components/ui/Badge";
import { Drawer } from "@/components/ui/Drawer";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { CABECALHOS } from "@/lib/cabecalhos";
import { formatarDataHoraComSegundos } from "@/lib/formatters";
import { inscreverRelogio, lerAgora, lerAgoraNoServidor } from "@/lib/relogio";

/**
 * Relógio ao vivo no horário de Brasília (o fuso usado pelo PNCP), via
 * useSyncExternalStore — no servidor sempre reporta `null` (getServerSnapshot)
 * e o React corrige para o horário real logo após montar, sem o anti-padrão
 * de setState dentro de useEffect.
 */
function RelogioBrasilia() {
  const agora = useSyncExternalStore(inscreverRelogio, lerAgora, lerAgoraNoServidor);

  if (agora === null) return null;

  return (
    <span
      className="hidden text-base font-medium text-ink-500 dark:text-ink-400 sm:inline-flex"
      title="Todos os horários exibidos são de Brasília, o fuso usado pelo PNCP."
    >
      {formatarDataHoraComSegundos(new Date(agora).toISOString())} (UTC-3)
    </span>
  );
}

export function Header() {
  const [gavetaAberta, setGavetaAberta] = useState(false);
  // Estável entre renderizações: o Drawer refaz o efeito de foco quando `onFechar` muda.
  const fecharGaveta = useCallback(() => setGavetaAberta(false), []);
  const pathname = usePathname();
  // Sem entrada pra rota atual (a "/", a tela de pouso, e qualquer rota nova
  // ainda não cadastrada): mostra o nome do site em vez do título de uma ferramenta.
  // O ícone, porém, é sempre a logo — só o título e a descrição mudam por tela.
  const pagina = CABECALHOS[pathname] ?? (pathname.startsWith("/guias/") ? CABECALHOS["/guias"] : undefined);

  return (
    <>
      <header className="sticky top-0 z-40 border-b-[3px] border-linha bg-white/95 backdrop-blur dark:bg-ink-900/95">
        {/* 64 px (h-16) no celular e 96 px (h-24) a partir de 640 px. Quem gruda embaixo
            dela conta com essas alturas: o menu lateral (Sidebar), a barra de filtros
            (FiltrosAtivosBar) e o cabeçalho da tabela (ResultsTable). No celular, o menu
            abre pela barra inferior (BarraInferior), como num app. */}
        <div className="flex h-16 items-center justify-between gap-3 px-4 sm:h-24 sm:px-6">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            {/* Dentro de um guia, no celular: voltar para a lista, como num app. */}
            {pathname.startsWith("/guias/") && (
              <Link
                href="/guias"
                aria-label="Voltar para os guias"
                className="-ml-2 shrink-0 rounded-full p-2 text-ink-700 active:bg-ink-100 dark:text-ink-200 dark:active:bg-ink-800 lg:hidden"
              >
                <ArrowLeft className="h-5 w-5" aria-hidden />
              </Link>
            )}
            <Link href="/" className="flex min-w-0 items-center gap-2.5 rounded-lg sm:gap-3">
              <Image
                src="/icone_logo.png"
                alt=""
                width={48}
                height={48}
                className="h-9 w-9 shrink-0 rounded-xl sm:h-12 sm:w-12"
                priority
              />
              <div className="min-w-0 leading-tight">
                <p className="flex items-center gap-2 truncate text-base font-bold tracking-tight text-ink-900 dark:text-ink-50 sm:text-xl">
                  {pagina?.titulo ?? "QBuscado"}
                  {pagina?.beta && <Badge tone="accent">Beta</Badge>}
                </p>
                <p className="mt-0.5 truncate text-xs text-ink-500 dark:text-ink-400 sm:text-sm">
                  {pagina?.descricao ?? "Consulta inteligente de dados públicos"}
                </p>
              </div>
            </Link>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <RelogioBrasilia />
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Fora do <header>: o backdrop-blur dele prenderia o position: fixed da gaveta dentro da barra. */}
      {/* O tema rola junto com o menu: num rodapé fixo, em tela baixa (celular
          deitado), ele tomaria a altura toda e o menu sumiria. */}
      <Drawer aberto={gavetaAberta} onFechar={fecharGaveta} titulo="Menu" lado="esquerda">
        <MenuFerramentas onNavegar={fecharGaveta} />
        <div className="mt-6 border-t-2 border-linha pt-4">
          <ThemeToggle variante="linha" />
        </div>
      </Drawer>

      <BarraInferior menuAberto={gavetaAberta} onAbrirMenu={() => setGavetaAberta(true)} />
    </>
  );
}
