// Id da apostila na loja: g:id do feed e query `produto` do checkout.
export const APOSTILA_PRODUCT_ID = "cmwcrrx3c000108igmvg1jnts";

export const CHECKOUT_URL = `https://loja.vitorhcesar.com.br/checkout?produto=${APOSTILA_PRODUCT_ID}`;

export const INSTAGRAM_URL = "https://www.instagram.com/vitorhugo.cesar/";

export const INSTAGRAM_HANDLE = "@vitorhugo.cesar";

export const SITE_TITLE = "Aprenda Python de uma vez por todas";

export const SITE_DESCRIPTION =
  "Apostila de Python em PDF, do primeiro print ao projeto final. Por R$ 37,00.";

export const SITE_URL = "https://aprenda-python.vitorhcesar.com.br";

export function getSiteUrl() {
  const preview = process.env.VERCEL_URL;
  if (process.env.VERCEL_ENV === "preview" && preview) {
    return `https://${preview}`;
  }
  return SITE_URL;
}
