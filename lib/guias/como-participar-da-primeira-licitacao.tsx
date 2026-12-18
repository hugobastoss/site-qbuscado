import { Destaque, Item, L, Lista, P, Secao } from "@/components/artigo/Prosa";
import type { Artigo } from "./tipos";

function Conteudo() {
  return (
    <>
      <Secao titulo="Vender para o governo é diferente">
        <P>
          Numa venda para outra empresa, o cliente escolhe o fornecedor como quiser. Numa licitação, as regras são
          definidas antes, no edital, e valem para todos os participantes. Ganha quem apresenta a melhor proposta pelo
          critério do edital, geralmente o menor preço, e, além disso, comprova que tem condições de cumprir o
          contrato. Essa comprovação é a habilitação, e é nela que muitas empresas iniciantes tropeçam.
        </P>
      </Secao>

      <Secao titulo="1. Deixe a empresa em dia">
        <P>
          Antes de tudo, confira o cadastro da própria empresa. A situação cadastral do CNPJ na Receita Federal precisa
          estar ativa, e a atividade econômica (CNAE) deve ser compatível com o que você pretende vender. Você pode
          conferir esses dados na <L href="/cnpj">consulta de CNPJ</L> do QBuscado, que também mostra se a empresa
          tem alguma sanção registrada.
        </P>
      </Secao>

      <Secao titulo="2. Separe os documentos de habilitação">
        <P>
          A Lei nº 14.133/2021 divide a habilitação em quatro grupos. Cada edital diz exatamente o que pede, mas a
          maioria exige documentos destes tipos:
        </P>
        <Lista>
          <Item>
            <strong>Habilitação jurídica:</strong> o ato constitutivo da empresa (contrato social ou estatuto) e suas
            alterações, ou o registro do empresário individual.
          </Item>
          <Item>
            <strong>Regularidade fiscal, social e trabalhista:</strong> inscrição no CNPJ, certidão negativa de débitos
            federais (emitida pela Receita Federal e pela PGFN), certificado de regularidade do FGTS, certidão negativa
            de débitos trabalhistas (CNDT) e certidões das fazendas estadual e municipal.
          </Item>
          <Item>
            <strong>Qualificação técnica:</strong> atestados de capacidade técnica, que são declarações de clientes
            anteriores de que a empresa já forneceu algo parecido. Para quem está começando, vale pedir atestados aos
            clientes privados atuais.
          </Item>
          <Item>
            <strong>Qualificação econômico-financeira:</strong> balanço patrimonial e certidão negativa de falência,
            principalmente em contratações maiores.
          </Item>
        </Lista>
        <P>
          As certidões têm validade. Organize uma pasta com todas elas e anote o vencimento de cada uma, para não
          perder uma disputa por um documento vencido.
        </P>
      </Secao>

      <Secao titulo="3. Cadastre-se nos portais de compras">
        <P>
          As licitações eletrônicas acontecem em portais de compras, e cada portal exige o próprio cadastro. Para o
          governo federal, o portal é o Compras.gov.br, e o cadastro de fornecedores é o SICAF (Sistema de
          Cadastramento Unificado de Fornecedores), que guarda os documentos de habilitação e evita reenviá-los a cada
          disputa. Estados e municípios usam portais próprios ou plataformas privadas. A licitação sempre informa em
          qual portal a disputa acontece.
        </P>
      </Secao>

      <Secao titulo="4. Conheça os benefícios para pequenas empresas">
        <P>
          Microempresas (ME) e empresas de pequeno porte (EPP) têm tratamento diferenciado nas licitações, previsto na
          Lei Complementar nº 123/2006. Os principais benefícios são:
        </P>
        <Lista>
          <Item>
            <strong>Empate ficto:</strong> se a proposta da ME ou EPP ficar até 10% acima da melhor proposta de uma
            empresa maior (5% no pregão), ela pode apresentar um novo lance e cobrir a oferta.
          </Item>
          <Item>
            <strong>Prazo para regularizar certidões:</strong> se a ME ou EPP vencer com alguma pendência na
            regularidade fiscal ou trabalhista, ganha um prazo para resolver, em vez de ser eliminada na hora.
          </Item>
          <Item>
            <strong>Licitações exclusivas:</strong> contratações de menor valor podem ser reservadas só para ME e EPP.
          </Item>
        </Lista>
        <P>Para usar esses benefícios, a empresa precisa declarar o seu enquadramento ao participar.</P>
      </Secao>

      <Secao titulo="5. Monte a proposta com cuidado">
        <Lista>
          <Item>
            <strong>Calcule o preço com todos os custos:</strong> impostos, frete até o local de entrega, garantia e o
            prazo que o governo leva para pagar.
          </Item>
          <Item>
            <strong>Pesquise preços já praticados:</strong> as atas de registro de preço vigentes mostram por quanto
            itens parecidos estão sendo vendidos. A <L href="/atas">busca de atas</L> ajuda nessa pesquisa.
          </Item>
          <Item>
            <strong>Siga o modelo do edital:</strong> descrição, marca e modelo do produto, quando exigidos, e a
            validade da proposta.
          </Item>
        </Lista>
      </Secao>

      <Secao titulo="6. Participe da disputa e acompanhe o resultado">
        <P>
          No pregão eletrônico, depois da abertura, as empresas dão lances pelo sistema. Na Lei nº 14.133/2021, em
          regra, a habilitação é analisada depois do julgamento das propostas, e só da empresa mais bem colocada. Por
          isso, mesmo que você não termine em primeiro lugar, acompanhe a sessão: se a primeira colocada for
          desclassificada ou inabilitada, a próxima é chamada.
        </P>
        <P>
          Ganhou? A contratação gera uma nota de empenho, e o pagamento vem depois da entrega aceita. O guia{" "}
          <L href="/guias/empenho-liquidacao-e-pagamento">empenho, liquidação e pagamento</L> explica como acompanhar
          o que o governo deve à sua empresa.
        </P>
        <Destaque titulo="Comece pequeno">
          Pregões de menor valor e dispensas com disputa aberta são uma boa forma de aprender o processo e conseguir os
          primeiros atestados de capacidade técnica, que abrem as portas para contratações maiores. Para encontrá-los,
          veja{" "}
          <L href="/guias/como-encontrar-licitacoes-abertas">como encontrar licitações abertas</L>.
        </Destaque>
      </Secao>
    </>
  );
}

export const artigo: Artigo = {
  slug: "como-participar-da-primeira-licitacao",
  titulo: "Primeira licitação: o que sua empresa precisa antes de participar",
  descricao:
    "Documentos de habilitação, certidões, cadastro nos portais de compras, benefícios para micro e pequenas empresas e como montar a primeira proposta.",
  publicadoEm: "2026-12-18",
  ferramentas: ["/licitacoes", "/cnpj", "/atas"],
  Conteudo,
};
