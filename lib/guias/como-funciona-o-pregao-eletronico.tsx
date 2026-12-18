import { Destaque, Item, L, Lista, P, Secao } from "@/components/artigo/Prosa";
import type { Artigo } from "./tipos";

function Conteudo() {
  return (
    <>
      <Secao titulo="O que é o pregão">
        <P>
          O pregão é a modalidade de licitação usada para comprar bens e contratar serviços comuns, aqueles que podem
          ser descritos com especificações usuais de mercado: material de escritório, medicamentos, alimentos,
          equipamentos de informática, serviços de limpeza. É, de longe, a modalidade mais usada no país, e quase
          sempre acontece de forma eletrônica, num portal de compras.
        </P>
        <P>
          O critério de julgamento do pregão é o menor preço ou o maior desconto. A Lei nº 14.133/2021 manteve o pregão
          e organizou o processo em fases, que se repetem na maioria das disputas.
        </P>
      </Secao>

      <Secao titulo="Antes da sessão">
        <Lista numerada>
          <Item>
            <strong>Publicação do edital.</strong> O órgão publica o edital no PNCP e no portal onde a disputa vai
            acontecer, com o objeto, as quantidades, as exigências de habilitação e a data da sessão. Para encontrar
            pregões abertos, veja{" "}
            <L href="/guias/como-encontrar-licitacoes-abertas">como encontrar licitações abertas</L>.
          </Item>
          <Item>
            <strong>Esclarecimentos e impugnações.</strong> Se algo no edital estiver confuso ou parecer irregular, há um
            prazo antes da sessão para pedir esclarecimentos ou impugnar o edital. O prazo está no próprio edital.
          </Item>
          <Item>
            <strong>Cadastro da proposta.</strong> As empresas cadastram a proposta inicial no portal até a abertura,
            com o preço e a descrição do que oferecem. Quando os documentos de habilitação são enviados depende do
            edital e do portal: alguns pedem já nessa etapa, outros só da empresa vencedora, depois da disputa.
          </Item>
        </Lista>
      </Secao>

      <Secao titulo="A disputa de lances">
        <P>
          Na abertura da sessão, o pregoeiro analisa as propostas e desclassifica as que não atendem ao edital. As
          demais seguem para a disputa de lances, em que as empresas reduzem o preço pelo sistema, sem saber quem são os
          concorrentes.
        </P>
        <P>A Lei nº 14.133/2021 prevê dois modos de disputa, que podem ser usados isoladamente ou combinados:</P>
        <Lista>
          <Item>
            <strong>Aberto:</strong> os lances são públicos e sucessivos, e todos veem o melhor preço do momento.
          </Item>
          <Item>
            <strong>Fechado:</strong> as propostas ficam em sigilo até a data marcada para a divulgação.
          </Item>
        </Lista>
        <P>
          Quando o critério é o menor preço ou o maior desconto, como no pregão, a lei não permite usar só o modo
          fechado. Por isso o pregão usa o modo aberto ou a combinação &quot;aberto e fechado&quot;, em que as empresas
          mais bem colocadas na etapa aberta ainda apresentam um lance final sigiloso. O edital diz qual modo será usado
          e as regras de tempo da disputa.
        </P>
        <Destaque titulo="Pequenas empresas">
          Ao fim da disputa, se uma microempresa ou empresa de pequeno porte tiver ficado até 5% acima da melhor oferta
          de uma empresa maior, ela pode dar um novo lance e cobrir a oferta. É o empate ficto, previsto na Lei
          Complementar nº 123/2006. O guia{" "}
          <L href="/guias/como-participar-da-primeira-licitacao">primeira licitação</L> explica os outros benefícios.
        </Destaque>
      </Secao>

      <Secao titulo="Depois dos lances">
        <Lista numerada>
          <Item>
            <strong>Negociação.</strong> O pregoeiro pode negociar com a empresa mais bem colocada para conseguir um
            preço ainda melhor, principalmente quando o valor está acima do estimado pelo órgão.
          </Item>
          <Item>
            <strong>Julgamento da proposta.</strong> O pregoeiro confere se o produto ou serviço oferecido atende às
            especificações e se o preço é aceitável. Pode pedir amostras ou documentos técnicos.
          </Item>
          <Item>
            <strong>Habilitação.</strong> Só então são analisados os documentos de habilitação, e em regra apenas os da
            empresa vencedora. Se ela for inabilitada, a próxima colocada é chamada.
          </Item>
          <Item>
            <strong>Recurso.</strong> Quem discordar do julgamento ou da habilitação precisa manifestar a intenção de
            recorrer imediatamente, na própria sessão, sob pena de perder o direito. Depois, tem três dias úteis para
            apresentar o recurso. Os demais participantes têm o mesmo prazo para responder, as contrarrazões.
          </Item>
          <Item>
            <strong>Adjudicação e homologação.</strong> Resolvidos os recursos, a autoridade confirma o resultado e o
            objeto é atribuído à vencedora, que é chamada para assinar o contrato ou a ata de registro de preço.
          </Item>
        </Lista>
      </Secao>

      <Secao titulo="Dicas para não perder um pregão">
        <Lista>
          <Item>Esteja conectado na hora da sessão: a disputa de lances acontece em tempo real.</Item>
          <Item>
            Defina antes o seu preço mínimo, com todos os custos e impostos, para não entrar numa guerra de lances que
            dá prejuízo.
          </Item>
          <Item>
            Acompanhe as mensagens do pregoeiro no portal: os pedidos de documentos e os prazos são comunicados por
            ali.
          </Item>
          <Item>
            Mesmo sem ficar em primeiro lugar, acompanhe até o fim. Desclassificações e inabilitações são comuns.
          </Item>
        </Lista>
        <P>
          Para ver as licitações abertas por modalidade, use o filtro de modalidade na{" "}
          <L href="/licitacoes">busca de licitações</L>.
        </P>
      </Secao>
    </>
  );
}

export const artigo: Artigo = {
  slug: "como-funciona-o-pregao-eletronico",
  titulo: "Como funciona o pregão eletrônico, passo a passo",
  descricao:
    "As fases do pregão na Lei nº 14.133/2021: edital, proposta, disputa de lances nos modos aberto e fechado, negociação, habilitação, prazos de recurso e homologação.",
  publicadoEm: "2026-12-18",
  ferramentas: ["/licitacoes"],
  Conteudo,
};
