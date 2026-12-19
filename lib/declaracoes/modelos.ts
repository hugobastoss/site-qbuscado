import type { DadosEmpresa } from "@/lib/declaracoes/tipos";

/**
 * Modelos de declaração do gerador (/declaracoes).
 *
 * Como o texto é escrito:
 * - O corpo começa logo depois da abertura "A empresa X, inscrita no CNPJ...,
 *   por intermédio de..., DECLARA, [para fins de participação no ...,]", que é
 *   montada em lib/declaracoes/montar.ts. Por isso o corpo começa sempre com
 *   "sob as penas da lei, que" ou "que" (minúsculo).
 * - Cada linha vira um parágrafo. Linhas que começam com "a) ", "( ) " ou
 *   "(X) " saem como itens de lista.
 * - {{CAMPO}} é trocado pelo dado do formulário; **texto** sai em negrito.
 * - {{OPCOES}} vira uma linha "( )" por opção, com X na escolhida.
 * - {{CAMPO_x}} é um campo próprio do modelo, listado em `campos`.
 * - {{DO_ORGAO}}, {{DO_EDITAL}} e {{PARA_REPRESENTAR}} saem com o artigo certo
 *   ("do Município", "da Prefeitura"); ver lib/declaracoes/montar.ts.
 *
 * As citações de lei foram conferidas no texto da Lei nº 14.133/2021 publicado
 * no Planalto. Ao mudar um fundamento, confira de novo lá.
 */

export type Categoria = "habilitacao" | "trabalhista" | "proposta" | "porte" | "representacao";

export const CATEGORIAS: { id: Categoria; titulo: string }[] = [
  { id: "habilitacao", titulo: "Habilitação e impedimentos" },
  { id: "trabalhista", titulo: "Trabalho e reserva de cargos" },
  { id: "proposta", titulo: "Proposta e condições do edital" },
  { id: "porte", titulo: "Porte e regime tributário" },
  { id: "representacao", titulo: "Representação" },
];

export interface CampoModelo {
  id: string;
  rotulo: string;
  placeholder?: string;
  /** "caixa" vira uma caixa de marcar (valor "sim" ou vazio) e não entra no texto. */
  tipo?: "texto" | "caixa";
  /**
   * Campo opcional: em vez de lacuna, o token vira `vazio` quando o campo fica em branco
   * e `preenchido(valor)` quando tem conteúdo. Não gera pendência. `artigos` dá o artigo
   * certo para um nome ("a Prefeitura", "do Município").
   */
  opcional?: { vazio: string; preenchido: (valor: string, artigos: ArtigosDoNome) => string };
}

/** Artigos e contrações conforme o gênero do nome; "o(a)" quando não dá para saber. */
export interface ArtigosDoNome {
  o: (nome: string) => string;
  de: (nome: string) => string;
  em: (nome: string) => string;
  por: (nome: string) => string;
}

export interface Modelo {
  id: string;
  titulo: string;
  categoria: Categoria;
  /** Base legal, mostrada na lista e na prévia. */
  fundamento: string;
  /** Para que serve, em uma frase. */
  resumo: string;
  /** Outras palavras que alguém pode digitar na busca (sinônimos, siglas). */
  termos?: string[];
  /** Entra no atalho "Mais pedidas". */
  maisPedida?: boolean;
  /** "padrao" = começa com a qualificação da empresa + DECLARA; "nenhuma" = o corpo é o texto inteiro. */
  abertura: "padrao" | "nenhuma";
  corpo: string;
  opcoes?: string[];
  /** Opção marcada de início, a partir dos dados da empresa. */
  opcaoInicial?: (empresa: DadosEmpresa) => number | null;
  campos?: CampoModelo[];
  /** Motivo para a declaração não se aplicar a esta empresa, ou null. */
  indisponivel?: (empresa: DadosEmpresa) => string | null;
  /** Força quem assina, independente da escolha geral. */
  assinante?: "representante";
  /** Troca os rótulos dos avisos de campo em branco (ex.: "Nome do procurador"). */
  rotulos?: Record<string, string>;
  /** Não leva o cabeçalho com órgão, referência e objeto da licitação (documento que vale para várias). */
  semReferencia?: boolean;
  /** Assinatura do credenciado/procurador abaixo da da empresa, quando a caixa `campo` estiver marcada. */
  segundaAssinatura?: { campo: string; titulo: string; papel: string };
}

