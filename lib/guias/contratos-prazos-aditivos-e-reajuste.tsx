import { Destaque, Item, L, Lista, P, Secao } from "@/components/artigo/Prosa";
import type { Artigo } from "./tipos";

function Conteudo() {
  return (
    <>
      <Secao titulo="Depois da licitação, o contrato">
        <P>
          Ganhar a licitação é só o começo. O que vale daí em diante é o contrato: ele define o que será entregue, em que
          prazo, por quanto e como o preço pode mudar ao longo do tempo. Este guia resume as regras da Lei nº
          14.133/2021 sobre os pontos que mais geram dúvida.
        </P>
      </Secao>

      <Secao titulo="Quanto tempo dura um contrato">
        <Lista>
          <Item>
            <strong>Regra geral:</strong> a duração é a prevista no edital (art. 105). Contratos que passam de um ano
            precisam caber no orçamento e no plano plurianual.
          </Item>
          <Item>
            <strong>Serviços e fornecimentos contínuos:</strong> como limpeza, vigilância ou fornecimento regular de
            materiais, podem ser contratados por até 5 anos (art. 106).
          </Item>
          <Item>
            <strong>Prorrogação:</strong> esses contratos podem ser prorrogados sucessivamente, até 10 anos no total,
            desde que o edital preveja e que a autoridade ateste que as condições e os preços continuam vantajosos (art.
            107).
          </Item>
          <Item>
            <strong>Contratos por escopo:</strong> quando o contrato é para entregar algo definido, como uma obra, a
            vigência é prorrogada automaticamente se o objeto não ficar pronto no prazo (art. 111).
          </Item>
        </Lista>
      </Secao>

      <Secao titulo="Aditivos: quando o contrato muda">
        <P>
          O contrato pode ser alterado por um termo aditivo. A Administração pode fazer alterações sozinha (de forma
          unilateral) quando precisa mudar o projeto ou as especificações, ou quando precisa aumentar ou diminuir a
          quantidade do que foi contratado (art. 124).
        </P>
        <P>Nos acréscimos e supressões, há limites (art. 125):</P>
        <Lista>
          <Item>
            <strong>Até 25%</strong> do valor inicial atualizado do contrato, para mais ou para menos. Dentro desse
            limite, a empresa é obrigada a aceitar, nas mesmas condições do contrato.
          </Item>
          <Item>
            <strong>Até 50%</strong> só para acréscimos, e só na reforma de edifício ou de equipamento.
          </Item>
        </Lista>
        <Destaque titulo="Aditivos em série merecem atenção">
          Um contrato que recebe aditivos seguidos, sempre perto do limite, pode indicar um projeto mal planejado ou
          uma licitação com preço baixo demais para depois ser compensado. Vale comparar o valor final com o valor da
          licitação.
        </Destaque>
      </Secao>

      <Secao titulo="Reajuste, repactuação e reequilíbrio">
        <P>São três formas diferentes de o preço mudar, e é comum confundi-las:</P>
        <Lista>
          <Item>
            <strong>Reajuste:</strong> a correção do preço por um índice definido no contrato. A data-base é a do
            orçamento estimado da licitação (art. 92, § 3º), e o reajuste só pode ser aplicado depois de pelo menos 1
            ano.
          </Item>
          <Item>
            <strong>Repactuação:</strong> usada em serviços contínuos com mão de obra dedicada, como limpeza e
            vigilância. Em vez de um índice, o preço é revisto conforme a variação real dos custos, como um novo acordo
            coletivo dos trabalhadores. Também respeita o intervalo mínimo de 1 ano.
          </Item>
          <Item>
            <strong>Reequilíbrio econômico-financeiro:</strong> a revisão do preço por um fato imprevisível, ou previsível
            mas de consequências incalculáveis, que torna o contrato impossível de cumprir nas condições originais. Não
            depende de prazo, mas a empresa precisa comprovar o impacto.
          </Item>
        </Lista>
      </Secao>

      <Secao titulo="Fiscalização e pagamento">
        <P>
          Todo contrato tem um gestor e um ou mais fiscais, indicados pelo órgão, que acompanham a execução e registram
          os problemas (art. 117). O pagamento só acontece depois que o fiscal confirma a entrega, seguindo as etapas de
          empenho, liquidação e pagamento. Veja como acompanhar em{" "}
          <L href="/guias/empenho-liquidacao-e-pagamento">empenho, liquidação e pagamento</L>.
        </P>
        <P>
          Se a empresa descumprir o contrato, pode receber sanções que vão da advertência à declaração de inidoneidade.
          Veja <L href="/guias/ceis-e-cnep-empresas-sancionadas">CEIS e CNEP: como saber se uma empresa foi punida</L>.
        </P>
      </Secao>

      <Secao titulo="Como acompanhar">
        <P>
          Na <L href="/empenhos-federal">consulta de empenhos do governo federal</L>, você vê quanto foi empenhado, liquidado
          e pago para uma empresa. Na <L href="/licitacoes">busca de licitações</L>, encontra a licitação que deu origem
          ao contrato, com o valor estimado, para comparar com o que está sendo pago.
        </P>
      </Secao>
    </>
  );
}

export const artigo: Artigo = {
  slug: "contratos-prazos-aditivos-e-reajuste",
  titulo: "Contrato administrativo: prazos, aditivos e reajuste",
  descricao:
    "Quanto tempo dura um contrato público, os limites de 25% e 50% para aditivos, a diferença entre reajuste, repactuação e reequilíbrio, e como acompanhar a execução e os pagamentos.",
  publicadoEm: "2026-12-18",
  ferramentas: ["/licitacoes", "/empenhos-federal"],
  Conteudo,
};
