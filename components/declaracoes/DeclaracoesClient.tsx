"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ChangeEvent, FormEvent, ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  Building2,
  Check,
  FileDown,
  ImagePlus,
  Landmark,
  Pencil,
  Printer,
  RotateCcw,
  Search,
  ShieldCheck,
  Trash2,
  UserPlus,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { FolhaDeclaracao } from "@/components/declaracoes/FolhaDeclaracao";
import { GavetaDownload } from "@/components/declaracoes/GavetaDownload";
import { buscarEmpresa } from "@/lib/api-cnpj";
import { cn } from "@/lib/cn";
import { mascararCnpj, mascararCpf } from "@/lib/formatters";
import {
  EMPRESA_VAZIA,
  apagarDadosSalvos,
  empresaDaReceita,
  hojeIso,
  lerDadosSalvos,
  prepararLogo,
  regimeDaReceita,
  salvarDados,
} from "@/lib/declaracoes/dados";
import { abrirParaImprimir, montarHtmlDeImpressao } from "@/lib/declaracoes/impressao";
import { CATEGORIAS, IDS_MAIS_PEDIDAS, MODELOS, MODELOS_POR_ID, buscarModelos } from "@/lib/declaracoes/modelos";
import type { Modelo } from "@/lib/declaracoes/modelos";
import {
  linhasDoRodape,
  montarDeclaracao,
  nomeDeArquivo,
  normalizarModalidade,
  referenciaDaLicitacao,
} from "@/lib/declaracoes/montar";
import type {
  AjustesDeclaracao,
  Assinante,
  DadosEmpresa,
  DadosLicitacao,
  Logo,
  Pessoa,
  Porte,
} from "@/lib/declaracoes/tipos";
import { baixarArquivo, gerarWord } from "@/lib/declaracoes/word";
import type { Socio } from "@/types/cnpj";

const CLASSE_CARTAO = "rounded-[14px] border-2 border-linha bg-white p-5 shadow-card dark:bg-ink-900 sm:p-6";
const CLASSE_TEXTAREA =
  "w-full rounded-xl border-2 border-linha bg-white px-3 py-2 text-base text-ink-900 shadow-nb placeholder:text-ink-400 focus:outline-3 focus:outline-offset-2 focus:outline-accent-600 dark:bg-ink-900 dark:text-ink-50 dark:placeholder:text-ink-500 sm:text-sm";
const CLASSE_ROTULO = "text-sm font-medium text-ink-700 dark:text-ink-200";
const CLASSE_DICA = "text-xs text-ink-500 dark:text-ink-400";

const LIMITE_OBJETO = 1500;

const LICITACAO_VAZIA: DadosLicitacao = { orgao: "", modalidade: "", numero: "", processo: "", objeto: "" };

/** Dados da licitação vindos do link "Gerar declarações" da busca de licitações. */
function licitacaoDosParametros(params: URLSearchParams): DadosLicitacao {
  const ler = (chave: string) => (params.get(chave) ?? "").slice(0, LIMITE_OBJETO);
  return {
    orgao: ler("orgao"),
    modalidade: normalizarModalidade(ler("modalidade")),
    numero: ler("numero"),
    processo: ler("processo"),
    objeto: ler("objeto"),
  };
}

/** Ajustes de um modelo, com a opção inicial calculada a partir dos dados da empresa. */
function ajustesDe(modelo: Modelo, ajustes: Record<string, AjustesDeclaracao>, empresa: DadosEmpresa): AjustesDeclaracao {
  const atual = ajustes[modelo.id] ?? {};
  if (atual.opcao === undefined && modelo.opcaoInicial) return { ...atual, opcao: modelo.opcaoInicial(empresa) };
  return atual;
}

