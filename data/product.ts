/**
 * ⚠️ CONFIGURAÇÃO DO PRODUTO — PREENCHER ANTES DE PUBLICAR
 *
 * Tudo que é preço, link de checkout e domínio fica só aqui.
 * Os valores marcados com TODO são provisórios: troque pelos reais da VH Store.
 */

/** TODO: id do produto "Aprenda JavaScript de UMA VEZ POR TODAS" na VH Store (g:id do feed / query `produto` do checkout). */
export const PRODUCT_ID = "TODO_ID_DO_PRODUTO_NA_LOJA";

/** TODO: conferir o link do checkout da VH Store para este produto. */
export const CHECKOUT_URL = `https://loja.vitorhcesar.com.br/checkout?produto=${PRODUCT_ID}`;

/** TODO: domínio da landing (ainda não conectado). Usado em canonical, Open Graph, sitemap e robots. */
export const SITE_URL = "https://aprenda-javascript.vitorhcesar.com.br";

/** TODO: preço cobrado, como aparece na página. */
export const PRICE = "R$ XX,XX";

/** TODO: preço curto, usado nos botões ("Quero a apostila por R$ XX"). */
export const PRICE_SHORT = "R$ XX";

/** TODO: preço numérico em reais, para o ViewContent do pixel e o JSON-LD (ex.: 37). 0 = ainda não definido. */
export const PRICE_VALUE = 0;

/**
 * TODO (opcional): preço "de" riscado, ex.: "R$ 69,90".
 * Com null, o preço riscado e o selo de desconto somem da página.
 */
export const COMPARE_AT_PRICE: string | null = null;

/**
 * TODO (opcional): texto do selo de desconto nos botões principais, ex.: "Oferta -45%".
 * Só aparece se COMPARE_AT_PRICE também estiver preenchido.
 */
export const DISCOUNT_LABEL: string | null = null;

/** Nome do produto como está no catálogo da loja. */
export const PRODUCT_NAME = "Aprenda JavaScript de UMA VEZ POR TODAS";

/** Categoria do catálogo da loja (mesma da apostila de Python). */
export const PRODUCT_CATEGORY = "eBook / PDF > Apostilas";
