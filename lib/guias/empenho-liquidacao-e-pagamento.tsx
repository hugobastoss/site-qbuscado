import { Destaque, Item, L, Lista, P, Secao } from "@/components/artigo/Prosa";
import type { Artigo } from "./tipos";

function Conteudo() {
  return (
    <>
      <Secao titulo="As três etapas da despesa pública">
        <P>
          Ganhar uma licitação não significa receber na hora. No setor público, todo gasto segue as etapas definidas
          pela Lei nº 4.320/1964, a lei geral das finanças públicas. Entender essas etapas ajuda a saber em que ponto
          está o seu pagamento e quanto o governo ainda deve à sua empresa.
        </P>
        <Lista numerada>
          <Item>
            <strong>Empenho:</strong> o órgão reserva o dinheiro do orçamento para aquela despesa e emite a nota de
            empenho em nome do fornecedor. Sem empenho, a despesa não pode ser feita. Para o fornecedor, a nota de
            empenho é a confirmação de que existe orçamento reservado para pagá-lo.
          </Item>
          <Item>
            <strong>Liquidação:</strong> depois da entrega do produto ou da prestação do serviço, o órgão confere se
            tudo foi entregue como combinado, com base na nota fiscal e nos documentos de recebimento. A liquidação
            reconhece que o valor é devido.
          </Item>
          <Item>
            <strong>Pagamento:</strong> o dinheiro sai, de fato, para a conta do fornecedor.
          </Item>
        </Lista>
        <Destaque titulo="Na prática">
          Valor empenhado menos valor pago é o que ainda está pendente. Se a diferença está entre o empenhado e o
          liquidado, o órgão ainda não confirmou a entrega. Se está entre o liquidado e o pago, a entrega foi aceita e
          falta o pagamento.
        </Destaque>
      </Secao>

      <Secao titulo="Restos a pagar">
        <P>
          O orçamento público é anual. Quando uma despesa é empenhada num ano e não é paga até 31 de dezembro, ela
          passa para o ano seguinte como <strong>restos a pagar</strong>. Eles são de dois tipos:
        </P>
        <Lista>
          <Item>
            <strong>Processados:</strong> a despesa já foi liquidada. A entrega foi aceita e falta só pagar.
          </Item>
          <Item>
            <strong>Não processados:</strong> a despesa foi empenhada, mas ainda não foi liquidada.
          </Item>
        </Lista>
        <P>
          Restos a pagar não processados podem ser cancelados se a entrega não acontecer, por isso vale acompanhar as
          notas antigas de perto.
        </P>
      </Secao>

      <Secao titulo="Ordem cronológica de pagamento">
        <P>
          A Lei nº 14.133/2021 determina que os órgãos paguem os fornecedores na ordem cronológica das obrigações, para
          cada fonte de recurso. A ordem só pode ser alterada em situações previstas na lei, com justificativa. Na
          prática, isso dá ao fornecedor um instrumento para cobrar quando vê pagamentos posteriores ao seu sendo
          feitos antes.
        </P>
      </Secao>

      <Secao titulo="Como acompanhar o que o governo deve à sua empresa">
        <P>Para não perder o controle, especialmente quando a empresa atende vários órgãos:</P>
        <Lista>
          <Item>guarde o número de cada nota de empenho recebida;</Item>
          <Item>registre a data de cada entrega e a nota fiscal correspondente;</Item>
          <Item>acompanhe se a nota foi liquidada e paga, e quanto ainda falta;</Item>
          <Item>preste atenção às notas que viraram restos a pagar.</Item>
        </Lista>
        <P>
          O QBuscado faz esse acompanhamento a partir do CNPJ do fornecedor. A consulta de{" "}
          <L href="/empenhos-federal">empenhos do governo federal</L> busca as notas no Portal da Transparência e
          calcula o saldo de cada uma. A de <L href="/empenhos-am">empenhos do Governo do Amazonas</L> junta contratos e
          notas da SEFAZ-AM, separando as que ainda têm saldo.
        </P>
      </Secao>

      <Secao titulo="Quando o pagamento atrasa">
        <Lista numerada>
          <Item>Confira se a entrega foi liquidada. Se não foi, procure o setor que recebe o material ou o fiscal do contrato.</Item>
          <Item>Verifique se a documentação está completa: nota fiscal correta e certidões de regularidade em dia, que muitos órgãos conferem antes de pagar.</Item>
          <Item>Formalize a cobrança por escrito ao órgão, citando o número do empenho e a data da liquidação.</Item>
        </Lista>
        <P>
          Se você ainda não chegou nessa fase, veja{" "}
          <L href="/guias/como-participar-da-primeira-licitacao">o que sua empresa precisa antes da primeira licitação</L>.
        </P>
      </Secao>
    </>
  );
}

export const artigo: Artigo = {
  slug: "empenho-liquidacao-e-pagamento",
  titulo: "Empenho, liquidação e pagamento: como acompanhar o que o governo deve à sua empresa",
  descricao:
    "As três etapas da despesa pública, o que são restos a pagar, a ordem cronológica de pagamento e como acompanhar o saldo das notas de empenho da sua empresa.",
  publicadoEm: "2026-12-18",
  ferramentas: ["/empenhos-federal", "/empenhos-am"],
  Conteudo,
};
