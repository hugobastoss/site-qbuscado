import { Destaque, Item, L, Lista, P, Secao } from "@/components/artigo/Prosa";
import type { Artigo } from "./tipos";

function Conteudo() {
  return (
    <>
      <Secao titulo="Quem tem direito">
        <P>
          A Lei Complementar nº 123/2006, o Estatuto da Microempresa e da Empresa de Pequeno Porte, garante tratamento
          diferenciado a pequenos negócios nas compras públicas. O enquadramento depende da receita bruta anual:
        </P>
        <Lista>
          <Item>
            <strong>Microempresa (ME):</strong> receita bruta de até R$ 360 mil por ano.
          </Item>
          <Item>
            <strong>Empresa de pequeno porte (EPP):</strong> receita bruta acima de R$ 360 mil e até R$ 4,8 milhões por
            ano.
          </Item>
          <Item>
            <strong>Microempreendedor individual (MEI):</strong> uma modalidade de microempresa, com limite de receita
            próprio. Pela Lei Complementar nº 238/2026, esse limite sobe para R$ 110 mil em 2027 e para R$ 140 mil a
            partir de 2028.
          </Item>
        </Lista>
        <P>
          Ser ME ou EPP depende da receita, não de ser optante pelo Simples Nacional. São coisas diferentes, embora
          costumem andar juntas.
        </P>
      </Secao>

      <Secao titulo="Os benefícios">
        <Lista numerada>
          <Item>
            <strong>Prazo para regularizar certidões.</strong> A regularidade fiscal e trabalhista só é exigida para
            assinar o contrato. Se a empresa vencer com alguma pendência, tem 5 dias úteis, prorrogáveis por igual
            período, para resolver (arts. 42 e 43).
          </Item>
          <Item>
            <strong>Empate ficto.</strong> Se a proposta da ME ou EPP ficar até 10% acima da melhor proposta de uma
            empresa grande, a lei considera empate, e a pequena pode cobrir a oferta. No pregão, essa margem é de 5%
            (arts. 44 e 45).
          </Item>
          <Item>
            <strong>Licitação exclusiva.</strong> Itens de menor valor devem ser disputados só entre ME e EPP (art. 48,
            I). Até 31 de dezembro de 2026, o limite é de R$ 80 mil por item.
          </Item>
          <Item>
            <strong>Cota reservada.</strong> Na compra de bens divisíveis, o órgão deve reservar uma cota de até 25% do
            objeto para ME e EPP (art. 48, III).
          </Item>
          <Item>
            <strong>Subcontratação.</strong> Em obras e serviços, o edital pode exigir que parte do contrato seja
            subcontratada com ME ou EPP (art. 48, II).
          </Item>
          <Item>
            <strong>Prioridade local.</strong> O órgão pode dar prioridade a ME e EPP sediadas no local ou na região,
            até o limite de 10% do melhor preço válido (art. 48, § 3º).
          </Item>
        </Lista>
      </Secao>

      <Secao titulo="O que muda em 2027">
        <P>
          A Lei Complementar nº 238, de 21 de outubro de 2026, alterou o art. 48 da LC 123. As mudanças valem a partir
          de 1º de janeiro de 2027:
        </P>
        <Lista>
          <Item>
            <strong>Novo limite da licitação exclusiva.</strong> Em vez dos R$ 80 mil fixos, o limite passa a ser o
            mesmo da dispensa de licitação para obras, serviços de engenharia e manutenção de veículos (art. 75, I, da
            Lei nº 14.133/2021). Esse valor é atualizado todo ano: em 2026, é de R$ 130.984,20.
          </Item>
          <Item>
            <strong>Licitação só para MEI.</strong> O órgão passa a poder fazer licitações exclusivas para
            microempreendedores individuais, em itens de até metade do limite de dispensa para compras e outros serviços
            (art. 75, II, da Lei nº 14.133/2021). Em 2026, esse limite de dispensa é de R$ 65.492,11.
          </Item>
        </Lista>
        <P>
          Os valores de 2027 saem por decreto no início do ano. Para entender esses limites, veja{" "}
          <L href="/guias/dispensa-de-licitacao">dispensa de licitação</L>.
        </P>
      </Secao>

      <Secao titulo="Quando os benefícios não se aplicam">
        <Lista>
          <Item>
            <strong>Contratações grandes:</strong> pela Lei nº 14.133/2021 (art. 4º), os benefícios não valem para itens
            de compras e serviços com valor estimado acima do limite da EPP (R$ 4,8 milhões), nem para licitações de
            obras e serviços de engenharia acima desse valor.
          </Item>
          <Item>
            <strong>Quem já contratou muito no ano:</strong> a empresa que, no mesmo ano, já assinou contratos com a
            Administração que somam mais que esse limite perde os benefícios. O órgão pede uma declaração sobre isso.
          </Item>
          <Item>
            <strong>Falta de concorrência ou desvantagem:</strong> a licitação exclusiva e a cota não são obrigatórias
            quando não há pelo menos 3 fornecedores pequenos competitivos na região, ou quando o tratamento diferenciado
            não for vantajoso para a Administração (LC 123, art. 49).
          </Item>
        </Lista>
        <Destaque titulo="Declaração falsa sai caro">
          Declarar-se ME ou EPP sem cumprir os requisitos, para aproveitar os benefícios, pode levar a sanções como o
          impedimento de licitar. Confira o enquadramento com o contador antes de declarar.
        </Destaque>
      </Secao>

      <Secao titulo="Como aproveitar">
        <Lista>
          <Item>Mantenha o porte da empresa atualizado na Receita Federal e nos cadastros de fornecedores.</Item>
          <Item>
            Leia o edital procurando as expressões &quot;exclusivo para ME/EPP&quot; e &quot;cota reservada&quot;: são
            as disputas com menos concorrentes grandes.
          </Item>
          <Item>
            Use a <L href="/licitacoes">busca de licitações</L> para encontrar oportunidades e a{" "}
            <L href="/cnpj">consulta de CNPJ</L> para conferir se um concorrente é mesmo optante pelo Simples ou MEI.
          </Item>
        </Lista>
        <P>
          Se é a sua primeira disputa, comece por{" "}
          <L href="/guias/como-participar-da-primeira-licitacao">como participar da primeira licitação</L>.
        </P>
      </Secao>
    </>
  );
}

export const artigo: Artigo = {
  slug: "me-epp-e-mei-em-licitacoes",
  titulo: "Microempresas, EPP e MEI em licitações: os benefícios da lei",
  descricao:
    "Quem tem direito ao tratamento diferenciado, como funcionam o empate ficto, a licitação exclusiva e a cota reservada, o que muda em 2027 com a LC 238/2026 e quando os benefícios não se aplicam.",
  publicadoEm: "2026-12-18",
  ferramentas: ["/licitacoes", "/cnpj"],
  Conteudo,
};
