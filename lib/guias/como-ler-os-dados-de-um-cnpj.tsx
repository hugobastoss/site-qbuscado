import { Destaque, Item, L, Lista, P, Secao } from "@/components/artigo/Prosa";
import type { Artigo } from "./tipos";

function Conteudo() {
  return (
    <>
      <Secao titulo="O que o número do CNPJ já diz">
        <P>
          O CNPJ tem 14 dígitos. Os 8 primeiros são a raiz, que identifica a empresa. Os 4 seguintes identificam o
          estabelecimento: <span className="font-mono">0001</span> costuma ser a matriz, e os demais números, as
          filiais. Os 2 últimos são dígitos verificadores, que detectam erros de digitação.
        </P>
        <p className="mt-3 rounded-lg border border-ink-200 bg-ink-50 px-4 py-3 text-center font-mono text-base tracking-wide text-ink-900 dark:border-ink-700 dark:bg-ink-800 dark:text-ink-50">
          12.345.678/0001-90
        </p>
        <P>
          Assim, dois CNPJs com a mesma raiz são da mesma empresa, em endereços diferentes. Isso importa numa licitação:
          os documentos e o contrato precisam ser do mesmo estabelecimento que participa da disputa.
        </P>
      </Secao>

      <Secao titulo="Situação cadastral">
        <P>É o primeiro dado a conferir. A Receita Federal usa estas situações:</P>
        <Lista>
          <Item>
            <strong>Ativa:</strong> a inscrição está regular no cadastro.
          </Item>
          <Item>
            <strong>Suspensa:</strong> uma situação temporária, aplicada em casos previstos pela Receita, por exemplo
            enquanto um pedido de baixa é analisado.
          </Item>
          <Item>
            <strong>Inapta:</strong> em geral, a empresa deixou de entregar declarações obrigatórias ou não foi
            encontrada no endereço informado.
          </Item>
          <Item>
            <strong>Baixada:</strong> a empresa foi encerrada.
          </Item>
          <Item>
            <strong>Nula:</strong> a inscrição foi anulada, por exemplo por ter sido feita de forma irregular.
          </Item>
        </Lista>
        <P>
          Junto com a situação, a consulta mostra a data e, quando houver, o motivo. Uma empresa que não está ativa não
          deveria estar assinando contratos novos.
        </P>
      </Secao>

      <Secao titulo="Atividade, porte e natureza jurídica">
        <Lista>
          <Item>
            <strong>CNAE principal e secundárias:</strong> as atividades que a empresa declarou exercer. Vale conferir se
            elas combinam com o que ela está vendendo. Uma empresa de eventos fornecendo material hospitalar merece uma
            segunda olhada.
          </Item>
          <Item>
            <strong>Porte:</strong> microempresa, empresa de pequeno porte ou demais. É informado pela própria empresa e
            dá acesso aos benefícios das{" "}
            <L href="/guias/me-epp-e-mei-em-licitacoes">pequenas empresas em licitações</L>.
          </Item>
          <Item>
            <strong>Natureza jurídica:</strong> o tipo de empresa, como sociedade limitada, sociedade anônima ou
            empresário individual.
          </Item>
          <Item>
            <strong>Simples Nacional e MEI:</strong> se a empresa é optante e desde quando.
          </Item>
          <Item>
            <strong>Capital social:</strong> o valor que os sócios declararam investir. É só uma declaração, não prova
            que o dinheiro existe, mas um capital muito baixo para contratos milionários é um ponto de atenção.
          </Item>
        </Lista>
      </Secao>

      <Secao titulo="Sócios e administradores">
        <P>
          O quadro de sócios e administradores (QSA) mostra quem são os donos e quem responde pela empresa, com a
          qualificação de cada um (por exemplo, sócio-administrador) e a data de entrada. A Receita Federal publica o CPF
          dos sócios parcialmente mascarado.
        </P>
        <P>
          Os sócios ajudam a enxergar relações que não aparecem à primeira vista: empresas diferentes com as mesmas
          pessoas por trás, ou uma troca de sócios logo antes de uma licitação grande.
        </P>
      </Secao>

      <Secao titulo="Pontos de atenção">
        <Lista>
          <Item>empresa aberta há poucos meses ganhando contratos de valor alto;</Item>
          <Item>atividade econômica sem relação com o que está sendo vendido;</Item>
          <Item>endereço residencial ou de outra empresa, ou telefone e e-mail repetidos em várias empresas;</Item>
          <Item>situação cadastral diferente de ativa;</Item>
          <Item>sanções registradas contra a empresa ou contra empresas dos mesmos sócios.</Item>
        </Lista>
        <Destaque titulo="Ponto de atenção não é prova">
          Nenhum desses sinais, sozinho, prova irregularidade. Empresas do mesmo grupo dividem endereço, e empresas novas
          também podem ser sérias. Use os sinais para decidir onde olhar com mais cuidado.
        </Destaque>
      </Secao>

      <Secao titulo="Como fazer a consulta">
        <P>
          A <L href="/cnpj">consulta de CNPJ</L> do QBuscado mostra o cadastro da Receita Federal junto com as sanções,
          a certidão do TCU e a relação da empresa com o governo. Para comparar várias empresas e ver se elas têm sócios,
          endereço ou telefone em comum, use o <L href="/rastros">Rastros</L>. E, para um roteiro completo, veja{" "}
          <L href="/guias/como-checar-um-fornecedor">como checar um fornecedor antes de contratar</L>.
        </P>
      </Secao>
    </>
  );
}

export const artigo: Artigo = {
  slug: "como-ler-os-dados-de-um-cnpj",
  titulo: "Como ler os dados de um CNPJ: situação, atividade, porte e sócios",
  descricao:
    "O que significam a raiz e a filial no número do CNPJ, cada situação cadastral, o CNAE, o porte, o capital social e o quadro de sócios, e quais sinais merecem uma segunda olhada.",
  publicadoEm: "2026-12-18",
  ferramentas: ["/cnpj", "/rastros"],
  Conteudo,
};
