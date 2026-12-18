/**
 * Endereço de produção do site, usado nos links das imagens de compartilhamento, no
 * sitemap e no robots.txt. Na Vercel vem do domínio de produção do projeto (hoje
 * qbuscado.vercel.app); quando qbuscado.com for configurado como domínio de produção,
 * passa a ser ele, sem mexer aqui.
 */
export const URL_DO_SITE = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://qbuscado.vercel.app";
