import { Destaque, Item, L, Lista, P, Secao } from "@/components/artigo/Prosa";
import type { Artigo } from "./tipos";

function Conteudo() {
  return (
    <>
      <Secao titulo="O que são emendas parlamentares">
        <P>
          Todo ano, o governo envia ao Congresso o projeto da lei orçamentária, que define quanto será gasto em cada
          área. Deputados e senadores podem alterar esse projeto por meio de emendas, indicando para onde vai parte do
          dinheiro: uma obra num município, equipamentos para um hospital, recursos para uma entidade. Essas são as
          emendas parlamentares.
        </P>
        <P>
          Elas são uma parte relevante do orçamento federal e chegam a praticamente todos os municípios do país. Por
          isso, acompanhar quem indicou, quanto foi pago e quem recebeu é uma das formas mais diretas de fiscalizar o
          uso do dinheiro público.
        </P>
      </Secao>

      <Secao titulo="Os tipos de emenda">
        <Lista>
          <Item>
            <strong>Individuais:</strong> apresentadas por cada deputado ou senador. São de execução obrigatória desde
            a Emenda Constitucional nº 86/2015, dentro dos limites previstos na Constituição.
          </Item>
          <Item>
            <strong>De bancada:</strong> apresentadas em conjunto pelos parlamentares de um mesmo estado. Também passaram
            a ser de execução obrigatória, com a Emenda Constitucional nº 100/2019.
          </Item>
          <Item>
            <strong>De comissão:</strong> apresentadas pelas comissões permanentes da Câmara e do Senado.
          </Item>
          <Item>
            <strong>De relator:</strong> indicadas pelo relator-geral do orçamento. O Supremo Tribunal Federal
            considerou esse modelo inconstitucional em 2022, por falta de transparência sobre quem fazia as indicações.
          </Item>
        </Lista>
      </Secao>

      <Secao titulo={'Transferências especiais, as "emendas PIX"'}>
        <P>
          Desde 2019, as emendas individuais podem ser feitas por transferência especial: o dinheiro vai direto para o
          caixa do estado ou do município, sem um convênio com objeto definido. Elas ganharam o apelido de &quot;emendas
          PIX&quot; pela rapidez. A crítica a esse modelo é que fica mais difícil saber em que o dinheiro foi usado, e
          o tema passou a receber mais exigências de transparência nos últimos anos.
        </P>
        <P>
          No QBuscado, a <L href="/cnpj">consulta de CNPJ</L> de um estado ou município mostra as transferências
          especiais recebidas.
        </P>
      </Secao>

      <Secao titulo="Empenhado, liquidado e pago">
        <P>
          O dinheiro de uma emenda segue as mesmas etapas de qualquer despesa pública. Ele é <strong>empenhado</strong>{" "}
          (reservado), <strong>liquidado</strong> (a entrega é confirmada) e <strong>pago</strong>. Uma emenda com valor
          empenhado alto e pago baixo ainda não virou, de fato, obra ou serviço. O guia{" "}
          <L href="/guias/empenho-liquidacao-e-pagamento">empenho, liquidação e pagamento</L> explica cada etapa.
        </P>
      </Secao>

      <Secao titulo="Como acompanhar uma emenda">
        <Lista numerada>
          <Item>
            <strong>Encontre as emendas.</strong> Na <L href="/emendas">consulta de emendas</L>, busque pelo nome do
            parlamentar, da bancada ou da comissão, e filtre por ano e tipo.
          </Item>
          <Item>
            <strong>Compare os valores.</strong> Veja quanto foi empenhado, liquidado e pago. Diferenças grandes merecem
            atenção.
          </Item>
          <Item>
            <strong>Veja quem recebeu.</strong> A lista de favorecidos mostra as empresas, entidades e entes que
            receberam o dinheiro.
          </Item>
          <Item>
            <strong>Investigue os favorecidos.</strong> Consulte o CNPJ de cada um. Para cruzar a emenda com as
            empresas que receberam o dinheiro e ver sócios ou endereços em comum, adicione o código da emenda e os CNPJs
            no <L href="/rastros">Rastros</L>.
          </Item>
        </Lista>
        <Destaque titulo="Contexto importa">
          Uma emenda paga a uma empresa não é, por si só, um problema: alguém precisa construir a obra ou vender o
          equipamento. O que chama atenção são os padrões, como empresas recém-criadas recebendo muito dinheiro, sócios
          ligados ao autor da emenda ou fornecedores com sanções. Para checar um favorecido, use o roteiro{" "}
          <L href="/guias/como-checar-um-fornecedor">como checar um fornecedor</L>.
        </Destaque>
      </Secao>
    </>
  );
}

export const artigo: Artigo = {
  slug: "como-acompanhar-emendas-parlamentares",
  titulo: "Emendas parlamentares: como acompanhar para onde vai o dinheiro",
  descricao:
    "O que são as emendas parlamentares, os tipos de emenda, as transferências especiais (emendas PIX) e um passo a passo para acompanhar valores e favorecidos.",
  publicadoEm: "2026-12-18",
  ferramentas: ["/emendas", "/rastros", "/cnpj"],
  Conteudo,
};
