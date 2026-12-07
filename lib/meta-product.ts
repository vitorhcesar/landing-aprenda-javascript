import { APOSTILA_PRODUCT_ID } from "../data/site";
import { PRICE_VALUE, PRODUCT_CATEGORY, PRODUCT_NAME } from "../data/product";

// Mesmo item do feed da loja (/feed/google.xml): g:id, g:title e g:product_type.
// O valor é o preço cobrado (g:sale_price), não o preço cheio.
export const APOSTILA_VIEW_CONTENT = {
  content_ids: [APOSTILA_PRODUCT_ID],
  content_type: "product",
  content_name: PRODUCT_NAME,
  content_category: PRODUCT_CATEGORY,
  value: PRICE_VALUE,
  currency: "BRL",
  contents: [{ id: APOSTILA_PRODUCT_ID, quantity: 1 }],
} as const;
