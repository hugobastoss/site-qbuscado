import { Destaque, Item, L, Lista, P, Secao } from "@/components/artigo/Prosa";
import type { Artigo } from "./tipos";

function Conteudo() {
  return (
    <>
      <Secao titulo="O que é o registro de preço">
        <P>
          Muitas compras do governo são recorrentes ou de quantidade incerta: material de escritório, medicamentos,
          combustível, peças de manutenção. Para não fazer uma licitação nova a cada pedido, o órgão pode usar o
          Sistema de Registro de Preços (SRP). Ele faz uma licitação para registrar os preços e os fornecedores, e
          depois compra conforme a necessidade, durante um período.
        </P>
        <P>
          O resultado dessa licitação é a <strong>ata de registro de preço</strong>: um documento que registra os
          itens, os fornecedores, os preços, as quantidades estimadas e as condições de fornecimento. Pela Lei nº
          14.133/2021, a ata vale em regra por um ano, e pode ser prorrogada por igual período se o preço continuar
          vantajoso.
        </P>
        <Destaque titulo="Ata não é contrato">
          A ata registra um compromisso de fornecer, mas não obriga o órgão a comprar tudo. O fornecedor só recebe
          quando o órgão faz um pedido de fato, que gera um contrato ou uma nota de empenho.
        </Destaque>
      </Secao>

      <Secao titulo="Quem participa de uma ata">
        <Lista>
          <Item>
            <strong>Órgão gerenciador:</strong> conduz a licitação e administra a ata.
          </Item>
          <Item>
            <strong>Órgãos participantes:</strong> entram desde o início, informando as quantidades que pretendem
            comprar.
          </Item>
          <Item>
            <strong>Órgãos não participantes:</strong> não participaram da licitação, mas podem aderir à ata depois,
            se ela permitir. É a chamada &quot;carona&quot;.
          </Item>
          <Item>
            <strong>Fornecedores:</strong> as empresas que venceram e tiveram o preço registrado.
          </Item>
        </Lista>
      </Secao>

      <Secao titulo="Como funciona a adesão (carona)">
        <P>
          A adesão permite que um órgão aproveite uma licitação já feita por outro, economizando tempo. A Lei nº
          14.133/2021 permite a adesão, mas com condições. Em resumo, o órgão que quer aderir precisa:
        </P>
        <Lista>
          <Item>justificar por que a adesão é vantajosa, inclusive em relação ao preço de mercado;</Item>
          <Item>consultar o órgão gerenciador e obter a concordância dele;</Item>
          <Item>ter a concordância do fornecedor, que não é obrigado a aceitar o pedido extra.</Item>
        </Lista>
        <P>A lei também limita o tamanho das adesões:</P>
        <Lista>
          <Item>
            cada órgão que adere pode comprar até 50% das quantidades de cada item registradas na ata;
          </Item>
          <Item>
            somadas, todas as adesões não podem passar do dobro da quantidade de cada item registrada na ata.
          </Item>
        </Lista>
        <P>
          Há ainda uma restrição de origem: órgãos da administração pública federal não podem aderir a atas
          gerenciadas por estados, pelo Distrito Federal ou por municípios. Como as regras têm detalhes e exceções,
          confira sempre o texto da lei, o regulamento do seu ente e as condições da própria ata antes de contar com
          uma adesão.
        </P>
      </Secao>

      <Secao titulo="Por que acompanhar atas vigentes">
        <Subsecoes />
      </Secao>

      <Secao titulo="Como encontrar atas no QBuscado">
        <P>
          A <L href="/atas">busca de atas</L> consulta as atas de registro de preço vigentes publicadas no PNCP.
          Digite o item que procura e, se quiser, escolha um estado. Em cada resultado, confira o órgão responsável, a
          vigência e se a ata permite adesão por outros órgãos.
        </P>
        <P>
          Se você ainda está procurando licitações para participar, veja também{" "}
          <L href="/guias/como-encontrar-licitacoes-abertas">como encontrar licitações abertas</L>.
        </P>
      </Secao>
    </>
  );
}

function Subsecoes() {
  return (
    <>
      <P>
        <strong>Para órgãos públicos:</strong> encontrar uma ata vigente do item que precisa comprar pode evitar uma
        licitação inteira, desde que a adesão seja vantajosa e permitida.
      </P>
      <P>
        <strong>Para fornecedores:</strong> as atas mostram o que cada órgão compra, em que quantidade e a que preço.
        É uma das melhores fontes de pesquisa de preço para montar uma proposta competitiva. E, se a sua empresa tem
        uma ata vigente, vale divulgá-la a outros órgãos que possam aderir.
      </P>
    </>
  );
}

export const artigo: Artigo = {
  slug: "ata-de-registro-de-preco-e-adesao",
  titulo: "Ata de registro de preço: o que é e como funciona a adesão (carona)",
  descricao:
    "O que é o Sistema de Registro de Preços, quem participa de uma ata, as condições e os limites da adesão na Lei nº 14.133/2021 e como usar atas vigentes a seu favor.",
  publicadoEm: "2026-12-18",
  ferramentas: ["/atas", "/licitacoes"],
  Conteudo,
};
