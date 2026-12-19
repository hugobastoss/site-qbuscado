import { Destaque, Item, L, Lista, P, Secao } from "@/components/artigo/Prosa";
import type { Artigo } from "./tipos";

function Conteudo() {
  return (
    <>
      <Secao titulo="As cinco modalidades da Lei 14.133">
        <P>
          Modalidade é o tipo de procedimento que o órgão usa para escolher quem vai contratar. A Lei nº 14.133/2021
          prevê cinco (art. 28): pregão, concorrência, concurso, leilão e diálogo competitivo. É proibido criar outras
          ou combinar essas entre si. A tomada de preços e o convite, da lei antiga, deixaram de existir.
        </P>
        <P>
          A escolha não depende mais do valor, como acontecia antes. Ela depende do que está sendo contratado: um bem
          comum, uma obra, um trabalho artístico, a venda de um bem público ou uma solução que o órgão ainda não sabe
          especificar.
        </P>
      </Secao>

      <Secao titulo="Pregão">
        <P>
          É a modalidade obrigatória para comprar bens e contratar serviços comuns, ou seja, aqueles que podem ser
          descritos no edital por especificações usuais de mercado (art. 6º, XLI, e art. 29). É a mais frequente, quase
          sempre eletrônica, e o vencedor é escolhido pelo menor preço ou pelo maior desconto.
        </P>
        <P>
          O pregão não pode ser usado para serviços técnicos especializados de natureza predominantemente intelectual,
          nem para obras e serviços de engenharia, com exceção dos serviços comuns de engenharia. O passo a passo da
          disputa está no guia <L href="/guias/como-funciona-o-pregao-eletronico">como funciona o pregão eletrônico</L>.
        </P>
      </Secao>

      <Secao titulo="Concorrência">
        <P>
          Serve para bens e serviços especiais e para obras e serviços de engenharia, comuns ou especiais (art. 6º,
          XXXVIII). Segue o mesmo rito do pregão, com a disputa de preços antes da habilitação, mas aceita mais
          critérios de julgamento: menor preço, maior desconto, melhor técnica ou conteúdo artístico, técnica e preço e
          maior retorno econômico.
        </P>
      </Secao>

      <Secao titulo="Concurso">
        <P>
          Usado para escolher um trabalho técnico, científico ou artístico, como um projeto de arquitetura ou uma obra
          de arte. O vencedor é escolhido pela melhor técnica ou conteúdo artístico e recebe um prêmio ou uma
          remuneração definida no edital (art. 6º, XXXIX).
        </P>
      </Secao>

      <Secao titulo="Leilão">
        <P>
          É o caminho inverso: o governo vende. Serve para alienar imóveis e bens móveis inservíveis ou apreendidos,
          como veículos e equipamentos, para quem oferecer o maior lance (art. 6º, XL). Para empresas, o leilão é uma
          oportunidade de compra, não de venda.
        </P>
      </Secao>

      <Secao titulo="Diálogo competitivo">
        <P>
          É a novidade da lei. Cabe quando o órgão precisa de uma solução com inovação técnica ou tecnológica, ou quando
          não consegue definir sozinho as especificações (art. 32). Primeiro, o órgão pré-seleciona interessados e
          conversa com eles para desenvolver as alternativas; só depois abre a fase de propostas. Os prazos são longos:
          no mínimo 25 dias úteis para manifestar interesse e 60 dias úteis para apresentar as propostas. Na prática,
          ainda é pouco usado.
        </P>
      </Secao>

      <Secao titulo="Critérios de julgamento">
        <P>Além da modalidade, o edital define como as propostas serão comparadas. São seis critérios (art. 33):</P>
        <Lista>
          <Item>
            <strong>Menor preço:</strong> vence a proposta mais barata que atenda ao edital. É o mais comum.
          </Item>
          <Item>
            <strong>Maior desconto:</strong> vence quem der o maior percentual de desconto sobre um preço de referência,
            como uma tabela de preços.
          </Item>
          <Item>
            <strong>Melhor técnica ou conteúdo artístico:</strong> só a qualidade técnica ou artística é avaliada, com o
            valor do prêmio ou da remuneração já fixado no edital.
          </Item>
          <Item>
            <strong>Técnica e preço:</strong> a proposta técnica e o preço recebem notas com pesos, e a técnica pode
            valer no máximo 70%. É usado quando a qualidade técnica faz diferença, como em serviços intelectuais e de
            tecnologia (art. 36).
          </Item>
          <Item>
            <strong>Maior lance:</strong> exclusivo do leilão.
          </Item>
          <Item>
            <strong>Maior retorno econômico:</strong> usado só em contratos de eficiência, em que a empresa é paga com
            um percentual da economia que gerar para o órgão (art. 39).
          </Item>
        </Lista>
      </Secao>

      <Secao titulo="O que não é modalidade">
        <P>
          Nem toda contratação pública passa por uma das cinco modalidades. A{" "}
          <L href="/guias/dispensa-de-licitacao">dispensa e a inexigibilidade</L> são contratações diretas, sem
          licitação completa. Já o credenciamento, a pré-qualificação, o procedimento de manifestação de interesse, o
          sistema de registro de preços e o registro cadastral são procedimentos auxiliares (art. 28, § 1º, e art. 78):
          apoiam as licitações, mas não são modalidades. O mais conhecido deles é o{" "}
          <L href="/guias/ata-de-registro-de-preco-e-adesao">registro de preços, com as atas e a adesão</L>.
        </P>
        <Destaque titulo="Como saber a modalidade de uma licitação">
          A modalidade e o critério de julgamento aparecem no aviso e na primeira página do edital. Na{" "}
          <L href="/licitacoes">busca de licitações</L> do QBuscado, o filtro de modalidade mostra só os pregões, só as
          concorrências ou só as dispensas, por exemplo.
        </Destaque>
      </Secao>
    </>
  );
}

export const artigo: Artigo = {
  slug: "modalidades-de-licitacao",
  titulo: "Modalidades de licitação e critérios de julgamento na Lei 14.133",
  descricao:
    "Quando se usa pregão, concorrência, concurso, leilão e diálogo competitivo, os seis critérios de julgamento (do menor preço ao maior retorno econômico) e o que é contratação direta ou procedimento auxiliar.",
  publicadoEm: "2026-12-19",
  ferramentas: ["/licitacoes", "/atas"],
  Conteudo,
};
