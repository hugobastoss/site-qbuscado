import { Destaque, Item, L, Lista, P, Secao } from "@/components/artigo/Prosa";
import type { Artigo } from "./tipos";

function Conteudo() {
  return (
    <>
      <Secao titulo="Uma lei nova para todas as compras públicas">
        <P>
          A Lei nº 14.133, de 1º de abril de 2021, conhecida como Nova Lei de Licitações, substituiu três normas que
          conviviam havia anos: a Lei nº 8.666/1993, a antiga lei geral de licitações; a Lei nº 10.520/2002, a lei do
          pregão; e a maior parte da lei do Regime Diferenciado de Contratações (RDC).
        </P>
        <P>A troca foi feita em etapas:</P>
        <Lista>
          <Item>
            <strong>1º de abril de 2021:</strong> a lei nova é publicada e os crimes da Lei nº 8.666 são revogados. Os
            crimes em licitações passam para o Código Penal.
          </Item>
          <Item>
            <strong>Até 30 de dezembro de 2023:</strong> os órgãos podiam escolher entre a lei nova e as antigas.
          </Item>
          <Item>
            <strong>30 de dezembro de 2023:</strong> as leis antigas são revogadas, e a Lei nº 14.133 passa a ser a única
            regra para as novas contratações.
          </Item>
        </Lista>
        <P>
          Contratos assinados sob as leis antigas continuam regidos por elas até o fim. Por isso, ainda é comum ver
          contratos em vigor que citam a Lei nº 8.666.
        </P>
      </Secao>

      <Secao titulo="O que mudou de mais importante">
        <Lista numerada>
          <Item>
            <strong>Novas modalidades.</strong> Agora são cinco: pregão, concorrência, concurso, leilão e diálogo
            competitivo (art. 28). A tomada de preços e o convite deixaram de existir. O diálogo competitivo é novo e
            serve para contratações complexas, em que o órgão conversa com as empresas antes de definir a solução.
          </Item>
          <Item>
            <strong>Julgamento antes da habilitação.</strong> Como já acontecia no pregão, a regra passou a ser analisar
            primeiro as propostas e só depois os documentos de quem venceu (art. 17). Isso acelera o processo.
          </Item>
          <Item>
            <strong>Licitação eletrônica como regra.</strong> A forma presencial passou a ser exceção e precisa ser
            justificada.
          </Item>
          <Item>
            <strong>Portal único.</strong> O Portal Nacional de Contratações Públicas (PNCP) reúne editais, atas e
            contratos de órgãos federais, estaduais e municipais num só lugar.
          </Item>
          <Item>
            <strong>Mais planejamento.</strong> A lei valoriza o planejamento das compras, com o estudo técnico
            preliminar e o plano de contratações anual de cada órgão.
          </Item>
          <Item>
            <strong>Agente de contratação.</strong> A licitação passou a ser conduzida por um agente de contratação,
            designado entre servidores efetivos ou empregados públicos dos quadros permanentes (art.
            6º, LX).
          </Item>
          <Item>
            <strong>Valores atualizados todo ano.</strong> Os limites da lei, como os da dispensa por valor, são
            corrigidos anualmente pelo IPCA-E (art. 182). Veja os valores atuais em{" "}
            <L href="/guias/dispensa-de-licitacao">dispensa de licitação</L>.
          </Item>
          <Item>
            <strong>Sanções mais claras.</strong> A lei organiza as punições em advertência, multa, impedimento de
            licitar (até 3 anos) e declaração de inidoneidade (de 3 a 6 anos).
          </Item>
        </Lista>
      </Secao>

      <Secao titulo="O que isso muda para quem vende ao governo">
        <Lista>
          <Item>
            <strong>Menos portais para acompanhar:</strong> com o PNCP, as oportunidades de todo o país ficam num só
            lugar. Veja <L href="/guias/como-encontrar-licitacoes-abertas">como encontrar licitações abertas</L>.
          </Item>
          <Item>
            <strong>Documentos só no fim:</strong> com o julgamento antes da habilitação, só a empresa mais bem
            colocada precisa ter os documentos analisados. Mas eles precisam estar prontos e válidos. Veja{" "}
            <L href="/guias/certidoes-para-licitacao">certidões para licitação</L>.
          </Item>
          <Item>
            <strong>Atas de registro de preço com regras novas:</strong> a lei definiu limites para a adesão de outros
            órgãos. Veja <L href="/guias/ata-de-registro-de-preco-e-adesao">ata de registro de preço e adesão</L>.
          </Item>
          <Item>
            <strong>Contratos mais longos:</strong> serviços contínuos podem ser contratados por até 5 anos e
            prorrogados até 10. Veja <L href="/guias/contratos-prazos-aditivos-e-reajuste">prazos, aditivos e reajuste</L>.
          </Item>
        </Lista>
        <Destaque titulo="A lei é só o começo">
          Muitos detalhes, como os procedimentos do pregão e do registro de preços, estão em decretos e regulamentos de
          cada ente: União, estados e municípios podem ter regras próprias. O edital de cada licitação é sempre a
          referência final.
        </Destaque>
      </Secao>
    </>
  );
}

export const artigo: Artigo = {
  slug: "nova-lei-de-licitacoes",
  titulo: "Nova Lei de Licitações: o que mudou com a Lei 14.133/2021",
  descricao:
    "Quando a Lei 14.133 substituiu a 8.666 e a lei do pregão, as cinco modalidades, o julgamento antes da habilitação, o PNCP, o agente de contratação e o que isso muda para quem vende ao governo.",
  publicadoEm: "2026-12-18",
  ferramentas: ["/licitacoes", "/atas"],
  Conteudo,
};
