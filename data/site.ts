import { CHECKOUT_URL, PRICE, PRODUCT_ID, SITE_URL } from "./product";

// Preço, checkout e domínio ficam em data/product.ts.
export const APOSTILA_PRODUCT_ID = PRODUCT_ID;

export { CHECKOUT_URL, SITE_URL };

export const INSTAGRAM_URL = "https://www.instagram.com/vitorhugo.cesar/";

export const INSTAGRAM_HANDLE = "@vitorhugo.cesar";

export const SITE_TITLE = "Aprenda JavaScript de uma vez por todas";

export const SITE_DESCRIPTION = `Apostila de JavaScript em PDF, do primeiro console.log ao Node.js e a um projeto final full stack. Por ${PRICE}.`;

export function getSiteUrl() {
  const preview = process.env.VERCEL_URL;
  if (process.env.VERCEL_ENV === "preview" && preview) {
    return `https://${preview}`;
  }
  return SITE_URL;
}
