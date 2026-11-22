export const CHECKOUT_URL =
  "https://loja.vitorhcesar.com.br/checkout?produto=cmwcrrx3c000108igmvg1jnts";

export const INSTAGRAM_URL = "https://www.instagram.com/vitorhugo.cesar/";

export const INSTAGRAM_HANDLE = "@vitorhugo.cesar";

export const SITE_TITLE = "Aprenda Python de uma vez por todas";

export const SITE_DESCRIPTION =
  "Pratique com 122 desafios que te dizem, na hora, se o código passou. Apostila em PDF por R$ 37,00. Os desafios já vêm marcados no checkout por mais R$ 7,00.";

export function getSiteUrl() {
  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const current = process.env.VERCEL_URL;
  if (process.env.VERCEL_ENV === "production" && production) {
    return `https://${production}`;
  }
  if (current) return `https://${current}`;
  return "http://localhost:3000";
}
