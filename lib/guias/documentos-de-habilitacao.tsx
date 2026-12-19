import { Destaque, Item, L, Lista, P, Secao } from "@/components/artigo/Prosa";
import type { Artigo } from "./tipos";

function Conteudo() {
  return (
    <>
      <Secao titulo="O que é a habilitação">
        <P>
          Habilitação é a fase em que o órgão confere se a empresa que ofereceu o melhor preço tem condições de cumprir
          o contrato. A Lei nº 14.133/2021 divide os documentos em quatro grupos (art. 62): habilitação jurídica;
          técnica; fiscal, social e trabalhista; e econômico-financeira. Cada edital diz o que pede dentro desses
          grupos, mas a lei limita o que pode ser exigido, e isso ajuda a identificar exigências indevidas.
        </P>
        <P>
          Na regra geral, a habilitação vem depois do julgamento das propostas. Só a empresa vencedora precisa
          apresentar os documentos (art. 63, II), e a regularidade fiscal é cobrada apenas do licitante mais bem
          classificado, depois do julgamento (art. 63, III). Mesmo assim, é preciso estar com tudo pronto antes de
          disputar: o prazo para enviar os documentos depois da disputa costuma ser curto.
        </P>
      </Secao>

      <Secao titulo="1. Habilitação jurídica">
        <P>
          Serve para provar que a empresa existe legalmente e, quando for o caso, que tem autorização para exercer a
          atividade (art. 66). Na prática: o ato constitutivo (contrato social, estatuto ou requerimento de empresário)
          com as alterações, ou a versão consolidada, e a autorização de funcionamento nas atividades reguladas, como as
          de saúde.
        </P>
      </Secao>

      <Secao titulo="2. Habilitação fiscal, social e trabalhista">
        <P>O art. 68 lista o que pode ser pedido:</P>
        <Lista>
          <Item>inscrição no CNPJ;</Item>
          <Item>inscrição estadual ou municipal, se houver, compatível com o objeto;</Item>
          <Item>regularidade com as fazendas federal, estadual e municipal da sede da empresa;</Item>
          <Item>regularidade com a Seguridade Social e com o FGTS;</Item>
          <Item>regularidade perante a Justiça do Trabalho (a CNDT);</Item>
          <Item>
            cumprimento da proibição de trabalho de menores, prevista no art. 7º, XXXIII, da Constituição, normalmente
            comprovado por declaração.
          </Item>
        </Lista>
        <P>
          O guia de <L href="/guias/certidoes-para-licitacao">certidões para licitação</L> explica onde emitir cada
          uma e como acompanhar a validade. Para conferir os dados cadastrais da empresa antes de começar, use a{" "}
          <L href="/cnpj">consulta de CNPJ</L>. Microempresas e empresas de pequeno porte têm um prazo extra para
          regularizar certidões com restrição: veja{" "}
          <L href="/guias/me-epp-e-mei-em-licitacoes">os benefícios da lei para ME, EPP e MEI</L>.
        </P>
      </Secao>

      <Secao titulo="3. Habilitação técnica">
        <P>
          É a prova de que a empresa sabe fazer o que está sendo contratado. O art. 67 permite pedir, conforme o objeto:
        </P>
        <Lista>
          <Item>
            <strong>Atestados de capacidade técnica:</strong> declarações de clientes anteriores, públicos ou privados,
            de que a empresa já executou algo parecido, com complexidade igual ou maior.
          </Item>
          <Item>
            <strong>Profissional com acervo técnico:</strong> principalmente em obras e serviços de engenharia, um
            profissional registrado no conselho, com atestado de responsabilidade técnica por obra ou serviço
            semelhante.
          </Item>
          <Item>
            <strong>Registro no conselho profissional</strong> (CREA, CAU, CRA e outros), quando a atividade exigir.
          </Item>
          <Item>
            <strong>Indicação da equipe, das instalações e dos equipamentos</strong> disponíveis para executar o
            contrato.
          </Item>
          <Item>
            <strong>Declaração de que conhece as condições locais</strong> do serviço, que pode substituir a vistoria.
          </Item>
        </Lista>
        <Destaque titulo="Limites que o edital precisa respeitar">
          Os atestados só podem ser exigidos para as parcelas de maior relevância, ou seja, as que valem 4% ou mais do
          valor estimado (art. 67, § 1º). A quantidade mínima exigida nos atestados pode ser de até 50% dessas parcelas,
          sem limitar a época ou o local em que o serviço foi feito (§ 2º). Em serviços contínuos, o edital pode pedir
          experiência por um período mínimo de até 3 anos (§ 5º).
        </Destaque>
      </Secao>

      <Secao titulo="4. Habilitação econômico-financeira">
        <P>Mostra que a empresa tem fôlego financeiro para o contrato. Pelo art. 69, ela se limita a:</P>
        <Lista>
          <Item>
            balanço patrimonial, demonstração de resultado e demais demonstrações contábeis dos dois últimos exercícios
            (empresa com menos de dois anos apresenta só o último);
          </Item>
          <Item>certidão negativa de falência, emitida pelo distribuidor da sede da empresa.</Item>
        </Lista>
        <P>
          O edital pode fixar índices contábeis objetivos, como os de liquidez, e, em compras com entrega futura, obras
          e serviços, exigir capital mínimo ou patrimônio líquido mínimo de até 10% do valor estimado. A lei proíbe
          exigir faturamento mínimo e índices de rentabilidade ou lucratividade, e também índices que não sejam usuais
          para avaliar a situação financeira de uma empresa.
        </P>
      </Secao>

      <Secao titulo="Quando o edital pode pedir menos">
        <P>O art. 70 permite simplificar a habilitação:</P>
        <Lista>
          <Item>
            <strong>Registro cadastral:</strong> se o edital previr, o cadastro em sistema oficial, como o SICAF no
            governo federal, substitui os documentos que ele já comprova.
          </Item>
          <Item>
            <strong>Compras pequenas ou imediatas:</strong> os documentos podem ser dispensados, no todo ou em parte,
            nas contratações para entrega imediata, nas de valor inferior a um quarto do limite de dispensa para compras
            (em 2026, cerca de R$ 16,4 mil) e nas de produtos para pesquisa e desenvolvimento até R$ 392.952,63.
          </Item>
        </Lista>
      </Secao>

      <Secao titulo="Depois de enviar, não dá para trocar">
        <P>
          Entregues os documentos, não é permitido substituí-los nem apresentar novos (art. 64). As exceções são as
          diligências do órgão para complementar informações sobre documentos já entregues ou para atualizar um
          documento que venceu depois da data das propostas. Por isso, confira tudo antes de enviar: um documento
          esquecido não pode ser mandado depois.
        </P>
      </Secao>

      <Secao titulo="As declarações também fazem parte">
        <P>
          Além dos documentos, a habilitação costuma incluir declarações assinadas pela empresa: que cumpre os
          requisitos de habilitação, que não emprega menor, que cumpre a reserva de cargos para pessoa com deficiência,
          que a proposta cobre os custos trabalhistas, entre outras. O{" "}
          <L href="/declaracoes">gerador de declarações</L> do QBuscado monta todas com os dados da sua empresa, e o
          guia <L href="/guias/declaracoes-para-licitacao">declarações para licitação</L> explica cada uma.
        </P>
        <P>
          Também vale conferir, antes de disputar, se a empresa não aparece com sanção nos cadastros de impedidos, na{" "}
          <L href="/sancoes">consulta de sanções</L>: uma empresa impedida de licitar é inabilitada mesmo com todos os
          documentos em ordem.
        </P>
      </Secao>
    </>
  );
}

export const artigo: Artigo = {
  slug: "documentos-de-habilitacao",
  titulo: "Documentos de habilitação: o que o edital pode exigir",
  descricao:
    "Os quatro grupos de documentos da Lei 14.133 (jurídica, fiscal e trabalhista, técnica e econômico-financeira), os limites para atestados e índices, quando o edital pode pedir menos e por que não dá para trocar documentos depois.",
  publicadoEm: "2026-12-19",
  ferramentas: ["/declaracoes", "/cnpj", "/sancoes"],
  Conteudo,
};
