/**
 * CONFIGURAÇÃO DO PRODUTO
 *
 * Tudo que é preço, link de checkout e domínio fica só aqui.
 * Valores conferidos no feed da VH Store (loja.vitorhcesar.com.br/feed/google.xml).
 */

/** Id do produto "Aprenda JavaScript de UMA VEZ POR TODAS" na VH Store (g:id do feed / query `produto` do checkout). Conferido no feed da loja. */
export const PRODUCT_ID = "cmwu6zzlv000007ju4oknqicc";

/** Checkout da VH Store, no mesmo formato da landing de Python. */
export const CHECKOUT_URL = `https://loja.vitorhcesar.com.br/checkout?produto=${PRODUCT_ID}`;

/** Domínio da landing. Usado em canonical, Open Graph, sitemap e robots. */
export const SITE_URL = "https://aprenda-javascript.vitorhcesar.com.br";

/** Preço cobrado (g:sale_price da loja), como aparece na página. */
export const PRICE = "R$ 37,00";

/** Preço curto, usado nos botões. */
export const PRICE_SHORT = "R$ 37";

/** Preço numérico em reais, para o ViewContent do pixel e o JSON-LD. */
export const PRICE_VALUE = 37;

/** Preço "de" riscado (g:price da loja). Com null, o preço riscado e o selo somem da página. */
export const COMPARE_AT_PRICE: string | null = "R$ 67,00";

/** Texto do selo de desconto nos botões principais. Só aparece se COMPARE_AT_PRICE também estiver preenchido. */
export const DISCOUNT_LABEL: string | null = "Oferta -45%";

/** Nome do produto como está no catálogo da loja. */
export const PRODUCT_NAME = "Aprenda JavaScript de UMA VEZ POR TODAS";

/** Categoria do catálogo da loja (mesma da apostila de Python). */
export const PRODUCT_CATEGORY = "eBook / PDF > Apostilas";
