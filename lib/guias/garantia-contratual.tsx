import { Destaque, Item, L, Lista, P, Secao } from "@/components/artigo/Prosa";
import type { Artigo } from "./tipos";

function Conteudo() {
  return (
    <>
      <Secao titulo="O que é a garantia contratual">
        <P>
          A garantia é um valor que a empresa vencedora deixa reservado em favor do órgão, para cobrir prejuízos se o
          contrato não for cumprido. Ela funciona como uma reserva: se a execução correr bem, a garantia é devolvida no
          fim; se a empresa abandonar o contrato ou causar prejuízo, o órgão usa a garantia para se ressarcir.
        </P>
        <P>
          A garantia não é automática. Pela Lei nº 14.133/2021 (art. 96), ela pode ser exigida em obras, serviços e
          fornecimentos, a critério da autoridade competente em cada caso, e só vale se estiver prevista no edital.
          Por isso, a primeira coisa a fazer é procurar no edital a seção sobre garantia: muitas compras simples não
          pedem nenhuma.
        </P>
      </Secao>

      <Secao titulo="As quatro formas de prestar a garantia">
        <P>Quando o edital exige garantia, quem escolhe a forma é a empresa contratada (art. 96, § 1º). As opções são:</P>
        <Lista>
          <Item>
            <strong>Caução em dinheiro ou em títulos da dívida pública:</strong> o valor é depositado em conta indicada
            pelo órgão. É simples, mas imobiliza o dinheiro da empresa até o fim do contrato. Os títulos precisam ser
            escriturais e registrados em sistema autorizado pelo Banco Central.
          </Item>
          <Item>
            <strong>Seguro-garantia:</strong> a empresa contrata uma apólice numa seguradora, que paga ao órgão se o
            contrato não for cumprido. É a forma mais usada, porque o custo é só o prêmio do seguro, uma fração do
            valor garantido.
          </Item>
          <Item>
            <strong>Fiança bancária:</strong> um banco se compromete a pagar no lugar da empresa. Costuma consumir
            limite de crédito e ter tarifa.
          </Item>
          <Item>
            <strong>Título de capitalização:</strong> custeado por pagamento único, com resgate pelo valor total. Essa
            opção foi incluída na lei pela Lei nº 14.770/2023.
          </Item>
        </Lista>
      </Secao>

      <Secao titulo="Quanto pode ser exigido">
        <Lista>
          <Item>
            <strong>Regra geral:</strong> até 5% do valor inicial do contrato (art. 98).
          </Item>
          <Item>
            <strong>Contratos mais complexos:</strong> até 10%, desde que o órgão justifique pela complexidade técnica e
            pelos riscos envolvidos.
          </Item>
          <Item>
            <strong>Serviços e fornecimentos contínuos com mais de um ano:</strong> o percentual é calculado sobre o
            valor anual do contrato, e não sobre o valor total.
          </Item>
          <Item>
            <strong>Obras e serviços de engenharia de grande vulto:</strong> pode ser exigido seguro-garantia de até
            30% do valor inicial, com cláusula de retomada (art. 99). Em 2026, grande vulto é a contratação estimada
            acima de R$ 261.968.421,04 (Decreto nº 12.807/2025).
          </Item>
        </Lista>
        <Destaque titulo="Cláusula de retomada">
          Nas obras e serviços de engenharia, o edital pode exigir que a seguradora assuma e conclua a obra se a
          empresa não cumprir o contrato (art. 102). Se a seguradora concluir, fica livre de pagar o valor segurado;
          se não assumir, paga a importância integral.
        </Destaque>
      </Secao>

      <Secao titulo="Prazos que costumam pegar de surpresa">
        <Lista>
          <Item>
            <strong>Prazo para apresentar o seguro:</strong> quando a empresa escolhe o seguro-garantia, o edital deve
            dar pelo menos um mês, contado da homologação e antes da assinatura do contrato, para a apólice ser
            emitida (art. 96, § 3º). Mesmo assim, vale cotar o seguro antes de disputar: a seguradora analisa a empresa
            antes de emitir.
          </Item>
          <Item>
            <strong>Vigência da apólice:</strong> o seguro precisa durar pelo menos o mesmo tempo que o contrato e ser
            atualizado (endossado) a cada alteração, como um aditivo de prazo ou de valor (art. 97).
          </Item>
          <Item>
            <strong>Contrato suspenso pelo órgão:</strong> se a execução for suspensa por ordem ou atraso do próprio
            órgão, a empresa não precisa renovar a garantia até a ordem de reinício (art. 96, § 2º).
          </Item>
        </Lista>
      </Secao>

      <Secao titulo="Garantia de proposta: outra coisa">
        <P>
          Algumas licitações pedem uma garantia ainda na fase de propostas, como requisito de pré-habilitação (art.
          58). Ela é menor, de no máximo 1% do valor estimado, e é devolvida em até 10 dias úteis depois da assinatura
          do contrato ou da declaração de que a licitação fracassou. Atenção: se a empresa vencer e se recusar a
          assinar o contrato, ou não apresentar os documentos exigidos, perde a garantia de proposta inteira.
        </P>
      </Secao>

      <Secao titulo="Quando a garantia é devolvida ou executada">
        <P>
          A garantia é liberada depois que o contrato é cumprido, ou quando ele é extinto por culpa exclusiva do órgão
          (art. 100). Se foi prestada em dinheiro, volta com atualização monetária.
        </P>
        <P>
          Se o órgão extinguir o contrato por ato próprio, pode executar a garantia para (art. 139, III):
        </P>
        <Lista>
          <Item>cobrir os prejuízos causados pela não execução do contrato;</Item>
          <Item>pagar verbas trabalhistas, do FGTS e previdenciárias, quando for o caso;</Item>
          <Item>cobrar as multas aplicadas à empresa;</Item>
          <Item>exigir que a seguradora assuma e conclua o objeto, quando houver cláusula de retomada.</Item>
        </Lista>
      </Secao>

      <Secao titulo="Como se preparar">
        <Lista>
          <Item>Leia no edital se há garantia, qual o percentual e se há garantia de proposta.</Item>
          <Item>
            Inclua o custo da garantia no preço: o prêmio do seguro, a tarifa da fiança ou o custo de deixar o dinheiro
            parado.
          </Item>
          <Item>
            Cote o seguro-garantia antes da disputa, principalmente se for a primeira apólice da empresa: a seguradora
            pede balanço e documentos e pode levar dias para aprovar.
          </Item>
          <Item>
            A cada aditivo, providencie o endosso da apólice ou o reforço da caução, para a garantia continuar
            cobrindo o contrato.
          </Item>
        </Lista>
        <P>
          Para entender o que acontece depois da assinatura, veja{" "}
          <L href="/guias/contratos-prazos-aditivos-e-reajuste">prazos, aditivos e reajuste do contrato</L>. Para
          encontrar licitações e ler os editais, use a <L href="/licitacoes">busca de licitações</L> do QBuscado.
        </P>
      </Secao>
    </>
  );
}

export const artigo: Artigo = {
  slug: "garantia-contratual",
  titulo: "Garantia contratual na Lei 14.133: percentuais, formas e prazos",
  descricao:
    "Quando o edital pode exigir garantia, as quatro formas de prestá-la (caução, seguro-garantia, fiança e título de capitalização), os percentuais de 5%, 10% e 30%, a garantia de proposta e quando ela é devolvida ou executada.",
  publicadoEm: "2026-12-19",
  ferramentas: ["/licitacoes"],
  Conteudo,
};
