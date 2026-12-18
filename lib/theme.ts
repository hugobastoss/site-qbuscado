export const CHAVE_TEMA_STORAGE = "radar-pncp-theme";

/**
 * Cor da barra do sistema (a barra de status do celular e a barra do navegador),
 * igual ao fundo do cabeçalho em cada tema: assim o site parece um app, sem
 * emenda entre o sistema e a página.
 */
export const COR_BARRA_CLARA = "#ffffff";
export const COR_BARRA_ESCURA = "#0f172a";

/**
 * Troca a cor da barra do sistema. O <meta name="theme-color"> vem do viewport
 * (app/layout.tsx) com uma versão para cada preferência do sistema; quando o
 * leitor escolhe o tema na mão, as duas passam a valer a cor escolhida.
 */
export function aplicarCorDaBarra(escuro: boolean) {
  const cor = escuro ? COR_BARRA_ESCURA : COR_BARRA_CLARA;
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.setAttribute("content", cor);
    meta.removeAttribute("media");
  });
}

/**
 * Executado como script inline (`beforeInteractive`) em app/layout.tsx,
 * antes da hidratação — aplica a classe "dark" o mais cedo possível para
 * evitar o flash do tema claro em quem prefere escuro. Também acerta a cor da
 * barra do sistema, de novo ao fim do carregamento, caso as <meta> ainda não
 * existissem quando o script rodou.
 */
export const SCRIPT_INICIALIZACAO_TEMA = `
(function () {
  try {
    var chave = ${JSON.stringify(CHAVE_TEMA_STORAGE)};
    var salvo = localStorage.getItem(chave);
    var escuro = salvo ? salvo === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle("dark", escuro);
    var corDaBarra = function () {
      var cor = escuro ? ${JSON.stringify(COR_BARRA_ESCURA)} : ${JSON.stringify(COR_BARRA_CLARA)};
      document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) {
        m.setAttribute("content", cor);
        m.removeAttribute("media");
      });
    };
    corDaBarra();
    document.addEventListener("DOMContentLoaded", corDaBarra);
  } catch (e) {}
})();
`;
