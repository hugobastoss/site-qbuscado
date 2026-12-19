import { Skeleton } from "@/components/ui/Skeleton";

/*
 * Fallback do Suspense enquanto o client da ferramenta carrega. Sem ele o guia abaixo
 * aparece no topo do HTML estático e pula de lugar quando a ferramenta surge (CLS alto).
 *
 * - "tela": ferramentas que já abrem mais altas que a tela (licitações, declarações,
 *   rastros). Basta ocupar a tela para o guia ficar abaixo da dobra.
 * - "busca": ferramentas que abrem só com o cartão de busca (CNPJ, empenhos). O esqueleto
 *   copia as alturas desse estado inicial para o guia não subir quando ele aparece.
 */
export function EsqueletoFerramenta({ tipo = "tela", intro = false }: { tipo?: "tela" | "busca"; intro?: boolean }) {
  if (tipo === "busca") {
    return (
      <div className="flex flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8" aria-busy="true">
        {intro && <Skeleton className="h-16 sm:h-11" />}
        <Skeleton className="h-[170px] rounded-[14px] sm:h-[118px]" />
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col gap-6 px-4 pb-24 pt-6 sm:px-6 lg:p-8" aria-busy="true">
      <Skeleton className="h-20 rounded-[14px]" />
      <div className="grid items-start gap-6 xl:grid-cols-2">
        <Skeleton className="h-[32rem] rounded-[14px]" />
        <Skeleton className="hidden h-[32rem] rounded-[14px] xl:block" />
      </div>
    </div>
  );
}
