"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Eye, FileDown, Plus, Printer, Search, ShoppingBasket, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Drawer } from "@/components/ui/Drawer";
import { Input } from "@/components/ui/Input";
import { CarrinhoModelos } from "@/components/declaracoes/CarrinhoModelos";
import { FolhaDeclaracao } from "@/components/declaracoes/FolhaDeclaracao";
import { cn } from "@/lib/cn";
import { EMPRESA_VAZIA } from "@/lib/declaracoes/dados";
import { abrirParaImprimir, montarHtmlDeImpressao } from "@/lib/declaracoes/impressao";
import { baixarArquivo, gerarWord } from "@/lib/declaracoes/word";
import { CATEGORIAS, MODELOS, MODELOS_POR_ID, buscarModelos } from "@/lib/declaracoes/modelos";
import type { Categoria, Modelo } from "@/lib/declaracoes/modelos";
import { EM_BRANCO, montarDeclaracao } from "@/lib/declaracoes/montar";
import type { DadosEmissao, DadosLicitacao } from "@/lib/declaracoes/tipos";

// Modelo em branco: empresa vazia e licitação com lacunas, para preencher à mão
// ("no(a) __________ nº __________, promovido pelo(a) __________").
const LICITACAO_EM_BRANCO: DadosLicitacao = { orgao: EM_BRANCO, modalidade: EM_BRANCO, numero: EM_BRANCO, processo: "", objeto: "" };
const EMISSAO_EM_BRANCO: DadosEmissao = { local: "", data: "", assinante: "representante", timbrado: false, logo: null };
const NOME_DO_ARQUIVO = "Modelos de declaração";

function emBranco(modelo: Modelo) {
  return montarDeclaracao(modelo, EMPRESA_VAZIA, LICITACAO_EM_BRANCO, EMISSAO_EM_BRANCO, {});
}

const CLASSE_CARTAO = "rounded-[14px] border-2 border-linha bg-white shadow-card dark:bg-ink-900";

/** Folhinha do card de topo: mostra a diferença entre o modelo em branco e o preenchido. */
function Amostra({ rotulo, destaque, children }: { rotulo: string; destaque?: boolean; children: React.ReactNode }) {
  return (
    <figure className="min-w-0 flex-1">
      <figcaption className="mb-1.5 text-xs font-bold uppercase tracking-wide">{rotulo}</figcaption>
      <div
        className={cn(
          "rounded-md bg-white px-3 py-2.5 text-[12px] leading-relaxed text-black shadow-[0_1px_4px_rgba(0,0,0,0.25)]",
          destaque && "ring-2 ring-ink-950",
        )}
      >
        {children}
      </div>
    </figure>
  );
}

