export const CHECKOUT_URL =
  "https://loja.vitorhcesar.com.br/checkout?produto=cmwcrrx3c000108igmvg1jnts";

export const INSTAGRAM_URL = "https://www.instagram.com/vitorhugo.cesar/";

export const INSTAGRAM_HANDLE = "@vitorhugo.cesar";

export const SITE_TITLE = "Aprenda Python de uma vez por todas";

export const SITE_DESCRIPTION =
  "Apostila de Python em PDF e 122 desafios com correção automática. O combo sai por R$ 44,00.";

export const SITE_URL = "https://aprenda-python.vitorhcesar.com.br";

export function getSiteUrl() {
  const preview = process.env.VERCEL_URL;
  if (process.env.VERCEL_ENV === "preview" && preview) {
    return `https://${preview}`;
  }
  return SITE_URL;
}
