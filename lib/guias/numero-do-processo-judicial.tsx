import { Destaque, Item, L, Lista, P, Secao } from "@/components/artigo/Prosa";
import type { Artigo } from "./tipos";

function Conteudo() {
  return (
    <>
      <Secao titulo="Um número único para todo processo">
        <P>
          Desde a Resolução nº 65/2008 do Conselho Nacional de Justiça (CNJ), todos os tribunais do país numeram os
          processos no mesmo formato. Antes, cada tribunal tinha o seu padrão, e o mesmo processo podia ganhar números
          diferentes ao mudar de instância. Hoje, o número acompanha o processo do início ao fim e já diz, por si só, em
          que ramo da Justiça, em que tribunal e em que unidade ele começou.
        </P>
        <P>O formato tem 20 dígitos:</P>
        <p className="mt-3 rounded-lg border border-ink-200 bg-ink-50 px-4 py-3 text-center font-mono text-base tracking-wide text-ink-900 dark:border-ink-700 dark:bg-ink-800 dark:text-ink-50">
          NNNNNNN-DD.AAAA.J.TR.OOOO
        </p>
      </Secao>

      <Secao titulo="O que cada parte significa">
        <Lista>
          <Item>
            <strong>NNNNNNN:</strong> o número sequencial do processo, reiniciado a cada ano em cada unidade de origem.
          </Item>
          <Item>
            <strong>DD:</strong> o dígito verificador, calculado a partir do resto do número. Ele serve para detectar
            erros de digitação: um número com um dígito trocado não confere.
          </Item>
          <Item>
            <strong>AAAA:</strong> o ano em que o processo foi ajuizado.
          </Item>
          <Item>
            <strong>J:</strong> o segmento do Poder Judiciário.
          </Item>
          <Item>
            <strong>TR:</strong> o tribunal dentro do segmento. Na Justiça Estadual, por exemplo, cada estado tem o seu
            código.
          </Item>
          <Item>
            <strong>OOOO:</strong> a unidade de origem, como a vara ou a comarca onde o processo começou.
          </Item>
        </Lista>
      </Secao>

      <Secao titulo="Os códigos do segmento (J)">
        <Lista>
          <Item><strong>1:</strong> Supremo Tribunal Federal</Item>
          <Item><strong>2:</strong> Conselho Nacional de Justiça</Item>
          <Item><strong>3:</strong> Superior Tribunal de Justiça</Item>
          <Item><strong>4:</strong> Justiça Federal</Item>
          <Item><strong>5:</strong> Justiça do Trabalho</Item>
          <Item><strong>6:</strong> Justiça Eleitoral</Item>
          <Item><strong>7:</strong> Justiça Militar da União</Item>
          <Item><strong>8:</strong> Justiça dos Estados e do Distrito Federal</Item>
          <Item><strong>9:</strong> Justiça Militar Estadual</Item>
        </Lista>
        <P>
          Assim, um número com o segmento 5 é um processo trabalhista; com o segmento 8, um processo da Justiça
          Estadual, como a maioria das ações de cobrança e de família.
        </P>
        <Destaque titulo="Exemplo">
          Num número terminado em <span className="font-mono">.2024.8.04.0001</span>, o processo foi ajuizado em 2024,
          na Justiça Estadual (8), no tribunal de código 04, na unidade de origem 0001.
        </Destaque>
      </Secao>

      <Secao titulo="Como consultar o andamento">
        <P>
          Com o número em mãos, a <L href="/processos">consulta de processos</L> do QBuscado busca os dados no DataJud,
          a base nacional de dados do Poder Judiciário mantida pelo CNJ. Escolha o tribunal, informe o número completo e
          veja a classe processual, os assuntos, o órgão julgador e as movimentações em ordem.
        </P>
        <P>Algumas limitações valem para qualquer consulta pública:</P>
        <Lista>
          <Item>processos em segredo de justiça não aparecem;</Item>
          <Item>o DataJud traz os metadados do processo, não o conteúdo das petições e decisões;</Item>
          <Item>cada tribunal envia os dados ao DataJud com alguma defasagem.</Item>
        </Lista>
        <P>
          Para ler as peças, é preciso acessar o sistema do próprio tribunal. E, para avaliar uma empresa como um todo,
          os processos são só uma parte: veja o roteiro{" "}
          <L href="/guias/como-checar-um-fornecedor">como checar um fornecedor antes de contratar</L>.
        </P>
      </Secao>
    </>
  );
}

export const artigo: Artigo = {
  slug: "numero-do-processo-judicial",
  titulo: "Como ler o número de um processo judicial",
  descricao:
    "O que significa cada parte da numeração única do CNJ (NNNNNNN-DD.AAAA.J.TR.OOOO), os códigos de cada ramo da Justiça e como consultar o andamento de um processo.",
  publicadoEm: "2026-12-18",
  ferramentas: ["/processos"],
  Conteudo,
};
