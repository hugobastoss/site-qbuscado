import { Destaque, Item, L, Lista, P, Secao } from "@/components/artigo/Prosa";
import type { Artigo } from "./tipos";

function Conteudo() {
  return (
    <>
      <Secao titulo="Por que o registro importa">
        <P>
          Equipamentos médicos, materiais hospitalares e outros dispositivos médicos só podem ser fabricados,
          importados e vendidos no Brasil depois de regularizados na Agência Nacional de Vigilância Sanitária
          (ANVISA). A regularização é a garantia mínima de que o produto passou por uma avaliação de segurança e
          eficácia.
        </P>
        <P>
          Para hospitais, clínicas e órgãos públicos, conferir a regularização antes de comprar evita receber um produto
          que não pode ser usado. Nas licitações da área da saúde, o edital costuma exigir o número do registro ou da
          notificação na ANVISA, e um produto irregular leva à desclassificação da proposta.
        </P>
      </Secao>

      <Secao titulo="Classes de risco e regimes">
        <P>
          A ANVISA classifica os dispositivos médicos em quatro classes, conforme o risco que oferecem ao paciente, ao
          usuário e a terceiros. As regras atuais estão na RDC nº 751/2022:
        </P>
        <Lista>
          <Item>
            <strong>Classe I:</strong> baixo risco.
          </Item>
          <Item>
            <strong>Classe II:</strong> médio risco.
          </Item>
          <Item>
            <strong>Classe III:</strong> alto risco.
          </Item>
          <Item>
            <strong>Classe IV:</strong> máximo risco.
          </Item>
        </Lista>
        <P>A classe define o caminho da regularização:</P>
        <Lista>
          <Item>
            <strong>Notificação</strong>, para as classes I e II, um procedimento mais simples.
          </Item>
          <Item>
            <strong>Registro</strong>, para as classes III e IV, com uma avaliação mais rigorosa, que inclui a exigência
            de certificado de boas práticas de fabricação.
          </Item>
        </Lista>
      </Secao>

      <Secao titulo="O nome técnico">
        <P>
          Para regularizar um produto, a empresa precisa enquadrá-lo num nome técnico, a nomenclatura oficial da ANVISA
          para cada tipo de produto, como &quot;cateter balão&quot; ou &quot;luva cirúrgica&quot;. O nome técnico tem
          uma definição e uma categoria, e muitas vezes já indica a classe de risco. A{" "}
          <L href="/nome-tecnico">consulta de nome técnico</L> do QBuscado permite buscar por termo, categoria ou classe
          de risco.
        </P>
      </Secao>

      <Secao titulo="Como conferir um produto">
        <Lista numerada>
          <Item>
            <strong>Pegue o número na embalagem ou na proposta.</strong> Produtos regularizados trazem o número da
            ANVISA no rótulo. Em licitações, o número costuma vir na proposta do fornecedor.
          </Item>
          <Item>
            <strong>Busque o produto.</strong> Na <L href="/produtos-saude">consulta de produtos para saúde</L>, digite o
            número do registro, o número do processo ou o nome do produto. Se quiser, informe o CNPJ da empresa dona do
            registro.
          </Item>
          <Item>
            <strong>Confira a situação.</strong> O registro deve estar vigente. Registros vencidos ou cancelados indicam
            que o produto não pode ser comercializado.
          </Item>
          <Item>
            <strong>Confira o que está sendo vendido.</strong> Veja se o fabricante, o modelo e a apresentação do
            produto correspondem aos que aparecem no registro. Um registro válido de outro modelo não serve.
          </Item>
          <Item>
            <strong>Confira quem vende.</strong> A empresa que oferece o produto deve ser a detentora do registro ou um
            distribuidor dela. Para checar a empresa, veja o roteiro{" "}
            <L href="/guias/como-checar-um-fornecedor">como checar um fornecedor</L>.
          </Item>
        </Lista>
        <Destaque titulo="Na dúvida, confira na fonte">
          A situação de um registro pode mudar, por exemplo com um cancelamento ou uma revalidação em andamento. Antes de
          uma decisão importante, confirme a informação diretamente no portal da ANVISA.
        </Destaque>
      </Secao>

      <Secao titulo="Códigos de barras e rastreabilidade">
        <P>
          Muitos dispositivos médicos trazem um identificador único (UDI), um código que identifica o modelo e,
          em alguns casos, o lote ou o número de série. Ele facilita o controle de estoque nos hospitais e o
          recolhimento de produtos com defeito. Quando disponível, a consulta do QBuscado mostra os códigos de barras
          ligados ao registro.
        </P>
      </Secao>
    </>
  );
}

export const artigo: Artigo = {
  slug: "registro-anvisa-produtos-para-saude",
  titulo: "Como conferir o registro de um produto para saúde na ANVISA",
  descricao:
    "As classes de risco dos dispositivos médicos, a diferença entre notificação e registro, o papel do nome técnico e um passo a passo para conferir um produto antes de comprar.",
  publicadoEm: "2026-12-18",
  ferramentas: ["/produtos-saude", "/nome-tecnico"],
  Conteudo,
};