export const MODELOS: Modelo[] = [
  /* ------------------------------------------------ habilitação */
  {
    id: "unificada",
    termos: ["unificada","consolidada","conjunta","única","declarações gerais","modelo único"],
    titulo: "Declaração unificada",
    categoria: "habilitacao",
    fundamento: "Lei 14.133/2021, arts. 14, 63 e 68; LC 123/2006; Constituição Federal, arts. 1º, 5º e 7º",
    resumo:
      "Reúne numa só peça as declarações mais pedidas: habilitação, sanções, vínculo, menor, trabalho degradante, reserva de cargos, custos trabalhistas, proposta independente, edital e porte. Use quando o edital pedir declaração unificada.",
    abertura: "padrao",
    corpo:
      "sob as penas da lei, que:\n" +
      "a) cumpre plenamente os requisitos de habilitação exigidos no edital e em seus anexos, respondendo pela veracidade das informações prestadas, na forma do art. 63, inciso I, da Lei nº 14.133/2021;\n" +
      "b) até a presente data inexistem fatos impeditivos, inclusive supervenientes, à sua habilitação, ciente da obrigatoriedade de comunicar ocorrências posteriores à Administração;\n" +
      "c) não cumpre sanção de impedimento de licitar e contratar nem foi declarada inidônea para licitar ou contratar com a Administração Pública, nos termos do art. 14, inciso III, da Lei nº 14.133/2021;\n" +
      "d) não mantém vínculo de natureza técnica, comercial, econômica, financeira, trabalhista ou civil com dirigente do órgão ou entidade contratante ou com agente público que atue na licitação ou na fiscalização ou gestão do contrato, nem possui, em seu quadro societário ou de administração, cônjuge, companheiro ou parente até o terceiro grau dessas pessoas, nos termos do art. 14, inciso IV, da Lei nº 14.133/2021;\n" +
      "e) não emprega menor de 18 (dezoito) anos em trabalho noturno, perigoso ou insalubre, nem menor de 16 (dezesseis) anos em qualquer trabalho, salvo na condição de aprendiz, a partir de 14 (quatorze) anos, nos termos do art. 7º, inciso XXXIII, da Constituição Federal e do art. 68, inciso VI, da Lei nº 14.133/2021;\n" +
      "f) não possui, em sua cadeia produtiva, empregados executando trabalho degradante ou forçado, observando o disposto nos incisos III e IV do art. 1º e no inciso III do art. 5º da Constituição Federal;\n" +
      "g) cumpre as exigências de reserva de cargos para pessoa com deficiência e para reabilitado da Previdência Social previstas em lei e em outras normas específicas, nos termos do art. 63, inciso IV, da Lei nº 14.133/2021;\n" +
      "h) sua proposta econômica compreende a integralidade dos custos para atendimento dos direitos trabalhistas assegurados na Constituição Federal, nas leis trabalhistas, nas normas infralegais, nas convenções coletivas de trabalho e nos termos de ajustamento de conduta vigentes na data de entrega da proposta, nos termos do art. 63, § 1º, da Lei nº 14.133/2021;\n" +
      "i) sua proposta foi elaborada de maneira independente, e seu conteúdo não foi, no todo ou em parte, informado a, discutido com ou recebido de qualquer outro participante potencial ou de fato da licitação;\n" +
      "j) tomou conhecimento de todas as informações e condições para o cumprimento das obrigações objeto da licitação e concorda integralmente com as condições estabelecidas no edital e em seus anexos;\n" +
      "k) quanto ao porte, nos termos da Lei Complementar nº 123/2006:\n" +
      "{{OPCOES}}\n" +
      "e, se enquadrada como microempreendedor individual, microempresa ou empresa de pequeno porte, que não incorre em nenhuma das vedações do § 4º do art. 3º da Lei Complementar nº 123/2006 e que, no ano-calendário de realização desta licitação, ainda não celebrou contratos com a Administração Pública cujos valores somados extrapolem a receita bruta máxima admitida para enquadramento como empresa de pequeno porte, nos termos do art. 4º, § 2º, da Lei nº 14.133/2021.",
    opcoes: [
      "é microempreendedor individual (MEI);",
      "é microempresa (ME);",
      "é empresa de pequeno porte (EPP);",
      "não se enquadra como microempresa ou empresa de pequeno porte;",
    ],
    opcaoInicial: (empresa) => ({ MEI: 0, ME: 1, EPP: 2, DEMAIS: 3 } as Record<string, number>)[empresa.porte] ?? null,
  },
  {
    id: "requisitos-habilitacao",
    titulo: "Declaração de cumprimento dos requisitos de habilitação",
    categoria: "habilitacao",
    fundamento: "Lei 14.133/2021, art. 63, I",
    resumo: "Afirma que a empresa atende a todas as exigências de habilitação do edital.",
    maisPedida: true,
    abertura: "padrao",
    corpo:
      "sob as penas da lei, que cumpre plenamente os requisitos de habilitação exigidos no edital e em seus anexos, respondendo pela veracidade das informações prestadas, na forma do art. 63, inciso I, da Lei nº 14.133/2021.",
  },
  {
    id: "fatos-impeditivos",
    titulo: "Declaração de inexistência de fatos impeditivos",
    categoria: "habilitacao",
    fundamento: "Modelo usual dos editais",
    resumo: "Afirma que não há fato, nem mesmo posterior, que impeça a habilitação da empresa.",
    maisPedida: true,
    abertura: "padrao",
    corpo:
      "sob as penas da lei, que até a presente data inexistem fatos impeditivos, inclusive supervenientes, à sua habilitação no presente processo licitatório, ciente da obrigatoriedade de comunicar ocorrências posteriores à Administração.",
  },
  {
    id: "sem-sancao",
    termos: ["ceis","cnep","inidoneidade","sanção","suspensa","impedimento"],
    titulo: "Declaração de que não está impedida de licitar nem foi declarada inidônea",
    categoria: "habilitacao",
    fundamento: "Lei 14.133/2021, art. 14, III, e art. 156, III e IV",
    resumo: "Afirma que a empresa não cumpre sanção que a impeça de participar da licitação.",
    abertura: "padrao",
    corpo:
      "sob as penas da lei, que não cumpre sanção de impedimento de licitar e contratar nem foi declarada inidônea para licitar ou contratar com a Administração Pública, não se enquadrando no impedimento do art. 14, inciso III, da Lei nº 14.133/2021.",
  },
  {
    id: "ausencia-vinculo",
    titulo: "Declaração de ausência de vínculo com agentes do órgão",
    categoria: "habilitacao",
    fundamento: "Lei 14.133/2021, art. 14, IV",
    resumo: "Afirma que a empresa não tem vínculo nem parentesco com quem dirige o órgão ou atua na licitação.",
    abertura: "padrao",
    corpo:
      "sob as penas da lei, que não mantém vínculo de natureza técnica, comercial, econômica, financeira, trabalhista ou civil com dirigente do órgão ou entidade contratante, nem com agente público que desempenhe função na licitação ou atue na fiscalização ou na gestão do contrato, e que não possui, em seu quadro societário ou de administração, cônjuge, companheiro ou parente em linha reta, colateral ou por afinidade, até o terceiro grau, dessas pessoas, nos termos do art. 14, inciso IV, da Lei nº 14.133/2021.",
  },
  {
    id: "nepotismo",
    termos: ["parentes","parentesco","familiares"],
    titulo: "Declaração de não contratação de parentes (vedação ao nepotismo)",
    categoria: "habilitacao",
    fundamento: "Lei 14.133/2021, art. 48, parágrafo único",
    resumo: "Compromete a empresa a não contratar parentes de agentes do órgão durante o contrato.",
    abertura: "padrao",
    corpo:
      "que não contratará, durante a vigência do contrato, cônjuge, companheiro ou parente em linha reta, colateral ou por afinidade, até o terceiro grau, de dirigente {{DO_ORGAO}} ou de agente público que desempenhe função na licitação ou atue na fiscalização ou na gestão do contrato, nos termos do art. 48, parágrafo único, da Lei nº 14.133/2021.",
  },
  {
    id: "socios-sem-condenacao",
    titulo: "Declaração de que não há condenação por trabalho infantil ou escravo",
    categoria: "habilitacao",
    fundamento: "Lei 14.133/2021, art. 14, VI",
    resumo: "Afirma que a empresa não foi condenada, nos últimos 5 anos, por trabalho infantil ou análogo ao de escravo.",
    abertura: "padrao",
    corpo:
      "sob as penas da lei, que, nos 5 (cinco) anos anteriores à divulgação do edital, não foi condenada judicialmente, com trânsito em julgado, por exploração de trabalho infantil, por submissão de trabalhadores a condições análogas às de escravo ou por contratação de adolescentes nos casos vedados pela legislação trabalhista, não se enquadrando no impedimento do art. 14, inciso VI, da Lei nº 14.133/2021.",
  },
  {
    id: "documentos-verdadeiros",
    termos: ["autenticidade","veracidade","falsidade"],
    titulo: "Declaração de veracidade dos documentos e informações",
    categoria: "habilitacao",
    fundamento: "Lei 14.133/2021, art. 155, VIII; Código Penal, art. 299",
    resumo: "Afirma que os documentos apresentados são verdadeiros, ciente das penas por declaração falsa.",
    abertura: "padrao",
    corpo:
      "sob as penas da lei, que os documentos e as informações apresentados neste processo são fiéis e verdadeiros, ciente de que a apresentação de declaração ou documentação falsa constitui infração prevista no art. 155, inciso VIII, da Lei nº 14.133/2021, sem prejuízo das sanções penais cabíveis, inclusive a do art. 299 do Código Penal.",
  },

  /* ------------------------------------------------ trabalhista */
  {
    id: "menor",
    termos: ["trabalho infantil","menores","adolescente","aprendiz"],
    titulo: "Declaração de não emprego de menor",
    categoria: "trabalhista",
    fundamento: "Lei 14.133/2021, art. 68, VI; Constituição Federal, art. 7º, XXXIII",
    resumo: "Afirma que a empresa cumpre a proibição constitucional de trabalho de menores.",
    maisPedida: true,
    abertura: "padrao",
    corpo:
      "sob as penas da lei, que cumpre o disposto no inciso XXXIII do art. 7º da Constituição Federal, não empregando menor de 18 (dezoito) anos em trabalho noturno, perigoso ou insalubre, nem menor de 16 (dezesseis) anos em qualquer trabalho, salvo na condição de aprendiz, a partir de 14 (quatorze) anos, nos termos do art. 68, inciso VI, da Lei nº 14.133/2021.",
  },
  {
    id: "trabalho-degradante",
    termos: ["trabalho escravo","trabalho forçado","análogo à escravidão"],
    titulo: "Declaração de não utilização de trabalho degradante ou forçado",
    categoria: "trabalhista",
    fundamento: "Constituição Federal, art. 1º, III e IV, e art. 5º, III",
    resumo: "Afirma que não há trabalho degradante ou forçado na cadeia produtiva da empresa.",
    maisPedida: true,
    abertura: "padrao",
    corpo:
      "sob as penas da lei, que não possui, em sua cadeia produtiva, empregados executando trabalho degradante ou forçado, observando o disposto nos incisos III e IV do art. 1º e no inciso III do art. 5º da Constituição Federal.",
  },
  {
    id: "reserva-cargos",
    termos: ["pcd","pessoa com deficiência","deficiente","cota","reabilitado","previdência social","inss"],
    titulo: "Declaração de cumprimento da reserva de cargos para pessoa com deficiência",
    categoria: "trabalhista",
    fundamento: "Lei 14.133/2021, art. 63, IV; Lei 8.213/1991, art. 93",
    resumo: "Informa se a empresa cumpre a cota de pessoa com deficiência ou se não está sujeita a ela.",
    maisPedida: true,
    abertura: "padrao",
    corpo:
      "sob as penas da lei, para fins do art. 63, inciso IV, da Lei nº 14.133/2021, que:\n{{OPCOES}}",
    opcoes: [
      "cumpre as exigências de reserva de cargos para pessoa com deficiência e para reabilitado da Previdência Social previstas no art. 93 da Lei nº 8.213/1991 e em outras normas específicas;",
      "não está sujeita à reserva de cargos do art. 93 da Lei nº 8.213/1991, por possuir menos de 100 (cem) empregados.",
    ],
    opcaoInicial: () => 0,
  },
  {
    id: "reserva-cargos-previdencia",
    termos: ["pcd","pessoa com deficiência","deficiente","cota","reabilitado","inss"],
    titulo: "Declaração de reserva de cargo e Previdência Social",
    categoria: "trabalhista",
    fundamento: "Lei 14.133/2021, art. 63, IV",
    resumo:
      "Versão direta, sem opções, como pedem muitos editais de prefeituras. Se a empresa tem menos de 100 empregados e o edital aceita, prefira a de cumprimento da reserva de cargos, que tem essa opção.",
    abertura: "padrao",
    corpo:
      "que cumpre as exigências de reserva de cargos para pessoa com deficiência e para reabilitado da Previdência Social previstas em lei e em outras normas específicas, nos termos do art. 63, inciso IV, da Lei nº 14.133/2021.",
  },
  {
    id: "reserva-cargos-execucao",
    titulo: "Declaração de manutenção da reserva de cargos durante o contrato",
    categoria: "trabalhista",
    fundamento: "Lei 14.133/2021, art. 116",
    resumo: "Compromete a empresa a manter as cotas legais durante toda a execução do contrato.",
    abertura: "padrao",
    corpo:
      "que, ao longo de toda a execução do contrato, cumprirá a reserva de cargos prevista em lei para pessoa com deficiência, para reabilitado da Previdência Social e para aprendiz, bem como as reservas de cargos previstas em outras normas específicas, nos termos do art. 116 da Lei nº 14.133/2021.",
  },

  /* ------------------------------------------------ proposta */
  {
    id: "custos-trabalhistas",
    termos: ["proposta econômica","encargos","direitos trabalhistas"],
    titulo: "Declaração de que a proposta compreende os custos trabalhistas",
    categoria: "proposta",
    fundamento: "Lei 14.133/2021, art. 63, § 1º",
    resumo: "Afirma que o preço proposto cobre todos os direitos trabalhistas. A falta dela desclassifica a proposta.",
    maisPedida: true,
    abertura: "padrao",
    corpo:
      "sob as penas da lei, que sua proposta econômica compreende a integralidade dos custos para atendimento dos direitos trabalhistas assegurados na Constituição Federal, nas leis trabalhistas, nas normas infralegais, nas convenções coletivas de trabalho e nos termos de ajustamento de conduta vigentes na data de entrega da proposta, nos termos do art. 63, § 1º, da Lei nº 14.133/2021.",
  },
  {
    id: "elaboracao-independente",
    termos: ["conluio","combinação","cartel"],
    titulo: "Declaração de elaboração independente de proposta",
    categoria: "proposta",
    fundamento: "Modelo usual dos editais",
    resumo: "Afirma que a proposta foi feita sem combinação com outros participantes.",
    maisPedida: true,
    abertura: "padrao",
    corpo:
      "sob as penas da lei, em especial do art. 299 do Código Penal, que:\n" +
      "a) a proposta apresentada foi elaborada de maneira independente, e seu conteúdo não foi, no todo ou em parte, direta ou indiretamente, informado a, discutido com ou recebido de qualquer outro participante potencial ou de fato da licitação, por qualquer meio ou pessoa;\n" +
      "b) a intenção de apresentar a proposta não foi informada a, discutida com ou recebida de qualquer outro participante potencial ou de fato da licitação, por qualquer meio ou pessoa;\n" +
      "c) não tentou, por qualquer meio ou pessoa, influir na decisão de qualquer outro participante quanto a participar ou não da licitação;\n" +
      "d) o conteúdo da proposta não será, no todo ou em parte, direta ou indiretamente, comunicado a ou discutido com qualquer outro participante antes da adjudicação do objeto;\n" +
      "e) o conteúdo da proposta não foi, no todo ou em parte, informado a, discutido com ou recebido de qualquer integrante do órgão licitante antes da abertura oficial das propostas; e\n" +
      "f) está plenamente ciente do teor e da extensão desta declaração e detém plenos poderes e informações para firmá-la.",
  },
  {
    id: "ciencia-edital",
    termos: ["pleno conhecimento","conhecimento do edital","aceitação","concordância","condições do edital"],
    titulo: "Declaração de ciência e concordância com o edital",
    categoria: "proposta",
    fundamento: "Lei 14.133/2021, art. 67, VI",
    resumo: "Afirma que a empresa conhece as condições do edital e as aceita.",
    maisPedida: true,
    abertura: "padrao",
    corpo:
      "que tomou conhecimento de todas as informações e das condições locais para o cumprimento das obrigações objeto da licitação e que concorda integralmente com as condições estabelecidas no edital e em seus anexos.",
  },
  {
    id: "pleno-conhecimento",
    termos: ["conhecimento do edital","aceitação","submissão","submete","condições do edital","anexos"],
    titulo: "Declaração de pleno conhecimento do edital e seus anexos",
    categoria: "proposta",
    fundamento: "Modelo usual dos editais",
    resumo:
      "Junta numa só declaração o conhecimento do edital, o recebimento das informações para a proposta e a aceitação das condições. Comum em editais de prefeituras.",
    abertura: "padrao",
    corpo:
      "que tem pleno conhecimento do edital e de seus anexos, que recebeu todos os documentos e informações necessários à correta elaboração de sua proposta e que aceita e se submete a todas as condições estabelecidas no edital e em seus anexos.",
  },
  {
    id: "vistoria",
    termos: ["visita técnica","visita","condições locais"],
    titulo: "Declaração de vistoria ou de conhecimento das condições locais",
    categoria: "proposta",
    fundamento: "Lei 14.133/2021, art. 63, §§ 2º e 3º",
    resumo:
      "Informa se a empresa fez a vistoria ou se a substitui por esta declaração. A lei prevê que a declaração substitutiva seja assinada pelo responsável técnico.",
    abertura: "padrao",
    corpo: "que:\n{{OPCOES}}",
    opcoes: [
      "realizou vistoria no local de execução do objeto em {{CAMPO_data}}, tomando conhecimento das informações e condições necessárias à elaboração da proposta;",
      "optou por não realizar a vistoria e conhece plenamente as condições e peculiaridades da contratação, nos termos do art. 63, § 3º, da Lei nº 14.133/2021, assumindo a responsabilidade por essa opção, sem direito a pleitear alterações contratuais, acréscimos de preço ou prorrogação de prazos por esse motivo.",
    ],
    campos: [{ id: "data", rotulo: "Data da vistoria (se realizada)", placeholder: "Ex.: 10/12/2026" }],
  },
  {
    id: "recebimento-edital",
    termos: ["conhecimento do edital","documentos","informações necessárias"],
    titulo: "Declaração de recebimento do edital e seus anexos",
    categoria: "proposta",
    fundamento: "Modelo usual dos editais",
    resumo: "Confirma que a empresa recebeu o edital e todas as informações para fazer a proposta.",
    abertura: "padrao",
    corpo:
      "que recebeu {{DO_ORGAO}} cópia do edital e de seus anexos, bem como todas as informações e exigências necessárias à formulação de sua proposta e à apresentação dos documentos de habilitação.",
  },
  {
    id: "disponibilidade-tecnica",
    termos: ["capacidade técnica","qualificação técnica","atestado","aparelhamento","pessoal técnico","estrutura"],
    titulo: "Declaração de disponibilidade de equipe, instalações e equipamentos",
    categoria: "proposta",
    fundamento: "Lei 14.133/2021, art. 67, III",
    resumo: "Afirma que a empresa terá pessoal, instalações e equipamentos para executar o objeto.",
    abertura: "padrao",
    corpo:
      "sob as penas da lei, que dispõe, ou disporá na data da contratação, de equipe técnica, instalações, equipamentos e demais recursos adequados e disponíveis para a plena execução do objeto da licitação, conforme as especificações do edital e de seus anexos.",
  },
  {
    id: "responsavel-tecnico",
    termos: ["capacidade técnica","qualificação técnica","atestado","acervo técnico","cat","crea","cau","engenheiro"],
    titulo: "Declaração de indicação do responsável técnico",
    categoria: "proposta",
    fundamento: "Lei 14.133/2021, art. 67, III",
    resumo: "Indica o profissional que vai responder tecnicamente pela execução do contrato.",
    abertura: "padrao",
    corpo:
      "que o profissional abaixo indicado será o responsável técnico pela execução do objeto e atuará efetivamente nos serviços, comprometendo-se a mantê-lo durante a vigência do contrato e a só substituí-lo por profissional de experiência equivalente ou superior, mediante prévia aprovação da Administração:\n" +
      "- Nome: {{CAMPO_nome}}\n" +
      "- Registro profissional: {{CAMPO_registro}}\n" +
      "- Vínculo com a empresa: {{CAMPO_vinculo}}",
    campos: [
      { id: "nome", rotulo: "Nome do responsável técnico" },
      { id: "registro", rotulo: "Registro profissional", placeholder: "Ex.: CREA-AM nº 12345" },
      { id: "vinculo", rotulo: "Vínculo com a empresa", placeholder: "Ex.: sócio, empregado, contrato de prestação de serviço" },
    ],
  },
  {
    id: "capacidade-tecnica",
    termos: ["qualificação técnica","atestado","aptidão","experiência","construção civil","obras","serviços"],
    titulo: "Declaração de capacidade técnica",
    categoria: "proposta",
    fundamento: "Modelo usual dos editais",
    resumo:
      "A própria empresa afirma ter capacidade técnica para executar o objeto. Não substitui os atestados, o acervo técnico e o registro profissional que o edital exigir (Lei 14.133/2021, art. 67).",
    abertura: "padrao",
    corpo:
      "que possui capacidade técnica {{CAMPO_area}}, dispondo de pessoal, conhecimentos e experiência compatíveis, conforme as exigências legais e regulamentares e as do edital e de seus anexos.",
    campos: [
      {
        id: "area",
        rotulo: "Área ou serviço (opcional)",
        placeholder: "Ex.: construção civil",
        opcional: {
          vazio: "para a execução do objeto da licitação",
          preenchido: (valor) => `na área de ${valor}, para a execução do objeto da licitação`,
        },
      },
    ],
  },
  {
    id: "nao-prorrogacao-ata",
    titulo: "Declaração de não interesse na prorrogação da ata de registro de preços",
    categoria: "proposta",
    fundamento: "Lei 14.133/2021, art. 84",
    resumo: "Informa que a empresa não quer prorrogar a ata. Se o edital tiver modelo próprio, use o dele.",
    abertura: "padrao",
    corpo:
      "que não tem interesse na prorrogação da vigência da Ata de Registro de Preços decorrente {{DO_EDITAL}}, comprometendo-se a cumprir as obrigações assumidas até o fim do prazo originalmente fixado.",
  },

  /* ------------------------------------------------ porte e tributário */
  {
    id: "me-epp",
    termos: ["me","epp","mei","microempresa","pequeno porte","microempreendedor","simples","lc 123","tratamento diferenciado"],
    titulo: "Declaração de enquadramento como MEI, microempresa ou empresa de pequeno porte",
    categoria: "porte",
    fundamento: "Lei Complementar 123/2006, art. 3º; Lei 14.133/2021, art. 4º, § 2º",
    resumo:
      "Garante o tratamento diferenciado da LC 123. Inclui a declaração do limite de contratos no ano, que a Lei 14.133 exige.",
    maisPedida: true,
    abertura: "padrao",
    corpo:
      "sob as penas da lei, que se enquadra como:\n{{OPCOES}}\n" +
      "nos termos da Lei Complementar nº 123/2006, não incorrendo em nenhuma das vedações do § 4º do seu art. 3º, e que, no ano-calendário de realização desta licitação, ainda não celebrou contratos com a Administração Pública cujos valores somados extrapolem a receita bruta máxima admitida para enquadramento como empresa de pequeno porte, nos termos do art. 4º, § 2º, da Lei nº 14.133/2021, estando apta a usufruir do tratamento favorecido.",
    opcoes: ["Microempreendedor Individual (MEI)", "Microempresa (ME)", "Empresa de Pequeno Porte (EPP)"],
    opcaoInicial: (empresa) => ({ MEI: 0, ME: 1, EPP: 2 } as Record<string, number>)[empresa.porte] ?? null,
    indisponivel: (empresa) =>
      empresa.porte === "DEMAIS" ? "O porte informado não é MEI, ME nem EPP." : null,
  },
  {
    id: "enquadramento",
    termos: ["enquadramento","desenquadramento","reenquadramento","porte","me","epp","mei","microempresa","pequeno porte","faturamento","receita bruta"],
    titulo: "Declaração de enquadramento ou desenquadramento de ME/EPP",
    categoria: "porte",
    fundamento: "Lei Complementar 123/2006, arts. 3º e 18-A; Lei 14.133/2021, art. 4º, § 2º",
    resumo:
      "Informa o porte da empresa ou que ela perdeu a condição de ME/EPP, e a compromete a avisar a Administração se o enquadramento mudar. Serve também para empresas que não são ME/EPP.",
    abertura: "padrao",
    corpo:
      "sob as penas da lei, para fins do tratamento diferenciado previsto na Lei Complementar nº 123/2006, que:\n" +
      "{{OPCOES}}\n" +
      "e, se enquadrada como microempreendedor individual, microempresa ou empresa de pequeno porte, que não incorre em nenhuma das vedações do § 4º do art. 3º da Lei Complementar nº 123/2006 e que, no ano-calendário de realização desta licitação, ainda não celebrou contratos com a Administração Pública cujos valores somados extrapolem a receita bruta máxima admitida para enquadramento como empresa de pequeno porte, nos termos do art. 4º, § 2º, da Lei nº 14.133/2021. Compromete-se, ainda, a comunicar imediatamente à Administração qualquer alteração que implique o seu desenquadramento.",
    opcoes: [
      "enquadra-se como microempreendedor individual (MEI), nos termos do art. 18-A, § 1º, da Lei Complementar nº 123/2006;",
      "enquadra-se como microempresa (ME), nos termos do art. 3º, inciso I, da Lei Complementar nº 123/2006;",
      "enquadra-se como empresa de pequeno porte (EPP), nos termos do art. 3º, inciso II, da Lei Complementar nº 123/2006;",
      "desenquadrou-se da condição de microempresa ou empresa de pequeno porte, por ter ultrapassado o limite de receita bruta ou incorrido em alguma das vedações do § 4º do art. 3º da Lei Complementar nº 123/2006, e por isso não usufruirá do tratamento diferenciado;",
      "não se enquadra como microempresa ou empresa de pequeno porte;",
    ],
    opcaoInicial: (empresa) => ({ MEI: 0, ME: 1, EPP: 2, DEMAIS: 4 } as Record<string, number>)[empresa.porte] ?? null,
  },
  {
    id: "regime-tributario",
    titulo: "Declaração de regime tributário",
    categoria: "porte",
    fundamento: "Modelo usual dos editais",
    resumo: "Informa o regime tributário da empresa, usado na análise dos tributos da proposta.",
    abertura: "padrao",
    corpo: "sob as penas da lei, que é optante pelo seguinte regime tributário:\n{{OPCOES}}",
    opcoes: ["Simples Nacional (inclusive MEI)", "Lucro Presumido", "Lucro Real"],
  },
  {
    id: "programa-integridade",
    termos: ["compliance","grande vulto"],
    titulo: "Declaração sobre programa de integridade",
    categoria: "porte",
    fundamento: "Lei 14.133/2021, art. 25, § 4º",
    resumo: "Exigida em contratações de grande vulto: a empresa tem ou vai implantar um programa de integridade.",
    abertura: "padrao",
    corpo: "que:\n{{OPCOES}}",
    opcoes: [
      "possui programa de integridade, nos termos do art. 25, § 4º, da Lei nº 14.133/2021 e da regulamentação aplicável;",
      "implantará programa de integridade no prazo de 6 (seis) meses, contado da celebração do contrato, nos termos do art. 25, § 4º, da Lei nº 14.133/2021.",
    ],
  },

  /* ------------------------------------------------ representação */
  {
    id: "credenciamento",
    termos: ["procuração","credenciado","representante","sessão"],
    titulo: "Carta de credenciamento",
    categoria: "representacao",
    fundamento: "Modelo usual dos editais",
    resumo:
      "Autoriza o credenciado a representar a empresa na sessão. Assinada pelo representante legal; o edital pode pedir firma reconhecida.",
    abertura: "nenhuma",
    assinante: "representante",
    corpo:
      "A empresa **{{EMPRESA_RAZAO_SOCIAL}}**, inscrita no CNPJ sob o nº {{EMPRESA_CNPJ}}, com sede em {{EMPRESA_ENDERECO}}, {{EMPRESA_CIDADE}}/{{EMPRESA_UF}}, neste ato representada por {{REPRESENTANTE_NOME}}, inscrito(a) no CPF sob o nº {{REPRESENTANTE_CPF}}, na qualidade de {{REPRESENTANTE_CARGO}}, **CREDENCIA** {{CREDENCIADO_NOME}}, portador(a) do RG nº {{CREDENCIADO_RG}} e inscrito(a) no CPF sob o nº {{CREDENCIADO_CPF}}, {{PARA_REPRESENTAR}}podendo praticar todos os atos necessários ao certame, inclusive formular propostas e lances, negociar preços, manifestar a intenção de recorrer, interpor e desistir de recursos, assinar atas e demais documentos, e praticar os demais atos pertinentes.",
  },
  {
    id: "procuracao",
    termos: ["procurador","outorga","outorgado","mandato","poderes","assinar contrato","ata de registro de preços"],
    titulo: "Procuração para licitações",
    categoria: "representacao",
    fundamento: "Código Civil, arts. 653 e 654",
    resumo:
      "Instrumento particular que dá a uma pessoa poderes para representar a empresa em licitações e assinar atas e contratos, em mais de um certame. O procurador é a pessoa informada na etapa 2. O edital pode pedir firma reconhecida.",
    abertura: "nenhuma",
    assinante: "representante",
    semReferencia: true,
    corpo:
      "Pelo presente instrumento particular de procuração, a empresa **{{EMPRESA_RAZAO_SOCIAL}}**, inscrita no CNPJ sob o nº {{EMPRESA_CNPJ}}, com sede em {{EMPRESA_ENDERECO}}, {{EMPRESA_CIDADE}}/{{EMPRESA_UF}}, neste ato representada por {{REPRESENTANTE_NOME}}, inscrito(a) no CPF sob o nº {{REPRESENTANTE_CPF}}, na qualidade de {{REPRESENTANTE_CARGO}}, nomeia e constitui seu(sua) bastante procurador(a) {{CREDENCIADO_NOME}}{{CAMPO_qualificacao}}, portador(a) do RG nº {{CREDENCIADO_RG}} e inscrito(a) no CPF sob o nº {{CREDENCIADO_CPF}}, a quem confere poderes para representá-la {{CAMPO_orgao}}, em licitações, contratações diretas e procedimentos auxiliares, podendo retirar editais, apresentar documentos de habilitação e propostas, formular lances, negociar preços, prestar esclarecimentos, assinar declarações e atas, manifestar a intenção de recorrer, interpor e desistir de recursos, assinar atas de registro de preços, contratos, termos aditivos e demais instrumentos decorrentes, receber notificações e intimações e praticar todos os demais atos necessários ao fiel cumprimento deste mandato.\n" +
      "Esta procuração é válida {{CAMPO_validade}}.",
    campos: [
      {
        id: "qualificacao",
        rotulo: "Qualificação do procurador (opcional)",
        placeholder: "Ex.: brasileiro, casado, administrador, residente na Rua X, nº 10, Manaus/AM",
        opcional: { vazio: "", preenchido: (valor) => `, ${valor.replace(/[\s,;.]+$/, "")}` },
      },
      {
        id: "orgao",
        rotulo: "Limitar a um órgão (opcional)",
        placeholder: "Ex.: Prefeitura Municipal de Manaus",
        opcional: {
          vazio:
            "perante quaisquer órgãos e entidades da Administração Pública direta e indireta da União, dos Estados, do Distrito Federal e dos Municípios",
          preenchido: (valor, artigos) => `perante ${artigos.o(valor)} ${valor}`,
        },
      },
      {
        id: "validade",
        rotulo: "Válida até (opcional)",
        placeholder: "Ex.: 31/12/2027",
        opcional: {
          vazio: "por prazo indeterminado, até sua revogação expressa",
          preenchido: (valor) => `até ${valor}`,
        },
      },
      { id: "aceite", rotulo: "Incluir assinatura do procurador (ciente e de acordo)", tipo: "caixa" },
    ],
    segundaAssinatura: { campo: "aceite", titulo: "Ciente e de acordo:", papel: "Outorgado(a)" },
    rotulos: {
      CREDENCIADO_NOME: "Nome do procurador",
      CREDENCIADO_CPF: "CPF do procurador",
      CREDENCIADO_RG: "RG do procurador",
    },
  },
];

