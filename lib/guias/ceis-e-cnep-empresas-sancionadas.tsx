import { Destaque, Item, L, Lista, P, Secao } from "@/components/artigo/Prosa";
import type { Artigo } from "./tipos";

function Conteudo() {
  return (
    <>
      <Secao titulo="O que são o CEIS e o CNEP">
        <P>
          Quando uma empresa é punida por irregularidades numa licitação ou num contrato público, a punição precisa
          ser registrada para que outros órgãos fiquem sabendo. Para isso existem dois cadastros nacionais, mantidos
          pela Controladoria-Geral da União (CGU) e publicados no Portal da Transparência:
        </P>
        <Lista>
          <Item>
            <strong>CEIS (Cadastro Nacional de Empresas Inidôneas e Suspensas):</strong> reúne as sanções que
            restringem a participação em licitações e a contratação com o poder público, como o impedimento de licitar e
            a declaração de inidoneidade.
          </Item>
          <Item>
            <strong>CNEP (Cadastro Nacional de Empresas Punidas):</strong> reúne as sanções aplicadas com base na Lei
            Anticorrupção (Lei nº 12.846/2013), que pune empresas por atos contra a administração pública, como
            fraudar uma licitação ou oferecer vantagem a um agente público.
          </Item>
        </Lista>
        <P>
          Os registros são feitos pelos órgãos de todas as esferas, federal, estadual e municipal, por isso os
          cadastros servem de referência nacional.
        </P>
      </Secao>

      <Secao titulo="As sanções da Nova Lei de Licitações">
        <P>A Lei nº 14.133/2021 prevê quatro sanções para quem comete infrações em licitações e contratos:</P>
        <Lista>
          <Item>
            <strong>Advertência:</strong> para infrações leves. Não impede a empresa de contratar.
          </Item>
          <Item>
            <strong>Multa:</strong> calculada sobre o valor do contrato, e pode ser aplicada junto com as outras
            sanções.
          </Item>
          <Item>
            <strong>Impedimento de licitar e contratar:</strong> por até três anos, e vale no âmbito da administração do
            ente que aplicou a sanção. Uma empresa impedida por um município, por exemplo, continua podendo contratar
            com outros entes.
          </Item>
          <Item>
            <strong>Declaração de inidoneidade:</strong> para as infrações mais graves, de três a seis anos, e vale para
            a administração pública de todos os entes, em todo o país.
          </Item>
        </Lista>
        <Destaque titulo="Abrangência é tudo">
          Duas empresas no CEIS podem estar em situações bem diferentes. Uma pode estar impedida só perante um órgão
          municipal; outra, proibida de contratar com qualquer órgão do país. Por isso, ao consultar, olhe sempre quem
          aplicou a sanção, até quando ela vale e qual a abrangência.
        </Destaque>
      </Secao>

      <Secao titulo="O que verificar numa sanção">
        <Lista>
          <Item>
            <strong>Órgão sancionador:</strong> quem aplicou a punição, e em qual esfera.
          </Item>
          <Item>
            <strong>Tipo de sanção e fundamentação legal:</strong> a lei e o artigo em que a punição se baseia.
          </Item>
          <Item>
            <strong>Período:</strong> a data de início e a de fim. Algumas sanções não têm prazo determinado, como as
            que dependem de a empresa reparar um dano.
          </Item>
          <Item>
            <strong>Abrangência:</strong> onde o impedimento vale.
          </Item>
        </Lista>
        <P>
          A <L href="/sancoes">consulta de sanções</L> do QBuscado busca o CNPJ no CEIS e no CNEP e mostra esses dados
          para cada registro, indicando se a sanção impede contratar com a administração pública. Ela também traz a
          certidão consolidada do TCU, que reúne outros cadastros, como o de licitantes inidôneos do próprio TCU e o
          cadastro de condenações por improbidade administrativa do CNJ.
        </P>
      </Secao>

      <Secao titulo="Quem usa essas informações">
        <Lista>
          <Item>
            <strong>Órgãos públicos:</strong> conferem os cadastros antes de contratar, porque não podem contratar uma
            empresa impedida.
          </Item>
          <Item>
            <strong>Empresas:</strong> avaliam fornecedores e parceiros, e conferem concorrentes numa licitação. Se o
            vencedor está impedido, a contratação pode ser contestada.
          </Item>
          <Item>
            <strong>Jornalistas e cidadãos:</strong> acompanham se empresas punidas continuam recebendo dinheiro
            público.
          </Item>
        </Lista>
        <P>
          Para pessoas físicas, existe ainda o <strong>CEAF</strong> (Cadastro de Expulsões da Administração Federal),
          com servidores federais expulsos. A <L href="/cpf">consulta de CPF</L> verifica o CEIS, o CNEP e o CEAF. E,
          para uma checagem completa de um fornecedor, veja o roteiro{" "}
          <L href="/guias/como-checar-um-fornecedor">como checar um fornecedor antes de contratar</L>.
        </P>
      </Secao>
    </>
  );
}

export const artigo: Artigo = {
  slug: "ceis-e-cnep-empresas-sancionadas",
  titulo: "CEIS e CNEP: o que são e o que significa uma empresa sancionada",
  descricao:
    "O que são os cadastros de empresas punidas da CGU, as sanções da Nova Lei de Licitações, a diferença entre impedimento e inidoneidade e o que conferir em cada registro.",
  publicadoEm: "2026-12-18",
  ferramentas: ["/sancoes", "/cnpj", "/cpf"],
  Conteudo,
};
