/**
 * Texto explicativo de cada ferramenta, mostrado abaixo da busca
 * (components/GuiaFerramenta.tsx). Fica fora do componente de cliente de
 * propósito: é renderizado no servidor e vai no HTML da página, então quem
 * chega pelo Google (e o próprio Google) lê o que a ferramenta faz antes de
 * pesquisar. O "que a busca traz" e a fonte não se repetem aqui: vêm de
 * lib/ajuda-ferramentas.ts, a mesma lista da tela de Ajuda.
 */
export interface PerguntaFrequente {
  pergunta: string;
  resposta: string;
}

export interface GuiaFerramenta {
  /** Título da seção (h2). */
  titulo: string;
  /** Parágrafos de introdução: o que é, para que serve. */
  introducao: string[];
  /** Passo a passo da busca, na ordem. */
  passos: string[];
  dicas?: string[];
  perguntas: PerguntaFrequente[];
}

const NAO_E_OFICIAL: PerguntaFrequente = {
  pergunta: "O QBuscado é um site oficial do governo?",
  resposta:
    "Não. O QBuscado é um projeto independente, sem vínculo com órgãos públicos. Ele consulta as bases oficiais no momento da busca e organiza o resultado. Antes de tomar uma decisão, confira a informação na fonte original.",
};

