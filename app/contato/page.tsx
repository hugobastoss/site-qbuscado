import type { Metadata } from "next";
import Link from "next/link";
import { PaginaLegal, SecaoLegal } from "@/components/PaginaLegal";

export const metadata: Metadata = {
  title: "Contato | QBuscado",
  description: "Como enviar sugestões, relatar erros ou tirar dúvidas sobre o QBuscado.",
};

const ATUALIZADO_EM = "18 de dezembro de 2026";

const CLASSE_LINK = "font-medium text-primary-600 hover:underline dark:text-primary-400";

export default function ContatoPage() {
  return (
    <PaginaLegal titulo="Contato" atualizadoEm={ATUALIZADO_EM}>
      <SecaoLegal titulo="Sugestões, erros e dúvidas">
        <p>
          O canal principal é o{" "}
          <a href="https://qbuscado.userjot.com" target="_blank" rel="noopener noreferrer" className={CLASSE_LINK}>
            quadro de sugestões do QBuscado
          </a>
          . Por lá você pode sugerir uma consulta nova, relatar um erro, tirar dúvidas e votar nas sugestões de
          outras pessoas. Ao relatar um erro, conte o que você buscou e o que esperava ver: isso ajuda a
          encontrar o problema mais rápido.
        </p>
        <p>
          Quem prefere o GitHub também pode abrir uma issue no{" "}
          <a
            href="https://github.com/hugobastoss/site-qbuscado"
            target="_blank"
            rel="noopener noreferrer"
            className={CLASSE_LINK}
          >
            repositório do projeto
          </a>
          .
        </p>
      </SecaoLegal>

      <SecaoLegal titulo="Correção de dados publicados">
        <p>
          O QBuscado mostra os dados exatamente como as fontes oficiais os publicam e não guarda cópia deles.
          Se uma informação sobre você ou sua empresa está errada, a correção precisa ser pedida ao órgão que a
          publicou (por exemplo, a Receita Federal para dados de CNPJ ou a CGU para sanções). Assim que a fonte
          corrigir, a consulta seguinte no QBuscado já mostra o dado novo. A página de{" "}
          <Link href="/ajuda" className={CLASSE_LINK}>
            Ajuda
          </Link>{" "}
          indica a fonte de cada busca.
        </p>
      </SecaoLegal>

      <SecaoLegal titulo="Privacidade e LGPD">
        <p>
          Pedidos relacionados aos seus dados pessoais podem ser enviados pelos mesmos canais acima. Veja também
          a{" "}
          <Link href="/politica-de-privacidade" className={CLASSE_LINK}>
            Política de Privacidade
          </Link>{" "}
          e a página de{" "}
          <Link href="/lgpd" className={CLASSE_LINK}>
            LGPD
          </Link>
          .
        </p>
      </SecaoLegal>
    </PaginaLegal>
  );
}