export function ModelosClient() {
  const [carrinho, setCarrinho] = useState<string[]>([]);
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState<Categoria | "todas">("todas");
  const [previa, setPrevia] = useState<string | null>(null);
  const [carrinhoAberto, setCarrinhoAberto] = useState(false);
  const [gerando, setGerando] = useState(false);

  const encontrados = useMemo(() => {
    const porBusca = buscarModelos(busca);
    return categoria === "todas" ? porBusca : porBusca.filter((m) => m.categoria === categoria);
  }, [busca, categoria]);

  const itens = carrinho.map((id) => MODELOS_POR_ID[id]).filter(Boolean);
  const linkGerador = carrinho.length > 0 ? `/declaracoes?modelos=${carrinho.join(",")}` : "/declaracoes";
  const modeloDaPrevia = previa ? MODELOS_POR_ID[previa] : null;

  const alternar = useCallback((id: string) => {
    setCarrinho((atual) => (atual.includes(id) ? atual.filter((x) => x !== id) : [...atual, id]));
  }, []);
  const fecharPrevia = useCallback(() => setPrevia(null), []);

  async function baixarWord(ids: string[]) {
    if (ids.length === 0) return;
    setGerando(true);
    try {
      const blob = await gerarWord(ids.map((id) => emBranco(MODELOS_POR_ID[id])), EMISSAO_EM_BRANCO, []);
      baixarArquivo(blob, `${ids.length === 1 ? MODELOS_POR_ID[ids[0]].titulo : NOME_DO_ARQUIVO}.docx`);
    } finally {
      setGerando(false);
    }
  }

  function imprimir(ids: string[]) {
    if (ids.length === 0) return;
    abrirParaImprimir(montarHtmlDeImpressao(ids.map((id) => emBranco(MODELOS_POR_ID[id])), EMISSAO_EM_BRANCO, [], NOME_DO_ARQUIVO));
  }

  const contagemPorCategoria = useMemo(() => {
    const porBusca = buscarModelos(busca);
    return Object.fromEntries(CATEGORIAS.map((c) => [c.id, porBusca.filter((m) => m.categoria === c.id).length]));
  }, [busca]);

  return (
    <div className="flex flex-col gap-6 px-4 py-6 sm:px-6 lg:py-8 lg:pl-8 lg:pr-16">
      {/* ------------------------------------------------ chamada para o gerador */}
      <section
        aria-labelledby="preenchido"
        className="flex flex-col gap-5 rounded-[14px] border-2 border-linha bg-brand-cyan p-5 text-ink-950 shadow-card sm:p-6 xl:flex-row xl:items-center"
      >
        <div className="xl:max-w-md">
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide">
            <Sparkles className="h-4 w-4" aria-hidden /> Grátis e sem cadastro
          </p>
          <h2 id="preenchido" className="mt-1 text-lg font-bold tracking-tight sm:text-xl">
            Baixe já preenchido com os dados da sua empresa
          </h2>
          <p className="mt-2 text-sm leading-relaxed">
            No gerador, você digita o CNPJ e as declarações saem com a razão social, o endereço, o porte e o
            representante da empresa, além dos dados da licitação. É só conferir, baixar em Word ou PDF e assinar.
          </p>
          <Link
            href={linkGerador}
            className="mt-4 inline-flex h-11 items-center gap-2 rounded-xl border-2 border-linha bg-white px-4 text-sm font-semibold text-ink-950 shadow-nb transition duration-100 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-nb-press active:translate-x-[3px] active:translate-y-[3px] active:shadow-none sm:h-10"
          >
            {carrinho.length > 0
              ? `Preencher ${carrinho.length === 1 ? "o modelo" : `os ${carrinho.length} modelos`} do carrinho`
              : "Abrir o gerador de declarações"}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row" aria-label="Exemplo: o mesmo trecho em branco e preenchido">
          <Amostra rotulo="Modelo em branco">
            A empresa <strong>__________</strong>, inscrita no CNPJ sob o nº __________, com sede em __________,
            neste ato representada por __________, <strong>DECLARA</strong>…
          </Amostra>
          <Amostra rotulo="Preenchido no gerador (exemplo)" destaque>
            A empresa <strong>ALFA COMÉRCIO LTDA</strong>, inscrita no CNPJ sob o nº 00.000.000/0001-91, com sede em
            Rua das Flores, 100, Manaus/AM, neste ato representada por MARIA SILVA, <strong>DECLARA</strong>…
          </Amostra>
        </div>
      </section>

      {/* ------------------------------------------------ filtros */}
      <section aria-labelledby="vitrine" className="flex flex-col gap-4">
        <div>
          <h2 id="vitrine" className="text-lg font-bold text-ink-900 dark:text-ink-50">
            Escolha os modelos
          </h2>
          <p className="mt-1 text-sm text-ink-600 dark:text-ink-300">
            Adicione ao carrinho os modelos que o edital pede e baixe todos num arquivo só, em branco, para preencher à
            mão.
          </p>
        </div>

        <Input
          enterKeyHint="search"
          label="Buscar modelo"
          hideLabel
          placeholder="Buscar pelo nome, assunto ou artigo (ex.: menor, procuração, art. 63)"
          leftIcon={<Search className="h-4 w-4" aria-hidden />}
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          onClear={() => setBusca("")}
          onKeyDown={(e) => {
            if (e.key === "Escape") setBusca("");
          }}
          autoComplete="off"
        />

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoria">
          {[{ id: "todas" as const, titulo: "Todas" }, ...CATEGORIAS].map((c) => {
            const ativa = categoria === c.id;
            const quantidade = c.id === "todas" ? buscarModelos(busca).length : contagemPorCategoria[c.id];
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={ativa}
                onClick={() => setCategoria(c.id)}
                className={cn(
                  "inline-flex h-9 items-center gap-1.5 rounded-xl border-2 px-3 text-sm font-semibold transition duration-100",
                  ativa
                    ? "border-linha bg-brand-cyan text-ink-950 shadow-nb"
                    : "border-ink-200 bg-white text-ink-700 hover:border-linha dark:border-ink-700 dark:bg-ink-900 dark:text-ink-200",
                )}
              >
                {c.titulo}
                <span className="text-xs font-bold opacity-70">{quantidade}</span>
              </button>
            );
          })}
        </div>

        <p className="text-xs text-ink-500 dark:text-ink-400" aria-live="polite">
          {encontrados.length === MODELOS.length
            ? `${MODELOS.length} modelos`
            : `${encontrados.length} de ${MODELOS.length} modelos`}
        </p>
      </section>

      {/* ------------------------------------------------ vitrine */}
      {encontrados.length === 0 ? (
        <div className={cn(CLASSE_CARTAO, "p-6 text-center")}>
          <p className="text-sm text-ink-700 dark:text-ink-200">Nenhum modelo encontrado.</p>
          <Button
            className="mt-3"
            variant="secondary"
            size="sm"
            onClick={() => {
              setBusca("");
              setCategoria("todas");
            }}
          >
            Ver todos
          </Button>
        </div>
      ) : (
        <ul className="grid items-stretch gap-4 sm:grid-cols-2 2xl:grid-cols-3">
          {encontrados.map((modelo) => {
            const noCarrinho = carrinho.includes(modelo.id);
            const nomeCategoria = CATEGORIAS.find((c) => c.id === modelo.categoria)?.titulo;
            return (
              <li
                key={modelo.id}
                className={cn(
                  CLASSE_CARTAO,
                  "flex flex-col gap-3 p-5 transition",
                  noCarrinho && "outline-3 outline-offset-2 outline-primary-500",
                )}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wide text-ink-500 dark:text-ink-400">
                    {nomeCategoria}
                  </span>
                  {modelo.maisPedida && <Badge tone="accent">Mais pedida</Badge>}
                </div>
                <h3 className="text-base font-bold leading-snug text-ink-900 dark:text-ink-50">{modelo.titulo}</h3>
                <p className="text-sm leading-relaxed text-ink-700 dark:text-ink-200">{modelo.resumo}</p>
                <p className="mt-auto text-xs text-ink-500 dark:text-ink-400">{modelo.fundamento}</p>
                <div className="flex flex-wrap items-center gap-2 border-t-2 border-dashed border-ink-200 pt-3 dark:border-ink-700">
                  <Button
                    size="sm"
                    variant={noCarrinho ? "secondary" : "primary"}
                    leftIcon={
                      noCarrinho ? <Check className="h-4 w-4" aria-hidden /> : <Plus className="h-4 w-4" aria-hidden />
                    }
                    onClick={() => alternar(modelo.id)}
                    aria-pressed={noCarrinho}
                    aria-label={`${noCarrinho ? "Tirar do carrinho" : "Adicionar ao carrinho"}: ${modelo.titulo}`}
                  >
                    {noCarrinho ? "No carrinho" : "Adicionar"}
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    leftIcon={<Eye className="h-4 w-4" aria-hidden />}
                    onClick={() => setPrevia(modelo.id)}
                    aria-label={`Ver modelo: ${modelo.titulo}`}
                  >
                    Ver modelo
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {/* ------------------------------------------------ prévia de um modelo */}
      <Drawer
        aberto={modeloDaPrevia !== null}
        onFechar={fecharPrevia}
        titulo={modeloDaPrevia?.titulo ?? "Modelo"}
        rodape={
          modeloDaPrevia && (
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant={carrinho.includes(modeloDaPrevia.id) ? "secondary" : "primary"}
                leftIcon={
                  carrinho.includes(modeloDaPrevia.id) ? (
                    <Check className="h-4 w-4" aria-hidden />
                  ) : (
                    <Plus className="h-4 w-4" aria-hidden />
                  )
                }
                onClick={() => alternar(modeloDaPrevia.id)}
                aria-pressed={carrinho.includes(modeloDaPrevia.id)}
              >
                {carrinho.includes(modeloDaPrevia.id) ? "No carrinho" : "Adicionar ao carrinho"}
              </Button>
              <Button
                size="sm"
                variant="ghost"
                loading={gerando}
                leftIcon={<FileDown className="h-4 w-4" aria-hidden />}
                onClick={() => baixarWord([modeloDaPrevia.id])}
              >
                Baixar só este
              </Button>
            </div>
          )
        }
      >
        {modeloDaPrevia && (
          <>
            <p className="mb-3 text-xs text-ink-500 dark:text-ink-400">{modeloDaPrevia.fundamento}</p>
            <FolhaDeclaracao declaracao={emBranco(modeloDaPrevia)} logo={null} rodape={[]} />
          </>
        )}
      </Drawer>

      {/* ------------------------------------------------ carrinho */}
      <CarrinhoModelos
        aberto={carrinhoAberto}
        onAlternar={setCarrinhoAberto}
        itens={itens}
        onRemover={alternar}
        onEsvaziar={() => setCarrinho([])}
        gerandoWord={gerando}
        onWord={() => baixarWord(carrinho)}
        onPdf={() => imprimir(carrinho)}
        linkGerador={linkGerador}
      />

      {/* No celular não há lingueta: a barra acima da navegação abre o carrinho e já baixa. */}
      <div className="fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-30 border-t-[3px] border-linha bg-white px-4 py-2.5 dark:bg-ink-900 lg:hidden">
        <div className="mx-auto flex max-w-3xl items-center gap-2">
          <button
            type="button"
            onClick={() => setCarrinhoAberto(!carrinhoAberto)}
            aria-expanded={carrinhoAberto}
            aria-controls="carrinho-modelos"
            className="mr-auto flex min-w-0 items-center gap-2 rounded-lg py-1 pr-2 text-left text-sm font-semibold text-ink-900 dark:text-ink-50"
          >
            <ShoppingBasket className="h-4 w-4 shrink-0" aria-hidden />
            <span className="truncate">
              {carrinho.length} {carrinho.length === 1 ? "modelo" : "modelos"}
            </span>
          </button>
          <Button
            size="sm"
            disabled={carrinho.length === 0}
            loading={gerando}
            leftIcon={<FileDown className="h-4 w-4" aria-hidden />}
            onClick={() => baixarWord(carrinho)}
          >
            Word
          </Button>
          <Button
            size="sm"
            variant="secondary"
            disabled={carrinho.length === 0}
            leftIcon={<Printer className="h-4 w-4" aria-hidden />}
            onClick={() => imprimir(carrinho)}
          >
            PDF
          </Button>
        </div>
      </div>
    </div>
  );
}
