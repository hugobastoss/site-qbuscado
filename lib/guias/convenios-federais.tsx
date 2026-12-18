import { Destaque, Item, L, Lista, P, Secao } from "@/components/artigo/Prosa";
import type { Artigo } from "./tipos";

function Conteudo() {
  return (
    <>
      <Secao titulo="O que é um convênio">
        <P>
          Boa parte das obras e dos projetos feitos por estados e municípios é paga, total ou parcialmente, com
          dinheiro do governo federal. Uma das formas de fazer esse repasse é o convênio: um acordo entre um órgão
          federal e um estado, um município ou uma entidade sem fins lucrativos para executar um projeto de interesse
          comum, como a reforma de uma escola, a compra de uma ambulância ou um programa social.
        </P>
        <P>Os convênios fazem parte das chamadas transferências voluntárias, que dependem de um acordo entre as partes.</P>
      </Secao>

      <Secao titulo="Quem é quem num convênio">
        <Lista>
          <Item>
            <strong>Concedente:</strong> o órgão federal que repassa o dinheiro e acompanha a execução física e
            financeira.
          </Item>
          <Item>
            <strong>Convenente:</strong> quem recebe o dinheiro e executa o projeto, como uma prefeitura, um governo
            estadual ou uma entidade.
          </Item>
          <Item>
            <strong>Plano de trabalho:</strong> o documento que descreve o que será feito, as metas, as etapas, o
            orçamento e o cronograma de desembolso. Mudanças durante a execução precisam ser aprovadas pelo
            concedente.
          </Item>
          <Item>
            <strong>Contrapartida:</strong> a parte do valor que fica por conta do convenente, prevista no plano de
            trabalho. Os percentuais seguem a Lei de Diretrizes Orçamentárias.
          </Item>
        </Lista>
      </Secao>

      <Secao titulo="O caminho do dinheiro">
        <Lista numerada>
          <Item>
            <strong>Proposta e celebração.</strong> O convenente apresenta a proposta e o plano de trabalho. Aprovados,
            o convênio é assinado, com valor e vigência definidos.
          </Item>
          <Item>
            <strong>Liberação em parcelas.</strong> O dinheiro costuma ser liberado em etapas, conforme o cronograma e o
            andamento do projeto. Por isso o valor liberado pode ser bem menor que o valor do convênio.
          </Item>
          <Item>
            <strong>Execução.</strong> O convenente contrata as empresas que vão executar o projeto, em geral por
            licitação, e acompanha as obras ou serviços.
          </Item>
          <Item>
            <strong>Prestação de contas.</strong> Ao final, o convenente comprova como o dinheiro foi usado e se as
            metas foram cumpridas. Se a prestação de contas não for aprovada, o dinheiro pode ter de ser devolvido.
          </Item>
        </Lista>
        <P>
          No governo federal, os convênios são operados no Transferegov.br, a plataforma que substituiu o antigo Siconv
          e a Plataforma +Brasil. Os dados são publicados no Portal da Transparência.
        </P>
      </Secao>

      <Secao titulo="Como acompanhar os convênios da sua cidade">
        <P>
          A <L href="/convenios">consulta de convênios</L> do QBuscado busca no Portal da Transparência. Escolha o
          estado e o município, ou digite o nome do convenente como ele aparece no cadastro (por exemplo,
          &quot;MUNICIPIO DE MANAUS&quot;). Para cada convênio, você vê o objeto, o valor, quanto já foi liberado e a
          vigência.
        </P>
        <P>Alguns pontos que valem uma olhada:</P>
        <Lista>
          <Item>
            <strong>Vigência perto do fim com pouco dinheiro liberado:</strong> pode indicar um projeto atrasado.
          </Item>
          <Item>
            <strong>Valor todo liberado:</strong> a obra ou o serviço deveria estar pronto, ou perto disso. Dá para
            conferir no local.
          </Item>
          <Item>
            <strong>Quem executou:</strong> as empresas contratadas pela prefeitura com o dinheiro do convênio podem ser
            conferidas na <L href="/cnpj">consulta de CNPJ</L>.
          </Item>
        </Lista>
        <Destaque titulo="Convênio, emenda e transferência especial">
          Muitos convênios nascem de emendas parlamentares, que indicam o dinheiro para um projeto num município. Já as
          transferências especiais, as &quot;emendas PIX&quot;, vão direto para o caixa do ente, sem convênio. Veja{" "}
          <L href="/guias/como-acompanhar-emendas-parlamentares">como acompanhar emendas parlamentares</L>.
        </Destaque>
      </Secao>
    </>
  );
}

export const artigo: Artigo = {
  slug: "convenios-federais",
  titulo: "Convênios federais: como acompanhar o dinheiro repassado à sua cidade",
  descricao:
    "O que é um convênio, o papel do concedente e do convenente, plano de trabalho, contrapartida, liberação em parcelas, prestação de contas e como acompanhar os repasses.",
  publicadoEm: "2026-12-18",
  ferramentas: ["/convenios", "/emendas", "/cnpj"],
  Conteudo,
};
