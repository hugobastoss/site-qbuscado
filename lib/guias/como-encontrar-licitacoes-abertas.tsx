import { Destaque, Item, L, Lista, P, Secao } from "@/components/artigo/Prosa";
import type { Artigo } from "./tipos";

function Conteudo() {
  return (
    <>
      <Secao titulo="Onde as licitações são publicadas">
        <P>
          Desde a Nova Lei de Licitações (Lei nº 14.133/2021), as contratações públicas de todo o país passaram a ser
          divulgadas num portal único: o PNCP, Portal Nacional de Contratações Públicas. Órgãos federais, estaduais e
          municipais publicam ali os editais, os avisos de contratação direta, as atas de registro de preço e os
          contratos.
        </P>
        <P>
          A disputa em si, porém, continua acontecendo em vários portais de compras diferentes, como o Compras.gov.br,
          usado pelo governo federal, e plataformas privadas contratadas por estados e municípios. O PNCP funciona como
          uma vitrine que reúne tudo e aponta para o portal onde a licitação acontece. É por isso que ele é o melhor
          ponto de partida para quem procura oportunidades.
        </P>
      </Secao>

      <Secao titulo="Monte uma rotina de busca">
        <P>
          Quem vende para o governo raramente encontra boas oportunidades por acaso. O que funciona é uma rotina: as
          mesmas buscas, feitas com frequência, para pegar os editais logo que são publicados e ter tempo de preparar a
          proposta.
        </P>
        <Lista numerada>
          <Item>
            <strong>Defina onde você consegue atender.</strong> Se a sua empresa entrega só na sua região, filtre por
            estado e município. Se atende o país todo, deixe o estado em aberto e use outros filtros.
          </Item>
          <Item>
            <strong>Liste as palavras que os órgãos usam.</strong> O objeto de uma licitação é escrito por quem compra,
            não por quem vende. &quot;Material de limpeza&quot;, &quot;produtos de higienização&quot; e
            &quot;saneantes&quot; podem descrever a mesma compra. Faça uma busca para cada variação.
          </Item>
          <Item>
            <strong>Filtre pelo que ainda está aberto.</strong> Use o período e a situação para ver só as licitações
            que ainda recebem propostas, e confira a data de encerramento de cada uma.
          </Item>
          <Item>
            <strong>Use a faixa de valor.</strong> Licitações muito pequenas podem não compensar o custo de participar;
            muito grandes podem exigir uma capacidade que a empresa ainda não tem.
          </Item>
          <Item>
            <strong>Repita as buscas com frequência.</strong> Os prazos entre a publicação e a disputa podem ser curtos,
            principalmente no pregão.
          </Item>
        </Lista>
        <P>
          No QBuscado, a <L href="/licitacoes">busca de licitações</L> faz essas consultas no PNCP com todos esses
          filtros, e guarda as suas pesquisas anteriores para você repetir com um clique.
        </P>
      </Secao>

      <Secao titulo="Entenda as modalidades">
        <P>A modalidade diz como a disputa vai acontecer. Pela Lei nº 14.133/2021, as modalidades são:</P>
        <Lista>
          <Item>
            <strong>Pregão:</strong> para bens e serviços comuns, aqueles que podem ser descritos com especificações
            usuais de mercado. É a modalidade mais frequente, geralmente eletrônica, com disputa por lances.
          </Item>
          <Item>
            <strong>Concorrência:</strong> para obras, serviços especiais de engenharia e contratações que não se
            encaixam no pregão.
          </Item>
          <Item>
            <strong>Concurso:</strong> para escolher um trabalho técnico, científico ou artístico, com prêmio ou
            remuneração ao vencedor.
          </Item>
          <Item>
            <strong>Leilão:</strong> para a venda de bens do governo.
          </Item>
          <Item>
            <strong>Diálogo competitivo:</strong> para contratações inovadoras, em que o órgão conversa com as empresas
            antes de definir a solução.
          </Item>
        </Lista>
        <P>
          Além das licitações, o PNCP também publica as contratações diretas, por dispensa ou inexigibilidade. Em
          algumas dispensas, principalmente as de menor valor, o órgão divulga um aviso e recebe propostas de qualquer
          interessado, o que também pode ser uma oportunidade.
        </P>
      </Secao>

      <Secao titulo="Achei uma licitação. E agora?">
        <Lista numerada>
          <Item>
            <strong>Leia o edital inteiro.</strong> Ele traz o objeto detalhado, as quantidades, o local de entrega, os
            documentos de habilitação exigidos e as datas. Os anexos, como o termo de referência, costumam ter as
            especificações técnicas.
          </Item>
          <Item>
            <strong>Confira se a sua empresa consegue cumprir tudo.</strong> Prazo de entrega, quantidade mínima,
            atestados de capacidade técnica e certidões. Uma exigência que você não atende elimina a proposta, mesmo
            com o menor preço.
          </Item>
          <Item>
            <strong>Cadastre-se no portal da disputa.</strong> A proposta é enviada no portal de compras indicado na
            licitação, e muitos exigem cadastro prévio.
          </Item>
          <Item>
            <strong>Anote os prazos.</strong> Data de abertura, prazo para pedir esclarecimentos e para impugnar o
            edital.
          </Item>
        </Lista>
        <Destaque titulo="Antes da primeira disputa">
          Se a sua empresa nunca participou de uma licitação, veja o guia{" "}
          <L href="/guias/como-participar-da-primeira-licitacao">
            o que sua empresa precisa antes de participar da primeira licitação
          </L>
          .
        </Destaque>
      </Secao>

      <Secao titulo="Não descarte as atas de registro de preço">
        <P>
          Nem toda venda ao governo passa por uma licitação nova. Muitos órgãos compram por meio de atas de registro de
          preço já existentes, e outros órgãos podem aderir a elas. Acompanhar as atas vigentes mostra quais itens estão
          sendo comprados, por quem e a que preço, uma informação valiosa para definir a sua proposta. A{" "}
          <L href="/atas">busca de atas</L> do QBuscado mostra as atas vigentes publicadas no PNCP. O guia sobre{" "}
          <L href="/guias/ata-de-registro-de-preco-e-adesao">ata de registro de preço e adesão</L> explica como elas
          funcionam.
        </P>
      </Secao>
    </>
  );
}

export const artigo: Artigo = {
  slug: "como-encontrar-licitacoes-abertas",
  titulo: "Como encontrar licitações abertas para a sua empresa",
  descricao:
    "Onde as licitações são publicadas, como montar uma rotina de busca no PNCP, o que significa cada modalidade e o que fazer depois de achar uma oportunidade.",
  publicadoEm: "2026-12-18",
  ferramentas: ["/licitacoes", "/atas"],
  Conteudo,
};
