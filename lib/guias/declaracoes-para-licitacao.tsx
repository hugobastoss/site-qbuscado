import { Destaque, Item, L, Lista, P, Secao } from "@/components/artigo/Prosa";
import type { Artigo } from "./tipos";

function Conteudo() {
  return (
    <>
      <Secao titulo="Para que servem">
        <P>
          Nas licitações, a empresa não comprova tudo com certidões. Uma parte das exigências é cumprida por declarações:
          documentos assinados em que a própria empresa afirma, sob as penas da lei, que atende a uma condição. Elas
          deixam a análise mais rápida, e quem declara responde pela veracidade do que assinou.
        </P>
        <P>
          A lista de declarações muda de edital para edital. Ela costuma estar na seção de habilitação ou num anexo com
          os modelos. Por isso, o primeiro passo é sempre ler o edital.
        </P>
      </Secao>

      <Secao titulo="As que a Lei nº 14.133/2021 prevê">
        <Lista>
          <Item>
            <strong>Cumprimento dos requisitos de habilitação</strong> (art. 63, I): a empresa afirma que atende a todas
            as exigências de habilitação do edital.
          </Item>
          <Item>
            <strong>Reserva de cargos</strong> (art. 63, IV): a empresa afirma que cumpre a cota de vagas para pessoa
            com deficiência e reabilitado da Previdência. Pela Lei nº 8.213/1991, a cota vale para empresas com 100 ou
            mais empregados.
          </Item>
          <Item>
            <strong>Custos trabalhistas na proposta</strong> (art. 63, § 1º): a proposta econômica cobre todos os
            direitos trabalhistas. O edital deve exigir essa declaração sob pena de desclassificação.
          </Item>
          <Item>
            <strong>Não emprego de menor</strong> (art. 68, VI): a empresa cumpre a proibição de trabalho noturno,
            perigoso ou insalubre para menores de 18 anos e de qualquer trabalho para menores de 16, salvo como
            aprendiz a partir dos 14.
          </Item>
          <Item>
            <strong>Limite de contratos da ME e EPP</strong> (art. 4º, § 2º): para usar os benefícios de pequena
            empresa, ela declara que, no ano, ainda não assinou contratos com o poder público que somem mais que o
            limite de receita da EPP.
          </Item>
          <Item>
            <strong>Conhecimento das condições locais</strong> (art. 63, §§ 2º e 3º): quando o edital prevê vistoria,
            ela pode ser substituída por uma declaração do responsável técnico de que conhece as condições do local.
          </Item>
          <Item>
            <strong>Programa de integridade</strong> (art. 25, § 4º): nas contratações de grande vulto, o vencedor
            precisa implantar um programa de integridade em até 6 meses depois de assinar o contrato.
          </Item>
        </Lista>
      </Secao>

      <Secao titulo="As que os editais costumam acrescentar">
        <Lista>
          <Item>
            <strong>Elaboração independente de proposta:</strong> a proposta foi feita sem combinação com outros
            participantes.
          </Item>
          <Item>
            <strong>Inexistência de fatos impeditivos:</strong> não há nada, nem mesmo surgido depois, que impeça a
            habilitação.
          </Item>
          <Item>
            <strong>Não utilização de trabalho degradante ou forçado</strong>, com base nos arts. 1º e 5º da
            Constituição.
          </Item>
          <Item>
            <strong>Ausência de vínculo e de parentesco</strong> com quem dirige o órgão ou atua na licitação, que a lei
            trata como impedimento no art. 14, IV.
          </Item>
          <Item>
            <strong>Ciência e concordância com o edital</strong> e <strong>carta de credenciamento</strong>, que
            autoriza uma pessoa a representar a empresa na sessão.
          </Item>
        </Lista>
      </Secao>

      <Secao titulo="Como enviar">
        <P>
          No pregão eletrônico, várias declarações são feitas no próprio sistema de compras: o fornecedor marca as
          opções na hora de cadastrar a proposta. As que o edital pede em arquivo vão anexadas com os documentos de
          habilitação, normalmente em PDF.
        </P>
        <P>
          Quem assina é o representante legal da empresa ou um procurador com poderes para isso. Alguns editais aceitam
          assinatura à mão digitalizada; outros pedem assinatura digital, com certificado ICP-Brasil ou pelo gov.br.
        </P>
        <Destaque titulo="Declaração falsa é infração">
          Apresentar declaração falsa na licitação ou no contrato é infração prevista no art. 155, VIII, da Lei nº
          14.133/2021. Ela pode levar a multa, impedimento de licitar ou declaração de inidoneidade, e ainda pode ser
          crime. Antes de assinar, confira se cada afirmação é verdadeira para a sua empresa.
        </Destaque>
      </Secao>

      <Secao titulo="Cuidados antes de assinar">
        <Lista>
          <Item>Se o edital trouxer modelo próprio, use o texto dele.</Item>
          <Item>Confira órgão, modalidade e número da licitação em todas as páginas.</Item>
          <Item>
            Marque a declaração de ME ou EPP só se a empresa tiver esse porte. Veja{" "}
            <L href="/guias/me-epp-e-mei-em-licitacoes">os benefícios e os limites da LC 123</L>.
          </Item>
          <Item>
            Junte as certidões que o edital pede: elas não são substituídas por declaração. Veja{" "}
            <L href="/guias/certidoes-para-licitacao">quais certidões costumam ser exigidas</L>.
          </Item>
        </Lista>
        <P>
          O <L href="/declaracoes">gerador de declarações do QBuscado</L> monta esses documentos com os dados da sua
          empresa e da licitação, com a base legal de cada um, e entrega tudo em Word ou PDF. Os dados ficam no seu
          navegador.
        </P>
      </Secao>
    </>
  );
}

export const artigo: Artigo = {
  slug: "declaracoes-para-licitacao",
  titulo: "Declarações para licitação: quais são e como preencher",
  descricao:
    "As declarações que a Lei 14.133/2021 exige e as que os editais costumam acrescentar, como enviar, quem assina e os cuidados para não fazer uma declaração falsa.",
  publicadoEm: "2026-12-18",
  ferramentas: ["/declaracoes", "/licitacoes"],
  Conteudo,
};
