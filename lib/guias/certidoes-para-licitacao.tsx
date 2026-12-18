import { Destaque, Item, L, Lista, P, Secao } from "@/components/artigo/Prosa";
import type { Artigo } from "./tipos";

function Conteudo() {
  return (
    <>
      <Secao titulo="Por que as certidões importam">
        <P>
          Para ganhar uma licitação, não basta ter o menor preço. A empresa vencedora precisa provar que está em dia
          com o fisco, com o FGTS e com a Justiça do Trabalho. É a chamada habilitação fiscal, social e trabalhista. Se
          uma certidão estiver vencida ou com pendência na hora da análise, a empresa pode ser inabilitada e perder o
          contrato para o segundo colocado.
        </P>
        <P>Pela Lei nº 14.133/2021 (art. 68), essa parte da habilitação verifica:</P>
        <Lista>
          <Item>a inscrição no CPF ou no CNPJ;</Item>
          <Item>a inscrição no cadastro de contribuintes estadual ou municipal, quando houver;</Item>
          <Item>a regularidade com as Fazendas federal, estadual e municipal;</Item>
          <Item>a regularidade com a Seguridade Social e com o FGTS;</Item>
          <Item>a regularidade perante a Justiça do Trabalho;</Item>
          <Item>o cumprimento da regra constitucional que proíbe o trabalho de menores em certas condições.</Item>
        </Lista>
        <P>O edital diz quais documentos serão exigidos naquela contratação e em que momento.</P>
      </Secao>

      <Secao titulo="As certidões mais pedidas">
        <Lista>
          <Item>
            <strong>Certidão de débitos federais:</strong> emitida em conjunto pela Receita Federal e pela
            Procuradoria-Geral da Fazenda Nacional. Cobre os tributos federais e a Dívida Ativa da União, incluindo as
            contribuições previdenciárias.
          </Item>
          <Item>
            <strong>Certificado de Regularidade do FGTS (CRF):</strong> emitido pela Caixa Econômica Federal.
          </Item>
          <Item>
            <strong>Certidão Negativa de Débitos Trabalhistas (CNDT):</strong> emitida pela Justiça do Trabalho. Pela
            CLT (art. 642-A), vale 180 dias a partir da emissão.
          </Item>
          <Item>
            <strong>Certidões estadual e municipal:</strong> emitidas pelas secretarias de Fazenda do estado e do
            município da sede da empresa, conforme o que o edital pedir.
          </Item>
          <Item>
            <strong>Declaração sobre trabalho de menores:</strong> a empresa declara que não emprega menores de 18 anos
            em trabalho noturno, perigoso ou insalubre, nem menores de 16 anos, salvo como aprendiz a partir dos 14.
          </Item>
        </Lista>
        <P>
          Cada certidão traz a data de validade impressa. Ela precisa estar válida no momento em que o órgão analisa a
          habilitação, e não apenas no dia em que a proposta foi enviada.
        </P>
      </Secao>

      <Secao titulo="Positiva, negativa e positiva com efeitos de negativa">
        <P>
          Uma certidão <strong>negativa</strong> mostra que não há débitos. Uma <strong>positiva</strong> mostra que
          há débitos em aberto e, em geral, impede a habilitação.
        </P>
        <P>
          Existe um meio-termo: a certidão <strong>positiva com efeitos de negativa</strong>. Ela é emitida quando os
          débitos existem, mas estão com a cobrança suspensa (por exemplo, por um parcelamento em dia) ou estão em
          execução com penhora feita. Pelo Código Tributário Nacional (art. 206), ela tem os mesmos efeitos da negativa
          e é aceita nas licitações.
        </P>
      </Secao>

      <Secao titulo="Regra especial para micro e pequenas empresas">
        <P>
          Microempresas e empresas de pequeno porte têm um prazo extra. Pela Lei Complementar nº 123/2006 (arts. 42 e
          43), elas devem apresentar os documentos de regularidade fiscal e trabalhista mesmo que tenham alguma
          restrição. Se forem vencedoras, ganham 5 dias úteis, prorrogáveis por igual período a critério do órgão, para
          regularizar a situação. Se não regularizarem, perdem o direito ao contrato.
        </P>
        <P>
          Veja os outros benefícios em{" "}
          <L href="/guias/me-epp-e-mei-em-licitacoes">microempresas, EPP e MEI em licitações</L>.
        </P>
      </Secao>

      <Secao titulo="Como manter tudo em dia">
        <Lista numerada>
          <Item>
            <strong>Monte um calendário de validades.</strong> Anote quando cada certidão vence e renove antes, para não
            ser pego de surpresa no meio de uma licitação.
          </Item>
          <Item>
            <strong>Use o cadastro do governo.</strong> No governo federal, o SICAF guarda os documentos da empresa e
            mostra o que está vencido. Muitos estados e municípios têm cadastros parecidos.
          </Item>
          <Item>
            <strong>Confira o CNPJ certo.</strong> A certidão precisa ser da mesma empresa, matriz ou filial, que vai
            participar da licitação e assinar o contrato.
          </Item>
          <Item>
            <strong>Resolva pendências cedo.</strong> Uma pendência pode levar dias para sair do sistema depois de paga
            ou parcelada. Não deixe para a véspera.
          </Item>
        </Lista>
        <Destaque titulo="Certidão em dia não é tudo">
          Uma empresa com todas as certidões negativas ainda pode estar impedida de contratar por causa de uma sanção.
          A <L href="/cnpj">consulta de CNPJ</L> do QBuscado mostra as sanções registradas e a certidão consolidada do
          TCU, que reúne os cadastros de empresas punidas. O QBuscado não emite as certidões fiscais: elas são tiradas
          nos sites de cada órgão emissor. Para entender as sanções, veja{" "}
          <L href="/guias/ceis-e-cnep-empresas-sancionadas">CEIS e CNEP</L>.
        </Destaque>
      </Secao>
    </>
  );
}

export const artigo: Artigo = {
  slug: "certidoes-para-licitacao",
  titulo: "Certidões para licitação: quais são e como mantê-las em dia",
  descricao:
    "As certidões exigidas na habilitação fiscal, social e trabalhista, o que significa uma certidão positiva com efeitos de negativa, o prazo extra das pequenas empresas e como evitar a inabilitação.",
  publicadoEm: "2026-12-18",
  ferramentas: ["/cnpj", "/sancoes"],
  Conteudo,
};
