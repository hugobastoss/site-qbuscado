import { Destaque, Item, L, Lista, P, Secao } from "@/components/artigo/Prosa";
import type { Artigo } from "./tipos";

function Conteudo() {
  return (
    <>
      <Secao titulo="Por que checar antes de contratar">
        <P>
          Contratar uma empresa sem conferir quem ela é pode sair caro: um fornecedor que não entrega, uma empresa de
          fachada, um golpe com boleto falso ou um parceiro que já foi punido por fraudar licitações. A boa notícia é
          que boa parte do que você precisa saber é pública e pode ser conferida em poucos minutos, a partir do CNPJ.
        </P>
        <P>Use este roteiro como uma lista de verificação.</P>
      </Secao>

      <Secao titulo="1. Situação cadastral e dados básicos">
        <P>
          Comece pelo cadastro na Receita Federal. A <L href="/cnpj">consulta de CNPJ</L> do QBuscado mostra os dados
          principais numa tela só. Confira:
        </P>
        <Lista>
          <Item>
            <strong>Situação cadastral:</strong> deve estar &quot;ativa&quot;. Empresas suspensas, inaptas ou baixadas
            não devem ser contratadas.
          </Item>
          <Item>
            <strong>Data de abertura:</strong> uma empresa aberta há poucas semanas, oferecendo um contrato grande, merece
            atenção redobrada.
          </Item>
          <Item>
            <strong>Atividade econômica (CNAE):</strong> deve ser compatível com o que a empresa vai fornecer. Uma
            empresa registrada como padaria vendendo equipamentos hospitalares é um sinal de alerta.
          </Item>
          <Item>
            <strong>Capital social e porte:</strong> devem fazer sentido para o tamanho do negócio. Um capital muito
            baixo para um contrato muito alto pede uma explicação.
          </Item>
          <Item>
            <strong>Endereço:</strong> confira se é um endereço comercial real e compatível com a atividade.
          </Item>
        </Lista>
      </Secao>

      <Secao titulo="2. Quem são os sócios">
        <P>
          O quadro de sócios mostra quem está por trás da empresa. Veja se os sócios têm outras empresas no mesmo ramo,
          se alguma delas tem problemas e se há sinais de que a empresa é só uma fachada, como sócios sem relação
          nenhuma com o negócio. Se você está avaliando várias empresas, por exemplo os participantes de uma mesma
          licitação, o <L href="/rastros">Rastros</L> cruza os dados e mostra sócios, endereços, telefones e e-mails em
          comum.
        </P>
      </Secao>

      <Secao titulo="3. Sanções e certidões">
        <P>
          Uma empresa punida por fraude ou por descumprir contratos públicos pode estar impedida de contratar com o
          governo, e isso também é um alerta para contratos privados. Verifique:
        </P>
        <Lista>
          <Item>
            os cadastros de empresas punidas, o <strong>CEIS</strong> e o <strong>CNEP</strong>, na{" "}
            <L href="/sancoes">consulta de sanções</L>;
          </Item>
          <Item>
            a <strong>certidão consolidada do TCU</strong>, que reúne outros cadastros de inidoneidade e de condenações
            por improbidade;
          </Item>
          <Item>
            o <strong>cadastro de empregadores</strong> flagrados com trabalho análogo ao escravo, a chamada lista suja,
            do Ministério do Trabalho e Emprego.
          </Item>
        </Lista>
        <P>
          A consulta de CNPJ do QBuscado já traz essas três verificações. Para entender o que cada sanção significa,
          veja o guia <L href="/guias/ceis-e-cnep-empresas-sancionadas">CEIS e CNEP: o que significa uma empresa
          sancionada</L>.
        </P>
      </Secao>

      <Secao titulo="4. Processos judiciais">
        <P>
          Muitos processos contra a empresa, principalmente trabalhistas ou de cobrança, podem indicar dificuldade
          financeira. Se você tiver o número de um processo, a <L href="/processos">consulta de processos</L> mostra a
          classe, os assuntos e o andamento, a partir da base nacional do CNJ.
        </P>
      </Secao>

      <Secao titulo="5. Site e e-mail">
        <P>
          Golpes com boletos e e-mails falsos costumam usar domínios parecidos com o de empresas reais. Antes de pagar,
          confira o domínio do site ou do e-mail na <L href="/dominio">consulta de domínio</L>: ela mostra quem
          registrou o domínio .br e quando. Um domínio registrado há poucos dias, ou em nome de outra pessoa, é um forte
          sinal de alerta.
        </P>
      </Secao>

      <Secao titulo="6. Relação com o governo">
        <P>
          Os contratos e pagamentos que a empresa já recebeu do governo, também mostrados na consulta de CNPJ, ajudam a
          entender o histórico dela. Uma empresa com vários contratos públicos cumpridos tem uma trajetória que pode ser
          conferida. Já uma empresa recém-aberta que recebe muito dinheiro público de uma vez merece uma olhada mais
          atenta.
        </P>
        <Destaque titulo="Um alerta não é uma acusação">
          Nenhum desses sinais, sozinho, prova que há algo errado. Empresas novas podem ser sérias, e sócios em comum
          podem ser de um mesmo grupo empresarial. Use a checagem para fazer as perguntas certas e, quando algo não
          fechar, peça explicações e documentos antes de contratar.
        </Destaque>
      </Secao>
    </>
  );
}

export const artigo: Artigo = {
  slug: "como-checar-um-fornecedor",
  titulo: "Como checar um fornecedor antes de contratar",
  descricao:
    "Um roteiro para conferir uma empresa pelo CNPJ: situação cadastral, sócios, sanções, certidões, processos, domínio do e-mail e relação com o governo.",
  publicadoEm: "2026-12-18",
  ferramentas: ["/cnpj", "/sancoes", "/processos", "/dominio", "/rastros"],
  Conteudo,
};
