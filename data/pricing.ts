import { COMPARE_AT_PRICE, DISCOUNT_LABEL, PRICE, PRICE_SHORT, PRICE_VALUE } from "./product";

/** Valores exibidos na landing. Edite em data/product.ts. */
export const pricing = {
  compareAt: COMPARE_AT_PRICE,
  current: PRICE,
  currentShort: PRICE_SHORT,
  value: PRICE_VALUE,
  /** Selo dos CTAs principais: só com preço "de" e texto do selo preenchidos. */
  discountLabel: COMPARE_AT_PRICE ? DISCOUNT_LABEL : null,
} as const;