export const GUIAS_FERRAMENTAS: Record<string, GuiaFerramenta> = {
  "/licitacoes": {
    titulo: "Como encontrar licitações abertas",
    introducao: [
      "Esta busca consulta o PNCP (Portal Nacional de Contratações Públicas), o portal criado pela Nova Lei de Licitações (Lei nº 14.133/2021) para reunir as contratações de órgãos federais, estaduais e municipais num só lugar. Em vez de acompanhar dezenas de portais de compras, você filtra tudo de uma vez por estado, município, objeto, órgão, modalidade, situação, período e valor.",
      "É útil para empresas que vendem para o governo e querem achar oportunidades antes do prazo acabar, e para quem quer acompanhar o que um órgão está comprando.",
    ],
    passos: [
      "Escolha o estado e, se quiser, o município. Deixe \"Todos os estados\" para buscar no país inteiro.",
      "Em \"O que você está procurando?\", digite o que interessa, como \"material de limpeza\" ou o nome do órgão. A busca procura no objeto da licitação e no nome do órgão.",
      "Se precisar, abra os filtros avançados para limitar por período, faixa de valor, situação, modalidade ou órgão.",
      "Clique em \"Pesquisar licitações\". Em cada resultado, abra os detalhes para ver datas, valor estimado e documentos, ou use \"Abrir portal\" para ir ao portal onde a disputa acontece.",
    ],
    dicas: [
      "Comece com uma palavra mais genérica (\"notebook\" em vez de \"notebook i7 16GB\") e refine depois: o objeto costuma ser escrito de formas diferentes por cada órgão.",
      "Se você já sabe o número da licitação, use o campo \"Número da licitação\" para ir direto a ela.",
      "As pesquisas rápidas e as pesquisas anteriores ficam abaixo do formulário, para repetir uma busca com um clique.",
    ],
    perguntas: [
      {
        pergunta: "Posso enviar uma proposta pelo QBuscado?",
        resposta:
          "Não. O QBuscado só ajuda a encontrar a licitação. A proposta é enviada no portal de compras onde a licitação acontece, aquele indicado em \"Portal de origem\", seguindo as regras do edital.",
      },
      {
        pergunta: "Por que uma licitação que eu conheço não aparece?",
        resposta:
          "A busca mostra o que foi publicado no PNCP. Se o órgão ainda não publicou ali, ou publicou com outra descrição, ela pode não aparecer. Tente palavras diferentes, amplie o período e, na dúvida, consulte o portal do próprio órgão.",
      },
      NAO_E_OFICIAL,
    ],
  },

  "/declaracoes": {
    titulo: "Como gerar as declarações de uma licitação",
    introducao: [
      "Quase todo edital pede um conjunto de declarações assinadas pela empresa: que ela cumpre os requisitos de habilitação, que não emprega menor, que cumpre a reserva de cargos para pessoa com deficiência, que a proposta cobre os custos trabalhistas, que se enquadra como ME ou EPP, entre outras. Muitas delas são exigidas pela própria Lei nº 14.133/2021, como as do art. 63 e a do art. 68, VI.",
      "Este gerador monta essas declarações com os dados da sua empresa e da licitação, no padrão que os editais costumam usar, e entrega tudo num único arquivo, uma declaração por página. Você confere a prévia, ajusta o texto se precisar e baixa em Word ou PDF.",
    ],
    passos: [
      "Digite o CNPJ e clique em \"Buscar dados\" para preencher razão social, endereço e porte com o cadastro da Receita.",
      "Informe o representante legal que vai assinar. Se alguém for à sessão em nome da empresa, adicione o credenciado.",
      "Se quiser, preencha órgão, modalidade e número da licitação. Na busca de licitações do QBuscado, o botão \"Gerar declarações\" já traz esses dados.",
      "Marque as declarações que o edital pede e confira a prévia de cada uma.",
      "Clique em \"Baixar Word\" ou em \"Imprimir ou PDF\" e assine.",
    ],
    dicas: [
      "Leia a lista de declarações do edital antes de marcar. Ela costuma estar na seção de habilitação ou nos anexos, e alguns editais trazem modelo próprio: nesse caso, use o texto deles.",
      "Em pregões eletrônicos, várias declarações são feitas no próprio sistema de compras, marcando opções na hora de cadastrar a proposta. Confira o que ainda precisa ser enviado em arquivo.",
      "A declaração de ME/EPP só deve ser marcada por quem tem esse porte e não ultrapassou, no ano, o limite de contratos com o poder público previsto no art. 4º, § 2º, da Lei nº 14.133/2021.",
    ],
    perguntas: [
      {
        pergunta: "Os dados que eu digito ficam salvos no QBuscado?",
        resposta:
          "Não. As declarações são montadas no seu navegador e nada do que você digita é enviado ao QBuscado. Se você marcar \"Lembrar os dados da empresa neste aparelho\", eles ficam guardados só neste navegador, e desmarcar a opção apaga tudo.",
      },
      {
        pergunta: "Preciso assinar com certificado digital?",
        resposta:
          "Depende do edital. Muitos aceitam a declaração assinada à mão e digitalizada; outros pedem assinatura digital com certificado ICP-Brasil ou pelo gov.br. O arquivo em Word ou PDF serve para os dois casos.",
      },
      {
        pergunta: "O que acontece se eu fizer uma declaração falsa?",
        resposta:
          "Apresentar declaração falsa é infração prevista no art. 155, VIII, da Lei nº 14.133/2021, que pode levar a multa, impedimento de licitar ou declaração de inidoneidade, além de poder ser crime. Por isso, confira cada texto antes de assinar.",
      },
      {
        pergunta: "Quem deve assinar: o representante legal ou o credenciado?",
        resposta:
          "Em regra, quem tem poderes para representar a empresa: o sócio-administrador ou um procurador com poderes para isso. O credenciado é a pessoa que acompanha a sessão em nome da empresa, e a carta de credenciamento é assinada pelo representante legal.",
      },
      NAO_E_OFICIAL,
    ],
  },

  "/modelos": {
    titulo: "Como usar os modelos de declaração",
    introducao: [
      "Aqui ficam todos os modelos de declaração do QBuscado, em forma de vitrine: habilitação, trabalhistas, proposta e edital, porte da empresa e representação, incluindo a procuração e a carta de credenciamento. Cada modelo traz um resumo, a base legal e uma prévia do texto.",
      "Você adiciona ao carrinho os modelos que o edital pede e baixa todos num único arquivo, um por página, em Word ou PDF. Eles saem em branco, com lacunas para preencher à mão. Se preferir o texto já preenchido com os dados da empresa e da licitação, leve o carrinho para o gerador de declarações.",
    ],
    passos: [
      "Busque pelo nome ou assunto, ou filtre por categoria.",
      "Clique em \"Ver modelo\" para conferir o texto e em \"Adicionar\" para colocá-lo no carrinho.",
      "Abra o carrinho e clique em \"Baixar em branco (Word)\" ou em \"Imprimir ou PDF\".",
      "Para receber o texto preenchido, clique em \"Preencher no gerador\": os modelos do carrinho já chegam marcados.",
    ],
    dicas: [
      "Confira no edital a lista de declarações exigidas, que costuma estar na seção de habilitação ou nos anexos. Se o edital trouxer modelo próprio, use o texto dele.",
      "Nos modelos com opções para marcar, como porte e reserva de cargos, marque com X só a opção verdadeira para a sua empresa.",
    ],
    perguntas: [
      {
        pergunta: "Qual a diferença entre os modelos e o gerador de declarações?",
        resposta:
          "Os modelos saem em branco, para preencher à mão. O gerador usa os mesmos textos, mas preenche com os dados da empresa (pelo CNPJ), do representante e da licitação, e permite ajustar o texto antes de baixar.",
      },
      {
        pergunta: "Preciso me cadastrar para baixar?",
        resposta:
          "Não. Os arquivos são montados no seu navegador e baixados na hora, sem cadastro e sem custo.",
      },
      NAO_E_OFICIAL,
    ],
  },

  "/atas": {
    titulo: "Como encontrar atas de registro de preço",
    introducao: [
      "A ata de registro de preço é o documento que fica de uma licitação feita pelo Sistema de Registro de Preços: ela registra o item, o fornecedor, o preço e as condições, e vale por um período (em regra, um ano, prorrogável por igual período). Durante a vigência, o órgão compra conforme precisa, sem fazer uma licitação nova a cada pedido.",
      "Esta busca mostra atas vigentes publicadas no PNCP. Ela serve para órgãos públicos que procuram uma ata para aderir (a chamada \"carona\") e para fornecedores que querem saber por quanto um produto está sendo vendido ao governo.",
    ],
    passos: [
      "Em \"O que procura\", digite o item, por exemplo \"cadeira de rodas\" ou \"dipirona\".",
      "Escolha um estado para ver só as atas de órgãos daquele estado, ou deixe em branco para o país todo.",
      "Pesquise e confira em cada ata o órgão responsável, a vigência e se ela permite adesão por outros órgãos.",
    ],
    dicas: [
      "A adesão a uma ata de outro órgão tem limites e exige autorização do órgão gerenciador. Confira o edital e a própria ata antes de contar com ela.",
      "Comparar várias atas do mesmo item ajuda na pesquisa de preços antes de uma compra ou de uma proposta.",
    ],
    perguntas: [
      {
        pergunta: "O que é \"carona\" em ata de registro de preço?",
        resposta:
          "É quando um órgão que não participou da licitação adere à ata de outro órgão e compra com o mesmo fornecedor, pelo mesmo preço. A lei permite, dentro de limites de quantidade e com a concordância do órgão gerenciador e do fornecedor.",
      },
      {
        pergunta: "Atas vencidas aparecem na busca?",
        resposta:
          "A busca é voltada para atas vigentes, que ainda podem ser usadas. Uma ata vencida não permite novas compras nem adesões.",
      },
      NAO_E_OFICIAL,
    ],
  },

  "/empenhos-am": {
    titulo: "Como acompanhar o que o Governo do Amazonas deve ao seu CNPJ",
    introducao: [
      "Quando o governo contrata, a despesa passa por três etapas: o empenho (o dinheiro é reservado para aquele fornecedor), a liquidação (o órgão confirma que recebeu o produto ou serviço) e o pagamento. A diferença entre o que foi empenhado e o que já foi pago é o que o fornecedor ainda tem a receber.",
      "Esta consulta junta os contratos e as notas de empenho de um fornecedor com o Governo do Amazonas, a partir do SGC e do Portal da Transparência Fiscal da SEFAZ-AM, e mostra o saldo de cada nota. Assim fica fácil saber o que está pendente sem abrir nota por nota.",
    ],
    passos: [
      "Digite o CNPJ do fornecedor.",
      "Pesquise e veja os contratos encontrados, com o total empenhado, liquidado, pago e a receber.",
      "Abra um contrato para ver as notas de empenho. As notas sem saldo (já quitadas ou canceladas) ficam escondidas por padrão, mas podem ser exibidas.",
    ],
    perguntas: [
      {
        pergunta: "Por que uma nota aparece \"sem saldo\"?",
        resposta:
          "Porque ela foi totalmente paga ou cancelada no ano consultado. Ela continua no histórico, mas não entra no valor a receber.",
      },
      {
        pergunta: "Consigo ver empenhos de outros estados?",
        resposta:
          "Esta tela cobre o Governo do Amazonas. Para o governo federal, use a aba de empenhos federais, que consulta o Portal da Transparência.",
      },
      NAO_E_OFICIAL,
    ],
  },

  "/empenhos-federal": {
    titulo: "Como acompanhar o que o governo federal deve ao seu CNPJ",
    introducao: [
      "Toda compra do governo federal começa com uma nota de empenho, que reserva o dinheiro para o fornecedor. Depois vêm a liquidação, quando o órgão confirma a entrega, e o pagamento. Acompanhar essas etapas mostra quanto ainda falta receber de cada contratação.",
      "Esta consulta busca no Portal da Transparência, da CGU, as notas de empenho emitidas pelo governo federal em favor de um CNPJ e calcula o saldo de cada uma.",
    ],
    passos: [
      "Digite o CNPJ do fornecedor.",
      "Pesquise e veja as notas de empenho encontradas, com o valor empenhado, o valor pago e o que falta receber.",
      "Clique no número de uma nota para abri-la no Portal da Transparência e ver os detalhes.",
    ],
    perguntas: [
      {
        pergunta: "Empenho garante que vou receber?",
        resposta:
          "O empenho reserva o dinheiro, mas o pagamento depende da entrega ser aceita (liquidação) e pode ser cancelado em alguns casos. O saldo mostra o que está pendente, não uma garantia de pagamento.",
      },
      {
        pergunta: "Os dados são atualizados na hora?",
        resposta:
          "A consulta é feita no Portal da Transparência no momento da busca. O próprio portal, porém, recebe os dados dos sistemas do governo com alguma defasagem.",
      },
      NAO_E_OFICIAL,
    ],
  },

  "/convenios": {
    titulo: "Como consultar convênios federais",
    introducao: [
      "Convênios são acordos em que o governo federal repassa dinheiro a estados, municípios ou entidades sem fins lucrativos para executar um projeto de interesse comum, como uma obra, a compra de equipamentos ou um programa social. Quem recebe o recurso é chamado de convenente.",
      "Esta busca consulta o Portal da Transparência, da CGU, e mostra o objeto de cada convênio, o valor total, quanto já foi liberado e a vigência.",
    ],
    passos: [
      "Escolha o estado e, se quiser, o município.",
      "Ou digite o nome completo do convenente, como aparece no cadastro (por exemplo, \"MUNICIPIO DE MANAUS\").",
      "Pesquise e compare o valor do convênio com o que já foi liberado.",
    ],
    perguntas: [
      {
        pergunta: "Qual a diferença entre o valor do convênio e o valor liberado?",
        resposta:
          "O valor do convênio é o total combinado. O valor liberado é o que já foi efetivamente repassado até agora. Os repasses costumam ser feitos em parcelas, conforme a execução do projeto.",
      },
      {
        pergunta: "Por que o nome do convenente precisa estar completo?",
        resposta:
          "Porque o Portal da Transparência procura pelo nome cadastrado. Se não encontrar, tente filtrar só pelo estado e município.",
      },
      NAO_E_OFICIAL,
    ],
  },

  "/emendas": {
    titulo: "Como acompanhar emendas parlamentares",
    introducao: [
      "Emendas parlamentares são a forma como deputados, senadores, bancadas estaduais e comissões indicam para onde vai parte do orçamento federal. O dinheiro passa pelas mesmas etapas de qualquer despesa pública: é empenhado, liquidado e pago.",
      "Esta busca consulta o Portal da Transparência, da CGU, e mostra quanto cada emenda empenhou, liquidou e pagou, os documentos de cada etapa e quem recebeu o dinheiro.",
    ],
    passos: [
      "Digite o nome do autor, que pode ser um parlamentar, uma bancada (\"BANCADA DO AMAZONAS\") ou uma comissão.",
      "Se quiser, escolha o ano e o tipo da emenda, ou informe o número dela.",
      "Pesquise e abra uma emenda para ver os documentos e os favorecidos.",
    ],
    dicas: [
      "Use o nome como ele aparece no Portal da Transparência, geralmente o nome parlamentar em maiúsculas.",
      "Para ver as relações entre uma emenda e as empresas que receberam o dinheiro, adicione o código dela no Rastros.",
    ],
    perguntas: [
      {
        pergunta: "Por que o valor pago é menor que o empenhado?",
        resposta:
          "Porque o pagamento só acontece depois que a entrega é confirmada, o que pode levar meses ou passar para o ano seguinte. Parte do valor empenhado também pode ser cancelada.",
      },
      {
        pergunta: "O que são as \"emendas PIX\"?",
        resposta:
          "É o nome popular das transferências especiais, em que o dinheiro vai direto para o caixa do estado ou município, sem um convênio com objeto definido. Elas aparecem na consulta de CNPJ do ente que recebeu.",
      },
      NAO_E_OFICIAL,
    ],
  },

  "/cnpj": {
    titulo: "Como consultar uma empresa pelo CNPJ",
    introducao: [
      "Esta consulta reúne numa tela só o que costuma estar espalhado por vários portais: o cadastro da empresa na Receita Federal (razão social, endereço, sócios, atividade, capital social, Simples e MEI), as sanções, a certidão do TCU e a relação da empresa com o governo, como contratos, pagamentos e benefícios fiscais.",
      "Ela serve para checar um fornecedor antes de fechar negócio, conferir um concorrente de licitação ou entender com quem uma empresa se relaciona no setor público.",
    ],
    passos: [
      "Digite o CNPJ, com ou sem pontuação.",
      "Pesquise e veja primeiro o cadastro na Receita Federal.",
      "Role a página para ver as demais seções: sanções, certidão do TCU, governo federal, Governo do Amazonas, emendas recebidas e outras. Cada uma é consultada na sua própria fonte.",
    ],
    dicas: [
      "As últimas empresas consultadas ficam no menu, só no seu navegador, para você voltar a elas rapidamente.",
      "Para ver se várias empresas têm sócios, endereço ou telefone em comum, adicione os CNPJs no Rastros.",
    ],
    perguntas: [
      {
        pergunta: "Uma seção deu erro. O resto da consulta está errado?",
        resposta:
          "Não. Cada seção consulta uma fonte diferente, e uma fonte fora do ar não afeta as outras. Tente de novo mais tarde para ver a seção que falhou.",
      },
      {
        pergunta: "Os dados de sócios estão desatualizados. Como corrigir?",
        resposta:
          "O QBuscado mostra o que a Receita Federal publica. A alteração do quadro de sócios é feita pela própria empresa, na Junta Comercial e na Receita. Depois que a fonte atualiza, a consulta passa a mostrar o dado novo.",
      },
      NAO_E_OFICIAL,
    ],
  },

  "/cpf": {
    titulo: "Como consultar a relação de uma pessoa com o governo federal",
    introducao: [
      "Esta consulta mostra o que o Portal da Transparência, da CGU, publica sobre uma pessoa física: se ela tem sanções (CEIS, CNEP ou CEAF), se é pessoa politicamente exposta (PEP), se tem vínculo como servidor público federal e se tem contratos com o governo federal.",
      "É útil para conferir um sócio, um representante ou um prestador de serviço antes de fechar uma contratação. O CPF aparece parcialmente mascarado no resultado e nunca fica guardado, nem no servidor nem no seu navegador.",
    ],
    passos: [
      "Digite o CPF completo.",
      "Pesquise e veja o nome encontrado e cada uma das seções: sanções, PEP, vínculo como servidor e contratos.",
    ],
    perguntas: [
      {
        pergunta: "Por que não aparece endereço ou telefone?",
        resposta:
          "Porque esses dados não são públicos. A consulta mostra apenas o que os órgãos oficiais publicam por transparência, como sanções e vínculos com o governo.",
      },
      {
        pergunta: "O que é uma pessoa politicamente exposta (PEP)?",
        resposta:
          "É quem exerce, ou exerceu nos últimos anos, um cargo público relevante, como mandatos eletivos e cargos de direção, além de familiares e pessoas próximas. Bancos e empresas usam essa informação em controles contra lavagem de dinheiro.",
      },
      NAO_E_OFICIAL,
    ],
  },

  "/processos": {
    titulo: "Como consultar um processo judicial",
    introducao: [
      "Esta consulta usa o DataJud, a base nacional de dados do Poder Judiciário mantida pelo CNJ. Ela mostra os metadados públicos de um processo: a classe, os assuntos, o órgão julgador e as movimentações, em ordem.",
      "É uma forma rápida de acompanhar o andamento de um processo sem entrar no sistema de cada tribunal.",
    ],
    passos: [
      "Escolha o tribunal. Você pode digitar para filtrar a lista.",
      "Informe o número completo do processo no padrão do CNJ (0000000-00.0000.0.00.0000).",
      "Pesquise e veja os dados e as movimentações do processo.",
    ],
    perguntas: [
      {
        pergunta: "Dá para ler as petições e decisões?",
        resposta:
          "Não. O DataJud traz só metadados, como classe, assuntos e movimentações. O conteúdo dos documentos fica no sistema do tribunal.",
      },
      {
        pergunta: "Por que meu processo não foi encontrado?",
        resposta:
          "Confira o tribunal e o número. Processos em segredo de justiça não aparecem, e alguns tribunais enviam os dados ao DataJud com atraso.",
      },
      NAO_E_OFICIAL,
    ],
  },

  "/sancoes": {
    titulo: "Como verificar se uma empresa está impedida de contratar",
    introducao: [
      "Empresas que cometem irregularidades podem ser punidas com suspensão, impedimento ou declaração de inidoneidade, o que as afasta de licitações e contratos públicos. Essas punições ficam registradas em dois cadastros mantidos pela CGU: o CEIS (Cadastro Nacional de Empresas Inidôneas e Suspensas) e o CNEP (Cadastro Nacional de Empresas Punidas, ligado à Lei Anticorrupção).",
      "Esta consulta busca a empresa nos dois cadastros e mostra, para cada sanção, onde ela vale, a fundamentação legal e se impede contratar com a administração pública. Ela também traz a certidão consolidada do TCU.",
    ],
    passos: [
      "Digite o CNPJ da empresa.",
      "Pesquise e veja as sanções encontradas, com o órgão que aplicou, o período e a abrangência.",
      "Confira também a certidão consolidada do TCU, que junta outros cadastros de inidoneidade.",
    ],
    perguntas: [
      {
        pergunta: "Toda sanção impede a empresa de participar de licitações?",
        resposta:
          "Não. Depende do tipo e da abrangência. Algumas valem só para o órgão que aplicou, outras para toda a administração pública. Por isso a consulta mostra onde cada sanção vale.",
      },
      {
        pergunta: "Como consultar uma pessoa física?",
        resposta:
          "Use a consulta de CPF, que também verifica o CEIS, o CNEP e o CEAF.",
      },
      NAO_E_OFICIAL,
    ],
  },

  "/rastros": {
    titulo: "Como usar o Rastros para cruzar empresas e emendas",
    introducao: [
      "O Rastros monta um mapa visual das relações entre empresas e emendas parlamentares. Você adiciona CNPJs e códigos de emenda, e ele liga cada ponto aos sócios, aos órgãos que contratam, às sanções e ao dinheiro de emendas, usando as mesmas fontes das consultas de CNPJ e de Emendas.",
      "O destaque são os cruzamentos: quando duas empresas têm um sócio, um endereço, um telefone, um e-mail ou o dono do domínio em comum, ou quando uma empresa sancionada tem contratos ou recebeu dinheiro de emenda. A ferramenta está em versão beta.",
    ],
    passos: [
      "Em \"Adicionar\", escolha Empresa (CNPJ) ou Emenda (código) e informe o número.",
      "Repita para cada empresa ou emenda que quiser comparar. O mapa cresce a cada adição.",
      "Clique num ponto para ver os detalhes no painel, e abra a lista de cruzamentos para ver o que os pontos têm em comum.",
      "Use os filtros para esconder tipos de ligação, ou exporte o mapa como imagem.",
    ],
    dicas: [
      "Comece com poucas empresas. Com muitos pontos, use os filtros para focar no que interessa.",
      "As empresas e emendas adicionadas ficam no endereço da página: salve ou compartilhe o link para voltar ao mesmo mapa. Use \"Limpar\" para começar de novo.",
    ],
    perguntas: [
      {
        pergunta: "Um cruzamento significa que houve irregularidade?",
        resposta:
          "Não. Um sócio ou endereço em comum é só um ponto de atenção. Ele pode ter explicações legítimas, como empresas do mesmo grupo ou um escritório de contabilidade compartilhado. Use o cruzamento como ponto de partida para checar as fontes.",
      },
      {
        pergunta: "Por que o mapa pede o CPF completo de um sócio?",
        resposta:
          "A Receita Federal publica o CPF dos sócios parcialmente mascarado. Se você souber o CPF completo, pode informá-lo para que o Rastros consulte a relação dessa pessoa com o governo federal.",
      },
      NAO_E_OFICIAL,
    ],
  },

  "/cep": {
    titulo: "Como consultar um CEP",
    introducao: [
      "O CEP (Código de Endereçamento Postal) identifica uma rua, um trecho de rua ou uma localidade no Brasil. Esta consulta mostra o endereço correspondente a um CEP: logradouro, bairro, cidade e estado, além do código IBGE do município e das coordenadas, quando disponíveis.",
      "O código IBGE é útil para preencher cadastros e notas fiscais, que costumam pedir o município por esse código.",
    ],
    passos: ["Digite o CEP, com ou sem hífen.", "Pesquise e veja o endereço encontrado."],
    perguntas: [
      {
        pergunta: "Por que meu CEP mostra só a cidade?",
        resposta:
          "Muitas cidades pequenas têm um CEP único para o município inteiro. Nesses casos, não há logradouro ou bairro vinculado ao código.",
      },
      {
        pergunta: "De onde vêm os dados?",
        resposta:
          "Da BrasilAPI, um projeto aberto que reúne bases públicas de endereços. CEPs criados recentemente podem demorar a aparecer.",
      },
    ],
  },

  "/dominio": {
    titulo: "Como descobrir quem registrou um domínio .br",
    introducao: [
      "Todo domínio terminado em .br é registrado no registro.br, mantido pelo NIC.br, e precisa estar ligado a um CNPJ ou CPF. Esta consulta mostra quem é o titular do domínio, a data de registro, a última alteração e a data de expiração.",
      "É útil para confirmar se o site ou o e-mail de um fornecedor pertence mesmo à empresa, antes de fazer um pagamento ou fechar um negócio.",
    ],
    passos: [
      "Digite o domínio, como \"empresa.com.br\", sem \"www\" e sem \"https://\".",
      "Pesquise e confira o titular e as datas.",
    ],
    dicas: [
      "Desconfie de domínios registrados há poucos dias que se apresentam como empresas antigas: é um padrão comum em golpes.",
    ],
    perguntas: [
      {
        pergunta: "Dá para consultar domínios .com ou de outros países?",
        resposta: "Não. A consulta usa o registro.br, que só cobre domínios terminados em .br.",
      },
      {
        pergunta: "Por que o titular aparece como CPF?",
        resposta:
          "Porque pessoas físicas também podem registrar domínios .br, desde que sejam titulares de um CPF. Empresas registram com o CNPJ.",
      },
    ],
  },

  "/ncm": {
    titulo: "Como encontrar o código NCM de um produto",
    introducao: [
      "A NCM (Nomenclatura Comum do Mercosul) é o código de oito dígitos que classifica mercadorias no Brasil e nos países do Mercosul. Ela é obrigatória na nota fiscal e define, entre outras coisas, os impostos sobre o produto e as regras de importação e exportação.",
      "Esta consulta permite buscar pelo código ou por uma palavra-chave e mostra a descrição oficial de cada classificação.",
    ],
    passos: [
      "Digite o código (com ou sem pontos, como \"3004.90.99\") ou uma palavra, como \"medicamento\".",
      "Pesquise e confira a descrição de cada código encontrado.",
    ],
    dicas: [
      "A classificação correta depende das características do produto. Em caso de dúvida, confirme com um contador ou com a documentação da Receita Federal.",
    ],
    perguntas: [
      {
        pergunta: "Qual a diferença entre NCM e CEST?",
        resposta:
          "A NCM classifica a mercadoria. O CEST é outro código, usado para produtos sujeitos à substituição tributária do ICMS. Esta consulta cobre só a NCM.",
      },
      {
        pergunta: "De onde vêm os dados?",
        resposta: "Da BrasilAPI, que publica a tabela NCM oficial.",
      },
    ],
  },

  "/produtos-saude": {
    titulo: "Como consultar o registro de um produto para saúde na ANVISA",
    introducao: [
      "Equipamentos médicos, materiais hospitalares e produtos para diagnóstico precisam estar regularizados na ANVISA antes de serem vendidos no Brasil. Esta consulta mostra a situação do registro (vigente, vencido ou cancelado), o fabricante, os modelos, a classe de risco, os códigos de barra (UDI) e os certificados de boas práticas.",
      "Ela é útil para quem compra para hospitais e órgãos de saúde e precisa conferir o registro exigido no edital, e para fornecedores que querem checar a regularidade de um produto.",
    ],
    passos: [
      "Digite o nome do produto, o número do registro ou o número do processo na ANVISA.",
      "Se quiser restringir a uma empresa, informe o CNPJ da detentora do registro.",
      "Pesquise e abra um produto para ver modelos, fabricante e certificados.",
    ],
    perguntas: [
      {
        pergunta: "O que significa a classe de risco?",
        resposta:
          "A ANVISA classifica os produtos para saúde de I a IV, do menor para o maior risco ao paciente. Quanto maior a classe, mais exigências para a regularização.",
      },
      {
        pergunta: "Registro vencido significa que o produto não pode ser vendido?",
        resposta:
          "Em geral, sim: o produto precisa estar com o registro válido. Confira a situação diretamente no portal da ANVISA antes de decidir, porque há casos de revalidação em andamento.",
      },
      NAO_E_OFICIAL,
    ],
  },

  "/nome-tecnico": {
    titulo: "Como consultar a nomenclatura técnica da ANVISA",
    introducao: [
      "O nome técnico é a nomenclatura oficial que a ANVISA usa para enquadrar produtos para saúde, como \"cateter balão\" ou \"luva cirúrgica\". Cada nome técnico tem uma definição, uma categoria e uma classe de risco, e é usado no pedido de regularização do produto.",
      "Esta consulta ajuda a encontrar o nome técnico certo de um produto e a entender em qual categoria e classe de risco ele se encaixa.",
    ],
    passos: [
      "Digite um termo ou o código do nome técnico.",
      "Se quiser, filtre por categoria ou por classe de risco.",
      "Pesquise e leia a definição de cada nome técnico encontrado.",
    ],
    perguntas: [
      {
        pergunta: "Qual a diferença entre nome técnico e nome comercial?",
        resposta:
          "O nome comercial é o que o fabricante escolhe para vender. O nome técnico é a classificação oficial da ANVISA, igual para todos os produtos do mesmo tipo.",
      },
      {
        pergunta: "O que é \"sem classe vinculada\"?",
        resposta:
          "São nomes técnicos que não têm uma classe de risco definida na própria nomenclatura. A classe é definida depois, conforme as regras de classificação do produto.",
      },
      NAO_E_OFICIAL,
    ],
  },
};
