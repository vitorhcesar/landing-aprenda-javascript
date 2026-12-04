import { APOSTILA_PRODUCT_ID } from "@/data/site";

// Mesmo item do feed da loja (/feed/google.xml): g:id, g:title e g:product_type.
// O valor é o g:sale_price cobrado, não o g:price cheio.
export const APOSTILA_VIEW_CONTENT = {
  content_ids: [APOSTILA_PRODUCT_ID],
  content_type: "product",
  content_name: "Aprenda Python de UMA VEZ POR TODAS",
  content_category: "eBook / PDF > Apostilas",
  value: 37,
  currency: "BRL",
  contents: [{ id: APOSTILA_PRODUCT_ID, quantity: 1 }],
} as const;
