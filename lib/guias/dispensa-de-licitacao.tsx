import { Destaque, Item, L, Lista, P, Secao } from "@/components/artigo/Prosa";
import type { Artigo } from "./tipos";

function Conteudo() {
  return (
    <>
      <Secao titulo="Quando o governo pode contratar sem licitação">
        <P>
          A regra é que o governo licite. Mas a lei prevê casos em que a contratação pode ser feita diretamente, sem uma
          licitação completa. São as contratações diretas, de dois tipos:
        </P>
        <Lista>
          <Item>
            <strong>Inexigibilidade:</strong> quando a competição é inviável, por exemplo porque só existe um
            fornecedor capaz de atender, ou porque o serviço depende de um profissional de notória especialização.
          </Item>
          <Item>
            <strong>Dispensa:</strong> quando a competição seria possível, mas a lei permite dispensar a licitação, em
            situações listadas no art. 75 da Lei nº 14.133/2021. As mais comuns são as dispensas por valor baixo e as
            de emergência.
          </Item>
        </Lista>
        <P>
          Contratação direta não quer dizer contratação sem regras. O órgão precisa montar um processo com a demanda,
          a estimativa de preço, a justificativa da escolha do fornecedor e do preço, a comprovação de que o
          contratado tem as condições mínimas de habilitação e a autorização da autoridade competente.
        </P>
      </Secao>

      <Secao titulo="Dispensa por valor">
        <P>A Lei nº 14.133/2021 permite dispensar a licitação em compras de valor baixo, com dois limites:</P>
        <Lista>
          <Item>um para obras, serviços de engenharia e manutenção de veículos;</Item>
          <Item>outro, menor, para os demais serviços e compras.</Item>
        </Lista>
        <P>
          Esses valores são atualizados todo 1º de janeiro, pelo IPCA-E, e publicados no PNCP. Em 2026, pelo Decreto nº
          12.807/2025, os limites são de R$ 130.984,20 para obras, serviços de engenharia e manutenção de veículos, e
          de R$ 65.492,11 para os demais serviços e compras. Os limites consideram o que o órgão gasta com objetos da
          mesma natureza ao longo do ano, para evitar que uma compra grande seja dividida em várias pequenas.
        </P>
      </Secao>

      <Secao titulo="A dispensa com disputa: uma oportunidade para pequenas empresas">
        <P>
          A lei determina que as dispensas por valor sejam, preferencialmente, precedidas de um aviso publicado em site
          oficial por pelo menos três dias úteis, para receber propostas de qualquer interessado e escolher a mais
          vantajosa. Na prática, muitos órgãos fazem essa disputa de forma eletrônica, nos portais de compras, com
          lances parecidos com os de um pregão, só que mais rápida e com menos exigências.
        </P>
        <P>
          Para empresas que estão começando a vender para o governo, as dispensas com disputa são uma ótima porta de
          entrada: valores menores, prazos curtos, concorrência muitas vezes menor e a chance de conseguir os primeiros
          atestados de capacidade técnica.
        </P>
        <Destaque titulo="Fique de olho no prazo">
          O aviso de uma dispensa fica aberto por poucos dias úteis. Quem procura essas oportunidades precisa repetir a
          busca com frequência.
        </Destaque>
      </Secao>

      <Secao titulo="Dispensa emergencial">
        <P>
          Em situações de emergência ou calamidade, quando a demora de uma licitação pode causar prejuízo ou
          comprometer a segurança de pessoas, obras, serviços ou bens, o órgão pode contratar diretamente. A lei limita
          esse tipo de contrato a um ano e proíbe a prorrogação e a recontratação da mesma empresa com base na mesma
          emergência. Contratações emergenciais costumam ser acompanhadas de perto pelos órgãos de controle.
        </P>
      </Secao>

      <Secao titulo="Como encontrar dispensas e acompanhar contratações diretas">
        <P>
          As contratações diretas também são publicadas no PNCP. Na <L href="/licitacoes">busca de licitações</L> do
          QBuscado, use o filtro de modalidade para encontrar os avisos de dispensa abertos a propostas, e o de valor
          para focar nas contratações menores.
        </P>
        <P>
          Para quem acompanha o dinheiro público, vale observar padrões: a mesma empresa vencendo muitas dispensas no
          mesmo órgão, compras parecidas feitas em sequência logo abaixo do limite ou emergências que se repetem todo
          ano. Para conferir quem é a empresa contratada, use o roteiro{" "}
          <L href="/guias/como-checar-um-fornecedor">como checar um fornecedor</L>.
        </P>
      </Secao>
    </>
  );
}

export const artigo: Artigo = {
  slug: "dispensa-de-licitacao",
  titulo: "Dispensa de licitação: o que é e como vender por dispensa",
  descricao:
    "A diferença entre dispensa e inexigibilidade, os limites de valor atualizados para 2026, a dispensa com disputa eletrônica e as regras da contratação emergencial.",
  publicadoEm: "2026-12-18",
  ferramentas: ["/licitacoes", "/cnpj"],
  Conteudo,
};