export const MODELOS_POR_ID: Record<string, Modelo> = Object.fromEntries(MODELOS.map((m) => [m.id, m]));

export const IDS_MAIS_PEDIDAS = MODELOS.filter((m) => m.maisPedida).map((m) => m.id);

/** Minúsculas, sem acento e sem pontuação: "Art. 63, § 1º" -> "art 63 1o". */
function normalizarBusca(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/º/g, "o")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const PALAVRAS_DE_BUSCA: Record<string, string[]> = Object.fromEntries(
  MODELOS.map((m) => [m.id, normalizarBusca([m.titulo, m.resumo, m.fundamento, ...(m.termos ?? []), ...(m.opcoes ?? [])].join(" ")).split(" ")]),
);

/** Termo curto ("ME", "63") só vale como palavra inteira; os longos valem pelo começo ("habilit"). */
function casa(termo: string, palavras: string[]): boolean {
  return termo.length <= 3 ? palavras.includes(termo) : palavras.some((p) => p.startsWith(termo));
}

/**
 * Filtra os modelos pelo que a pessoa digitou: todas as palavras precisam
 * aparecer no título, no resumo, na base legal ou nos termos do modelo.
 */
export function buscarModelos(consulta: string): Modelo[] {
  const palavras = normalizarBusca(consulta).split(" ").filter(Boolean);
  if (palavras.length === 0) return MODELOS;
  return MODELOS.filter((m) => palavras.every((p) => casa(p, PALAVRAS_DE_BUSCA[m.id])));
}