function Etapa({ numero, titulo, descricao, children }: { numero: number; titulo: string; descricao?: ReactNode; children: ReactNode }) {
  const id = `etapa-${numero}`;
  return (
    <section aria-labelledby={id} className={CLASSE_CARTAO}>
      <div className="flex items-start gap-3">
        <span
          aria-hidden
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 border-linha bg-brand-cyan text-sm font-bold text-ink-950"
        >
          {numero}
        </span>
        <div className="min-w-0">
          <h2 id={id} className="text-lg font-bold text-ink-900 dark:text-ink-50">
            {titulo}
          </h2>
          {descricao && <p className="mt-0.5 text-sm text-ink-600 dark:text-ink-300">{descricao}</p>}
        </div>
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function CamposPessoa({
  pessoa,
  onChange,
  comRg,
  rotuloCargo,
}: {
  pessoa: Pessoa;
  onChange: (pessoa: Pessoa) => void;
  comRg?: boolean;
  rotuloCargo: string;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Input label="Nome completo" value={pessoa.nome} onChange={(e) => onChange({ ...pessoa, nome: e.target.value })} autoComplete="off" />
      </div>
      <Input
        label="CPF"
        inputMode="numeric"
        placeholder="000.000.000-00"
        value={pessoa.cpf}
        maxLength={14}
        onChange={(e) => onChange({ ...pessoa, cpf: mascararCpf(e.target.value) })}
        autoComplete="off"
      />
      {comRg && (
        <Input label="RG e órgão emissor" value={pessoa.rg} onChange={(e) => onChange({ ...pessoa, rg: e.target.value })} autoComplete="off" />
      )}
      <Input
        label={rotuloCargo}
        placeholder="Ex.: Sócio-administrador"
        value={pessoa.cargo}
        onChange={(e) => onChange({ ...pessoa, cargo: e.target.value })}
        autoComplete="off"
      />
    </div>
  );
}

export function DeclaracoesClient() {
  // Primeiro hook de propósito: na pré-renderização ele interrompe a árvore
  // aqui (até o <Suspense>), então os useState abaixo só rodam no navegador.
  const params = useSearchParams();

  const [salvo] = useState(() => (typeof window === "undefined" ? null : lerDadosSalvos()));
  const [empresa, setEmpresa] = useState<DadosEmpresa>(salvo?.empresa ?? EMPRESA_VAZIA);
  const [logo, setLogo] = useState<Logo | null>(salvo?.logo ?? null);
  const [timbrado, setTimbrado] = useState(salvo?.timbrado ?? false);
  const [lembrar, setLembrar] = useState(salvo !== null);
  const [licitacao, setLicitacao] = useState<DadosLicitacao>(() => licitacaoDosParametros(params));
  const [veioDaBusca, setVeioDaBusca] = useState(() => Boolean(params.get("orgao") || params.get("numero")));

  const [local, setLocal] = useState(() =>
    salvo?.empresa.cidade ? [salvo.empresa.cidade, salvo.empresa.uf].filter(Boolean).join("/") : "",
  );
  const [data, setData] = useState(hojeIso);
  const [assinante, setAssinante] = useState<Assinante>("representante");
  const [mostrarCredenciado, setMostrarCredenciado] = useState(Boolean(salvo?.empresa.credenciado.nome));

  // Vindo da vitrine de modelos (?modelos=a,b,c), chega com o carrinho marcado.
  const [selecionadas, setSelecionadas] = useState<string[]>(() => {
    const doCarrinho = (params.get("modelos") ?? "").split(",").filter((id) => id in MODELOS_POR_ID);
    return doCarrinho.length > 0 ? doCarrinho : IDS_MAIS_PEDIDAS;
  });
  const [ajustes, setAjustes] = useState<Record<string, AjustesDeclaracao>>({});
  const [editando, setEditando] = useState<string | null>(null);
  const [busca, setBusca] = useState("");
  const encontrados = useMemo(() => new Set(buscarModelos(busca).map((m) => m.id)), [busca]);

  const [cnpjBusca, setCnpjBusca] = useState(salvo?.empresa.cnpj ?? "");
  const [statusBusca, setStatusBusca] = useState<"idle" | "carregando" | "ok" | "erro">("idle");
  const [mensagemBusca, setMensagemBusca] = useState<string>();
  const [socios, setSocios] = useState<Socio[]>([]);
  const abortRef = useRef<AbortController | null>(null);

  const [gerando, setGerando] = useState<string | null>(null);
  const [gavetaAberta, setGavetaAberta] = useState(false);
  // Só nesta visita: o aviso de privacidade volta ao recarregar a página.
  const [avisoVisto, setAvisoVisto] = useState(false);
  const [erroLogo, setErroLogo] = useState<string>();

  // Só grava no aparelho quando a pessoa pede; desmarcar apaga.
  useEffect(() => {
    if (lembrar) salvarDados({ empresa, logo, timbrado });
  }, [lembrar, empresa, logo, timbrado]);

  const emissao = useMemo(
    () => ({ local, data, assinante, timbrado, logo: timbrado ? logo : null }),
    [local, data, assinante, timbrado, logo],
  );
  const rodape = useMemo(() => (timbrado ? linhasDoRodape(empresa) : []), [timbrado, empresa]);

  const disponiveis = useMemo(
    () => new Set(MODELOS.filter((m) => !m.indisponivel?.(empresa)).map((m) => m.id)),
    [empresa],
  );

  const montadas = useMemo(
    () =>
      MODELOS.filter((m) => selecionadas.includes(m.id) && disponiveis.has(m.id)).map((m) =>
        montarDeclaracao(m, empresa, licitacao, emissao, ajustesDe(m, ajustes, empresa)),
      ),
    [selecionadas, disponiveis, empresa, licitacao, emissao, ajustes],
  );

  const pendencias = useMemo(() => {
    const contagem = new Map<string, number>();
    for (const d of montadas) for (const p of d.pendencias) contagem.set(p, (contagem.get(p) ?? 0) + 1);
    return [...contagem.entries()];
  }, [montadas]);

  function atualizarAjuste(id: string, mudanca: Partial<AjustesDeclaracao>) {
    setAjustes((atual) => ({ ...atual, [id]: { ...atual[id], ...mudanca } }));
  }

  async function buscarCnpj(evento: FormEvent) {
    evento.preventDefault();
    if (!cnpjBusca.trim()) return;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setStatusBusca("carregando");
    setMensagemBusca(undefined);

    const resultado = await buscarEmpresa(cnpjBusca, { signal: controller.signal });
    if (resultado.status === "cancelado") return;
    if (resultado.status !== "sucesso") {
      setStatusBusca("erro");
      setMensagemBusca(
        resultado.status === "invalido"
          ? resultado.mensagem
          : resultado.status === "nao_encontrado"
            ? "CNPJ não encontrado na Receita. Preencha os dados à mão."
            : "Não foi possível consultar a Receita agora. Preencha os dados à mão ou tente de novo.",
      );
      return;
    }
    const encontrada = resultado.empresa;
    const nova = empresaDaReceita(empresa, encontrada);
    setEmpresa(nova);
    setCnpjBusca(nova.cnpj);
    setSocios(encontrada.socios.filter((s) => s.tipo !== "pj"));
    if (!local.trim() && nova.cidade) setLocal([nova.cidade, nova.uf].filter(Boolean).join("/"));
    const regime = regimeDaReceita(encontrada);
    if (regime !== null && ajustes["regime-tributario"]?.opcao === undefined) {
      atualizarAjuste("regime-tributario", { opcao: regime });
    }
    setStatusBusca("ok");
  }

  function alternar(id: string) {
    setSelecionadas((atual) => (atual.includes(id) ? atual.filter((x) => x !== id) : [...atual, id]));
  }

  async function escolherLogo(evento: ChangeEvent<HTMLInputElement>) {
    const arquivo = evento.target.files?.[0];
    evento.target.value = "";
    if (!arquivo) return;
    setErroLogo(undefined);
    try {
      setLogo(await prepararLogo(arquivo));
      setTimbrado(true);
    } catch {
      setErroLogo("Não foi possível ler essa imagem. Use um arquivo PNG ou JPG.");
    }
  }

  function nomeBase() {
    const referencia = referenciaDaLicitacao(licitacao);
    return nomeDeArquivo(
      ["Declarações", empresa.razaoSocial.trim(), referencia.replace(/\//g, "-")].filter(Boolean).join(" - "),
    );
  }

  async function baixarWord(ids?: string[]) {
    const alvo = ids ? montadas.filter((d) => ids.includes(d.id)) : montadas;
    if (alvo.length === 0) return;
    setGerando(ids ? ids[0] : "word");
    try {
      const blob = await gerarWord(alvo, emissao, rodape);
      const nome = alvo.length === 1 && ids ? nomeDeArquivo(alvo[0].titulo) : nomeBase();
      baixarArquivo(blob, `${nome}.docx`);
    } finally {
      setGerando(null);
    }
  }

  function imprimir(ids?: string[]) {
    const alvo = ids ? montadas.filter((d) => ids.includes(d.id)) : montadas;
    if (alvo.length === 0) return;
    abrirParaImprimir(montarHtmlDeImpressao(alvo, emissao, rodape, nomeBase()));
  }

  const totalSelecionadas = montadas.length;

  return (
    <div className="flex flex-col gap-6 px-4 py-6 sm:px-6 lg:py-8 lg:pl-8 lg:pr-16">
      {!avisoVisto && (
        <div className="flex flex-col gap-3 rounded-[14px] border-2 border-linha bg-brand-cyan p-4 text-ink-950 shadow-card sm:flex-row sm:items-center sm:p-5">
          <div className="flex flex-1 items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
            <p className="text-sm">
              <strong>Os dados ficam no seu navegador.</strong> As declarações são montadas no seu aparelho e nada do que
              você digita é enviado ao QBuscado. A busca do CNPJ consulta só o cadastro público da Receita.
            </p>
          </div>
          {/* Branco nos dois temas, como o botão do card de sugestões: o fundo ciano não muda no escuro. */}
          <button
            type="button"
            onClick={() => setAvisoVisto(true)}
            aria-label="Ciente, ocultar o aviso de privacidade"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 self-end rounded-xl border-2 border-linha bg-white px-3 text-sm font-semibold text-ink-950 shadow-nb transition duration-100 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-nb-press active:translate-x-[3px] active:translate-y-[3px] active:shadow-none sm:self-auto"
          >
            <Check className="h-4 w-4" aria-hidden />
            Ciente
          </button>
        </div>
      )}

      {/* Formulário | prévia no computador; uma coluna abaixo de xl. O download fica na gaveta lateral. */}
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        {/* ------------------------------------------------ formulário */}
        <div className="flex min-w-0 flex-col gap-6">
          <Etapa numero={1} titulo="Empresa" descricao="Busque pelo CNPJ para preencher com o cadastro da Receita. Confira e complete.">
            <form onSubmit={buscarCnpj} className="flex flex-col gap-3 sm:flex-row sm:items-end">
              <div className="flex-1">
                <Input
                  label="CNPJ"
                  inputMode="numeric"
                  placeholder="00.000.000/0000-00"
                  leftIcon={<Building2 className="h-4 w-4" aria-hidden />}
                  value={cnpjBusca}
                  maxLength={18}
                  onChange={(e) => {
                    setCnpjBusca(mascararCnpj(e.target.value));
                    setEmpresa((atual) => ({ ...atual, cnpj: mascararCnpj(e.target.value) }));
                  }}
                />
              </div>
              <Button
                type="submit"
                variant="secondary"
                loading={statusBusca === "carregando"}
                leftIcon={<Search className="h-4 w-4" aria-hidden />}
              >
                Buscar dados
              </Button>
            </form>
            <div aria-live="polite">
              {statusBusca === "erro" && <p className="mt-2 text-sm text-danger-600 dark:text-danger-400">{mensagemBusca}</p>}
              {statusBusca === "ok" && (
                <p className="mt-2 flex items-center gap-1.5 text-sm text-success-700 dark:text-success-300">
                  <Check className="h-4 w-4" aria-hidden /> Dados da Receita preenchidos. Confira antes de gerar.
                </p>
              )}
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Input label="Razão social" value={empresa.razaoSocial} onChange={(e) => setEmpresa({ ...empresa, razaoSocial: e.target.value })} />
              </div>
              <Select
                label="Porte"
                value={empresa.porte}
                onChange={(e) => setEmpresa({ ...empresa, porte: e.target.value as Porte })}
                hint="Define se a declaração de ME/EPP se aplica."
              >
                <option value="">Não informado</option>
                <option value="MEI">Microempreendedor individual (MEI)</option>
                <option value="ME">Microempresa (ME)</option>
                <option value="EPP">Empresa de pequeno porte (EPP)</option>
                <option value="DEMAIS">Demais (não é MEI, ME nem EPP)</option>
              </Select>
              <Input label="Telefone" value={empresa.telefone} onChange={(e) => setEmpresa({ ...empresa, telefone: e.target.value })} />
              <div className="sm:col-span-2">
                <Input
                  label="Endereço"
                  placeholder="Rua, número, bairro, CEP"
                  value={empresa.endereco}
                  onChange={(e) => setEmpresa({ ...empresa, endereco: e.target.value })}
                />
              </div>
              <Input label="Cidade" value={empresa.cidade} onChange={(e) => setEmpresa({ ...empresa, cidade: e.target.value })} />
              <div className="grid grid-cols-[5rem_minmax(0,1fr)] gap-4">
                <Input label="UF" maxLength={2} value={empresa.uf} onChange={(e) => setEmpresa({ ...empresa, uf: e.target.value.toUpperCase() })} />
                <Input label="E-mail" type="email" value={empresa.email} onChange={(e) => setEmpresa({ ...empresa, email: e.target.value })} />
              </div>
            </div>
          </Etapa>

          <Etapa numero={2} titulo="Quem assina" descricao="O representante legal assina as declarações. O credenciado ou procurador é quem age em nome da empresa na sessão.">
            {socios.length > 0 && (
              <div className="mb-5">
                <p className={CLASSE_ROTULO}>Sócios no cadastro da Receita</p>
                <p className={CLASSE_DICA}>Toque num nome para usar como representante legal. O CPF não é público: digite-o abaixo.</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {socios.slice(0, 8).map((socio) => (
                    <button
                      key={`${socio.nome}-${socio.qualificacao}`}
                      type="button"
                      onClick={() =>
                        setEmpresa({
                          ...empresa,
                          representante: { ...empresa.representante, nome: socio.nome, cargo: socio.qualificacao },
                        })
                      }
                      className="rounded-lg border-2 border-linha bg-white px-3 py-1.5 text-left text-sm text-ink-900 shadow-nb transition duration-100 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-nb-press dark:bg-ink-900 dark:text-ink-50"
                    >
                      <span className="font-semibold">{socio.nome}</span>
                      <span className="block text-xs text-ink-500 dark:text-ink-400">{socio.qualificacao}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-ink-600 dark:text-ink-300">Representante legal</h3>
            <CamposPessoa
              pessoa={empresa.representante}
              rotuloCargo="Cargo ou qualificação"
              onChange={(representante) => setEmpresa({ ...empresa, representante })}
            />

            <div className="mt-6 border-t-2 border-dashed border-ink-200 pt-5 dark:border-ink-700">
              {mostrarCredenciado ? (
                <>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold uppercase tracking-wide text-ink-600 dark:text-ink-300">Credenciado ou procurador</h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      leftIcon={<Trash2 className="h-4 w-4" aria-hidden />}
                      onClick={() => {
                        setMostrarCredenciado(false);
                        setAssinante("representante");
                        setEmpresa({ ...empresa, credenciado: EMPRESA_VAZIA.credenciado });
                      }}
                    >
                      Remover
                    </Button>
                  </div>
                  <CamposPessoa
                    pessoa={empresa.credenciado}
                    comRg
                    rotuloCargo="Cargo ou função (opcional)"
                    onChange={(credenciado) => setEmpresa({ ...empresa, credenciado })}
                  />
                  <div className="mt-4 sm:max-w-xs">
                    <Select
                      label="Quem assina as declarações"
                      value={assinante}
                      onChange={(e) => setAssinante(e.target.value as Assinante)}
                      hint="A carta de credenciamento e a procuração são sempre do representante legal."
                    >
                      <option value="representante">Representante legal</option>
                      <option value="credenciado">Credenciado</option>
                    </Select>
                  </div>
                </>
              ) : (
                <Button variant="secondary" size="sm" leftIcon={<UserPlus className="h-4 w-4" aria-hidden />} onClick={() => setMostrarCredenciado(true)}>
                  Adicionar credenciado ou procurador
                </Button>
              )}
            </div>
          </Etapa>

          <Etapa
            numero={3}
            titulo="Licitação (opcional)"
            descricao="Preenchida, as declarações citam o órgão e o edital. Em branco, o texto fica genérico."
          >
            {veioDaBusca && (
              <p className="mb-4 flex items-start gap-2 rounded-xl border-2 border-linha bg-primary-50 p-3 text-sm text-ink-800 dark:bg-ink-800 dark:text-ink-100">
                <Landmark className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                Dados trazidos da licitação no PNCP. Confira o número do processo no edital.
              </p>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Input
                  label="Órgão ou entidade"
                  placeholder="Ex.: Prefeitura Municipal de Manaus"
                  value={licitacao.orgao}
                  onChange={(e) => setLicitacao({ ...licitacao, orgao: e.target.value })}
                />
              </div>
              <Input
                label="Modalidade"
                placeholder="Ex.: Pregão Eletrônico"
                value={licitacao.modalidade}
                onChange={(e) => setLicitacao({ ...licitacao, modalidade: e.target.value })}
              />
              <Input
                label="Número"
                placeholder="Ex.: 12/2026"
                value={licitacao.numero}
                onChange={(e) => setLicitacao({ ...licitacao, numero: e.target.value })}
              />
              <div className="sm:col-span-2">
                <Input
                  label="Processo administrativo"
                  value={licitacao.processo}
                  onChange={(e) => setLicitacao({ ...licitacao, processo: e.target.value })}
                />
              </div>
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label htmlFor="objeto-licitacao" className={CLASSE_ROTULO}>
                  Objeto
                </label>
                <textarea
                  id="objeto-licitacao"
                  rows={3}
                  maxLength={LIMITE_OBJETO}
                  value={licitacao.objeto}
                  onChange={(e) => setLicitacao({ ...licitacao, objeto: e.target.value })}
                  className={CLASSE_TEXTAREA}
                />
                <p className={CLASSE_DICA}>Sai no topo de cada declaração, abaixo do órgão.</p>
              </div>
            </div>
            {Object.values(licitacao).some(Boolean) && (
              <Button
                className="mt-4"
                variant="ghost"
                size="sm"
                leftIcon={<RotateCcw className="h-4 w-4" aria-hidden />}
                onClick={() => {
                  setLicitacao(LICITACAO_VAZIA);
                  setVeioDaBusca(false);
                }}
              >
                Limpar licitação
              </Button>
            )}
          </Etapa>

          <Etapa
            numero={4}
            titulo="Declarações"
            descricao="Marque as que o edital pede. Elas costumam estar na seção “Habilitação” ou nos anexos."
          >
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" onClick={() => setSelecionadas(IDS_MAIS_PEDIDAS)}>
                Mais pedidas
              </Button>
              <Button variant="secondary" size="sm" onClick={() => setSelecionadas(MODELOS.map((m) => m.id))}>
                Todas
              </Button>
              <Button variant="secondary" size="sm" onClick={() => setSelecionadas([])}>
                Limpar
              </Button>
            </div>

            <div className="mt-4">
              <Input
                enterKeyHint="search"
                label="Buscar declaração"
                hideLabel
                placeholder="Buscar pelo nome, assunto ou artigo (ex.: menor, vistoria, art. 63)"
                leftIcon={<Search className="h-4 w-4" aria-hidden />}
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                onClear={() => setBusca("")}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setBusca("");
                }}
                autoComplete="off"
              />
              <p className="mt-1.5 text-xs text-ink-500 dark:text-ink-400" aria-live="polite">
                {busca.trim()
                  ? encontrados.size === 0
                    ? "Nenhuma declaração encontrada."
                    : `${encontrados.size} de ${MODELOS.length} declarações. As marcadas continuam marcadas mesmo fora da busca.`
                  : `${MODELOS.length} declarações, em ${CATEGORIAS.length} grupos.`}
              </p>
            </div>

            {busca.trim() && encontrados.size === 0 && (
              <div className="mt-4 rounded-xl border-2 border-dashed border-ink-300 p-4 text-sm text-ink-600 dark:border-ink-600 dark:text-ink-300">
                <p>
                  Nada com “{busca.trim()}”. Tente outra palavra, como “habilitação”, “ME”, “credenciamento” ou o número
                  do artigo.
                </p>
                <Button className="mt-3" variant="secondary" size="sm" onClick={() => setBusca("")}>
                  Ver todas
                </Button>
              </div>
            )}

            <div className="mt-5 flex flex-col gap-6">
              {CATEGORIAS.filter((categoria) =>
                MODELOS.some((m) => m.categoria === categoria.id && encontrados.has(m.id)),
              ).map((categoria) => (
                <fieldset key={categoria.id}>
                  <legend className="mb-2 text-xs font-bold uppercase tracking-wide text-ink-500 dark:text-ink-400">
                    {categoria.titulo}
                  </legend>
                  <div className="flex flex-col gap-2">
                    {MODELOS.filter((m) => m.categoria === categoria.id && encontrados.has(m.id)).map((modelo) => {
                      const motivo = modelo.indisponivel?.(empresa) ?? null;
                      const marcado = selecionadas.includes(modelo.id) && !motivo;
                      return (
                        <label
                          key={modelo.id}
                          className={cn(
                            "flex cursor-pointer items-start gap-3 rounded-xl border-2 p-3 transition-colors",
                            marcado
                              ? "border-linha bg-primary-50 dark:bg-ink-800"
                              : "border-ink-200 hover:border-ink-400 dark:border-ink-700 dark:hover:border-ink-500",
                            motivo && "cursor-not-allowed opacity-60",
                          )}
                        >
                          <input
                            type="checkbox"
                            className="mt-0.5 h-5 w-5 shrink-0"
                            checked={marcado}
                            disabled={Boolean(motivo)}
                            onChange={() => alternar(modelo.id)}
                          />
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold text-ink-900 dark:text-ink-50">{modelo.titulo}</span>
                            <span className="block text-xs font-medium text-primary-700 dark:text-primary-300">{modelo.fundamento}</span>
                            <span className="mt-0.5 block text-xs text-ink-600 dark:text-ink-300">{motivo ?? modelo.resumo}</span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              ))}
            </div>
          </Etapa>

          <Etapa numero={5} titulo="Local, data e papel timbrado">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Local da assinatura" placeholder="Ex.: Manaus/AM" value={local} onChange={(e) => setLocal(e.target.value)} />
              <Input label="Data" type="date" value={data} onChange={(e) => setData(e.target.value || hojeIso())} />
            </div>

            <label className="mt-5 flex cursor-pointer items-start gap-3">
              <input type="checkbox" className="mt-0.5 h-5 w-5 shrink-0" checked={timbrado} onChange={(e) => setTimbrado(e.target.checked)} />
              <span>
                <span className="block text-sm font-semibold text-ink-900 dark:text-ink-50">Usar papel timbrado</span>
                <span className={CLASSE_DICA}>Logotipo no topo e dados da empresa no rodapé de cada página.</span>
              </span>
            </label>

            {timbrado && (
              <div className="mt-4 flex flex-wrap items-center gap-3">
                {logo && (
                  // eslint-disable-next-line @next/next/no-img-element -- imagem local em data URL
                  <img src={logo.dataUrl} alt="Logotipo escolhido" className="h-12 w-auto max-w-48 rounded border border-ink-200 bg-white object-contain p-1" />
                )}
                <label className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-xl border-2 border-linha bg-white px-3 text-sm font-semibold text-ink-900 shadow-nb transition duration-100 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-nb-press focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-accent-600 dark:bg-ink-900 dark:text-ink-50">
                  <ImagePlus className="h-4 w-4" aria-hidden />
                  {logo ? "Trocar logotipo" : "Escolher logotipo"}
                  <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={escolherLogo} />
                </label>
                {logo && (
                  <Button variant="ghost" size="sm" onClick={() => setLogo(null)}>
                    Remover
                  </Button>
                )}
                {erroLogo && <p className="w-full text-sm text-danger-600 dark:text-danger-400">{erroLogo}</p>}
              </div>
            )}

            <label className="mt-5 flex cursor-pointer items-start gap-3 border-t-2 border-dashed border-ink-200 pt-5 dark:border-ink-700">
              <input
                type="checkbox"
                className="mt-0.5 h-5 w-5 shrink-0"
                checked={lembrar}
                onChange={(e) => {
                  setLembrar(e.target.checked);
                  if (!e.target.checked) apagarDadosSalvos();
                }}
              />
              <span>
                <span className="block text-sm font-semibold text-ink-900 dark:text-ink-50">Lembrar os dados da empresa neste aparelho</span>
                <span className={CLASSE_DICA}>
                  Ficam guardados só neste navegador, para a próxima vez. Não use em computador compartilhado. Desmarque para
                  apagar.
                </span>
              </span>
            </label>
          </Etapa>
        </div>

        {/* ------------------------------------------------ prévia */}
          {montadas.length > 0 && (
            <div className="flex min-w-0 flex-col gap-5">
              {montadas.map((d, i) => {
                const modelo = MODELOS_POR_ID[d.id];
                const ajuste = ajustesDe(modelo, ajustes, empresa);
                const editandoEsta = editando === d.id;
                return (
                  <article key={d.id} aria-label={d.titulo} className={CLASSE_CARTAO}>
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs font-bold uppercase tracking-wide text-ink-500 dark:text-ink-400">
                          {i + 1} de {montadas.length}
                        </p>
                        <h3 className="text-sm font-bold text-ink-900 dark:text-ink-50">{d.titulo}</h3>
                      </div>
                      <div className="flex gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          loading={gerando === d.id}
                          leftIcon={<FileDown className="h-4 w-4" aria-hidden />}
                          onClick={() => baixarWord([d.id])}
                          aria-label={`Baixar só esta declaração em Word: ${d.titulo}`}
                        >
                          Word
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          leftIcon={<Pencil className="h-4 w-4" aria-hidden />}
                          onClick={() => setEditando(editandoEsta ? null : d.id)}
                          aria-expanded={editandoEsta}
                        >
                          {editandoEsta ? "Fechar" : "Editar"}
                        </Button>
                        {/* Só desmarca: os ajustes ficam guardados e voltam se a declaração for marcada de novo. */}
                        <Button
                          variant="ghost"
                          size="sm"
                          leftIcon={<X className="h-4 w-4" aria-hidden />}
                          onClick={() => {
                            if (editandoEsta) setEditando(null);
                            alternar(d.id);
                          }}
                          aria-label={`Remover da seleção: ${d.titulo}`}
                        >
                          Remover
                        </Button>
                      </div>
                    </div>

                    {modelo.opcoes && (
                      <fieldset className="mt-3">
                        <legend className={CLASSE_ROTULO}>Marcar com X</legend>
                        <div className="mt-1.5 flex flex-col gap-1.5">
                          {modelo.opcoes.map((opcao, n) => (
                            <label key={n} className="flex cursor-pointer items-start gap-2 text-sm text-ink-800 dark:text-ink-100">
                              <input
                                type="radio"
                                name={`opcao-${d.id}`}
                                className="mt-0.5 h-4 w-4 shrink-0"
                                checked={ajuste.opcao === n}
                                onChange={() => atualizarAjuste(d.id, { opcao: n })}
                              />
                              <span className="line-clamp-2">{opcao.replace(/\{\{[^}]+\}\}/g, "…")}</span>
                            </label>
                          ))}
                          <label className="flex cursor-pointer items-start gap-2 text-sm text-ink-800 dark:text-ink-100">
                            <input
                              type="radio"
                              name={`opcao-${d.id}`}
                              className="mt-0.5 h-4 w-4 shrink-0"
                              checked={ajuste.opcao === null || ajuste.opcao === undefined}
                              onChange={() => atualizarAjuste(d.id, { opcao: null })}
                            />
                            Deixar em branco para marcar à mão
                          </label>
                        </div>
                      </fieldset>
                    )}

                    {modelo.campos && (
                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        {modelo.campos.map((campo) =>
                          campo.tipo === "caixa" ? (
                            <label key={campo.id} className="flex items-start gap-2 text-sm text-ink-800 dark:text-ink-100 sm:col-span-2">
                              <input
                                type="checkbox"
                                className="mt-0.5 h-4 w-4 shrink-0"
                                checked={ajuste.campos?.[campo.id] === "sim"}
                                onChange={(e) =>
                                  atualizarAjuste(d.id, {
                                    campos: { ...ajuste.campos, [campo.id]: e.target.checked ? "sim" : "" },
                                  })
                                }
                              />
                              {campo.rotulo}
                            </label>
                          ) : (
                            <Input
                              key={campo.id}
                              label={campo.rotulo}
                              placeholder={campo.placeholder}
                              value={ajuste.campos?.[campo.id] ?? ""}
                              onChange={(e) =>
                                atualizarAjuste(d.id, { campos: { ...ajuste.campos, [campo.id]: e.target.value } })
                              }
                            />
                          ),
                        )}
                      </div>
                    )}

                    {editandoEsta && (
                      <div className="mt-3 flex flex-col gap-1.5">
                        <label htmlFor={`texto-${d.id}`} className={CLASSE_ROTULO}>
                          Texto da declaração
                        </label>
                        <textarea
                          id={`texto-${d.id}`}
                          rows={10}
                          value={d.corpoTexto}
                          onChange={(e) => atualizarAjuste(d.id, { textoEditado: e.target.value })}
                          className={CLASSE_TEXTAREA}
                        />
                        <p className={CLASSE_DICA}>
                          Cada linha vira um parágrafo. **texto entre asteriscos** sai em negrito. Depois de editar, mudanças
                          no formulário não alteram mais este texto.
                        </p>
                        {ajuste.textoEditado !== undefined && (
                          <Button
                            className="self-start"
                            variant="ghost"
                            size="sm"
                            leftIcon={<RotateCcw className="h-4 w-4" aria-hidden />}
                            onClick={() => atualizarAjuste(d.id, { textoEditado: undefined })}
                          >
                            Voltar ao texto original
                          </Button>
                        )}
                      </div>
                    )}

                    <div className="mt-4 rounded-xl bg-ink-100 p-2 dark:bg-ink-950 sm:p-4">
                      <FolhaDeclaracao declaracao={d} logo={emissao.logo} rodape={rodape} />
                    </div>
                  </article>
                );
              })}
            </div>
          )}
      </div>

      <GavetaDownload
        aberta={gavetaAberta}
        onAlternar={setGavetaAberta}
        total={totalSelecionadas}
        pendencias={pendencias}
        gerandoWord={gerando === "word"}
        onWord={() => baixarWord()}
        onPdf={() => imprimir()}
      />

      {/* No celular não há lingueta: a barra acima da navegação abre a gaveta e já baixa. */}
      <div className="fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-30 border-t-[3px] border-linha bg-white px-4 py-2.5 dark:bg-ink-900 lg:hidden">
        <div className="mx-auto flex max-w-3xl items-center gap-2">
          <button
            type="button"
            onClick={() => setGavetaAberta(!gavetaAberta)}
            aria-expanded={gavetaAberta}
            aria-controls="gaveta-download"
            className="mr-auto flex min-w-0 items-center gap-2 rounded-lg py-1 pr-2 text-left text-sm font-semibold text-ink-900 dark:text-ink-50"
          >
            <span className="truncate">
              {totalSelecionadas} {totalSelecionadas === 1 ? "declaração" : "declarações"}
            </span>
            {pendencias.length > 0 ? (
              <span className="flex shrink-0 items-center gap-1 rounded-md border-2 border-linha bg-warning-100 px-1.5 text-xs font-bold text-ink-950">
                <AlertTriangle className="h-3 w-3" aria-hidden />
                {pendencias.length}
                <span className="sr-only">{pendencias.length === 1 ? "campo em branco" : "campos em branco"}</span>
              </span>
            ) : (
              totalSelecionadas > 0 && (
                <span className="flex shrink-0 items-center rounded-md border-2 border-linha bg-success-100 px-1 text-ink-950">
                  <Check className="h-3 w-3" aria-hidden />
                  <span className="sr-only">nenhum campo em branco</span>
                </span>
              )
            )}
          </button>
          <Button
            size="sm"
            disabled={totalSelecionadas === 0}
            loading={gerando === "word"}
            leftIcon={<FileDown className="h-4 w-4" aria-hidden />}
            onClick={() => baixarWord()}
          >
            Word
          </Button>
          <Button
            size="sm"
            variant="secondary"
            disabled={totalSelecionadas === 0}
            leftIcon={<Printer className="h-4 w-4" aria-hidden />}
            onClick={() => imprimir()}
          >
            PDF
          </Button>
        </div>
      </div>
    </div>
  );
}
