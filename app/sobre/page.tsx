import type { Metadata } from "next";
import Link from "next/link";
import { PaginaLegal, SecaoLegal } from "@/components/PaginaLegal";

export const metadata: Metadata = {
  title: "Sobre | QBuscado",
  description:
    "O que é o QBuscado, por que ele existe, de onde vêm os dados e como o site se mantém gratuito.",
};

const ATUALIZADO_EM = "18 de dezembro de 2026";

const CLASSE_LINK = "font-medium text-primary-600 hover:underline dark:text-primary-400";

export default function SobrePage() {
  return (
    <PaginaLegal titulo="Sobre o QBuscado" atualizadoEm={ATUALIZADO_EM}>
      <SecaoLegal titulo="O que é">
        <p>
          O QBuscado reúne num só lugar consultas a dados públicos que hoje estão espalhados por dezenas de
          portais do governo: licitações, atas de registro de preço, empenhos, convênios, emendas
          parlamentares, dados de empresas, sanções, processos judiciais e cadastros de apoio, como CEP, NCM e
          registros da ANVISA.
        </p>
        <p>
          A ideia é simples: em vez de abrir cada portal, aprender cada filtro e cruzar as informações à mão,
          você faz a pergunta uma vez e vê a resposta organizada, com o link para conferir na fonte original.
        </p>
      </SecaoLegal>

      <SecaoLegal titulo="Para quem é">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Fornecedores</strong> que procuram licitações abertas, atas para aderir e querem acompanhar
            o que têm a receber do governo.
          </li>
          <li>
            <strong>Quem vai contratar ou fazer negócio com uma empresa</strong> e quer saber, antes, se ela
            tem sanções, processos ou relação com órgãos públicos.
          </li>
          <li>
            <strong>Jornalistas, pesquisadores e cidadãos</strong> que acompanham para onde vai o dinheiro
            público: emendas, convênios e contratos.
          </li>
        </ul>
      </SecaoLegal>

      <SecaoLegal titulo="De onde vêm os dados">
        <p>
          Todas as informações são consultadas nas fontes oficiais no momento da busca: PNCP, Receita Federal,
          Portal da Transparência (CGU), TCU, CNJ, ANVISA, ANS, TransfereGov, Ministério do Trabalho e Emprego,
          SEFAZ-AM, registro.br e outras. O QBuscado não altera esses dados e não guarda os resultados no
          servidor. A página de{" "}
          <Link href="/ajuda" className={CLASSE_LINK}>
            Ajuda
          </Link>{" "}
          detalha, busca por busca, o que cada uma consulta e de onde vem a informação.
        </p>
        <p>
          Como os dados dependem de cada órgão, eles podem estar desatualizados ou incompletos na própria
          fonte. Antes de tomar uma decisão, confira no portal oficial pelo link que acompanha cada
          resultado.
        </p>
      </SecaoLegal>

      <SecaoLegal titulo="Independência">
        <p>
          O QBuscado é um projeto independente. Não é um serviço oficial do governo e não tem vínculo com o
          PNCP, com a Receita Federal, com a CGU ou com qualquer outro órgão público, nem com empresas que
          participam de licitações.
        </p>
      </SecaoLegal>

      <SecaoLegal titulo="Como o site se mantém">
        <p>
          O uso é gratuito e não exige cadastro. Para cobrir os custos de hospedagem e manutenção, o site exibe
          anúncios do Google AdSense. Os anúncios não influenciam os resultados das consultas. Saiba mais sobre
          cookies de publicidade na{" "}
          <Link href="/politica-de-privacidade" className={CLASSE_LINK}>
            Política de Privacidade
          </Link>
          .
        </p>
      </SecaoLegal>

      <SecaoLegal titulo="Fale com a gente">
        <p>
          Sugestões, relatos de erro e dúvidas são bem-vindos. Veja os canais na página de{" "}
          <Link href="/contato" className={CLASSE_LINK}>
            Contato
          </Link>
          .
        </p>
      </SecaoLegal>
    </PaginaLegal>
  );
}
