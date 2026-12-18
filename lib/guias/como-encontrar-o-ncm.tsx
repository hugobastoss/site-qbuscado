import { Destaque, Item, L, Lista, P, Secao } from "@/components/artigo/Prosa";
import type { Artigo } from "./tipos";

function Conteudo() {
  return (
    <>
      <Secao titulo="O que é a NCM">
        <P>
          A NCM, Nomenclatura Comum do Mercosul, é o código que classifica cada mercadoria no Brasil e nos demais países
          do Mercosul. Todo produto vendido com nota fiscal precisa ter a sua NCM informada, e é ela que define boa
          parte do tratamento tributário do produto.
        </P>
        <P>
          A NCM é a base de duas tabelas importantes: a TIPI, que traz as alíquotas do IPI, e a TEC, a Tarifa Externa
          Comum, que traz as alíquotas do imposto de importação. Ela também é usada em regras de ICMS, em licenças de
          importação e nas estatísticas de comércio exterior.
        </P>
      </Secao>

      <Secao titulo="Como o código é montado">
        <P>
          A NCM tem oito dígitos. Os seis primeiros seguem o Sistema Harmonizado (SH), uma classificação internacional
          usada por quase todos os países. Os dois últimos foram criados pelo Mercosul, para detalhar mais os
          produtos.
        </P>
        <p className="mt-3 rounded-lg border border-ink-200 bg-ink-50 px-4 py-3 text-center font-mono text-base tracking-wide text-ink-900 dark:border-ink-700 dark:bg-ink-800 dark:text-ink-50">
          3004.90.99
        </p>
        <Lista>
          <Item>
            <strong>Capítulo (2 primeiros dígitos):</strong> o grande grupo. O capítulo 30, por exemplo, é o dos
            produtos farmacêuticos.
          </Item>
          <Item>
            <strong>Posição (4 dígitos):</strong> um tipo de produto dentro do capítulo.
          </Item>
          <Item>
            <strong>Subposição (5º e 6º dígitos):</strong> o último nível do Sistema Harmonizado.
          </Item>
          <Item>
            <strong>Item e subitem (7º e 8º dígitos):</strong> o detalhamento do Mercosul.
          </Item>
        </Lista>
        <P>
          Como os seis primeiros dígitos são internacionais, eles costumam coincidir com o código usado pelo fornecedor
          estrangeiro na importação, o que ajuda a chegar à NCM certa.
        </P>
      </Secao>

      <Secao titulo="Como encontrar a NCM de um produto">
        <Lista numerada>
          <Item>
            <strong>Comece por uma palavra-chave.</strong> Na <L href="/ncm">consulta de NCM</L> do QBuscado, digite o
            nome do produto ou do material e veja as descrições oficiais que aparecem.
          </Item>
          <Item>
            <strong>Pense no que o produto é, não no nome comercial.</strong> A classificação depende do material, da
            função e do uso. Um copo, por exemplo, muda de capítulo conforme o material: plástico, vidro ou
            metal.
          </Item>
          <Item>
            <strong>Confira os códigos parecidos.</strong> Leia as descrições dos códigos vizinhos: muitas vezes a
            diferença está num detalhe, como &quot;para uso hospitalar&quot; ou &quot;de plástico&quot;.
          </Item>
          <Item>
            <strong>Veja a NCM de quem já vende.</strong> A nota fiscal de compra do mesmo produto traz a NCM usada pelo
            fornecedor. É um bom ponto de partida, mas não garante que esteja certa.
          </Item>
          <Item>
            <strong>Na dúvida, confirme.</strong> Para casos difíceis, o contador da empresa pode ajudar, e a Receita
            Federal tem um processo formal de consulta sobre classificação fiscal.
          </Item>
        </Lista>
      </Secao>

      <Secao titulo="Por que a NCM certa importa">
        <Lista>
          <Item>
            <strong>Impostos:</strong> uma NCM errada pode levar a pagar imposto a mais, ou a menos, o que gera multa
            numa fiscalização.
          </Item>
          <Item>
            <strong>Nota fiscal:</strong> uma NCM inexistente ou desatualizada pode fazer a nota ser rejeitada.
          </Item>
          <Item>
            <strong>Licitações:</strong> alguns editais e sistemas de compras pedem ou exibem a NCM dos itens. Usar o
            código certo ajuda a encontrar oportunidades e evita confusão na hora de faturar para o órgão.
          </Item>
        </Lista>
        <Destaque titulo="NCM não é CEST">
          O CEST é outro código, usado para identificar produtos sujeitos à substituição tributária do ICMS. Um produto
          pode ter NCM e CEST ao mesmo tempo. A consulta do QBuscado cobre só a NCM.
        </Destaque>
      </Secao>
    </>
  );
}

export const artigo: Artigo = {
  slug: "como-encontrar-o-ncm",
  titulo: "NCM: o que é e como encontrar o código de um produto",
  descricao:
    "O que é a Nomenclatura Comum do Mercosul, como o código de oito dígitos é montado, um passo a passo para encontrar a NCM certa e por que ela importa na nota fiscal.",
  publicadoEm: "2026-12-18",
  ferramentas: ["/ncm"],
  Conteudo,
};
