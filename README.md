# Aprenda JavaScript de uma vez por todas

Landing page da apostila em PDF. Começou como cópia da landing do [Aprenda Python](https://github.com/vitorhcesar/landing-aprenda-python) e foi adaptada para JavaScript.

## Rodar

```bash
bun install
bun run dev
```

Scripts de verificação: `bun run lint`, `bun run type-check`, `bun test` e `bun run build`. O projeto usa Bun (`bun.lock`); não adicionar `package-lock.json`.

## ⚠️ Antes de publicar: preencher `data/product.ts`

Preço, link de checkout e domínio ficam só nesse arquivo, marcados com `TODO`:

- `PRODUCT_ID`: id do produto na VH Store (entra no checkout e no pixel).
- `CHECKOUT_URL`: link do checkout da VH Store.
- `SITE_URL`: domínio da landing (ainda não conectado).
- `PRICE`, `PRICE_SHORT` e `PRICE_VALUE`: preço exibido e valor numérico (pixel e JSON-LD).
- `COMPARE_AT_PRICE` e `DISCOUNT_LABEL` (opcionais): preço "de" riscado e selo de desconto dos botões. Com `null`, somem da página.

## Onde editar

- Textos da página: `data/content.ts`, `data/hero.ts` e `data/faq.ts`
- Páginas da apostila mostradas na landing: `data/pages.ts` (imagens em `assets/images/pages/`, renderizadas do PDF da 1ª edição)
- Depoimentos: `data/testimonials.ts`. A lista vazia esconde a seção. Só depoimentos reais.
- Ícones do site: pasta `public/`.

## Domínio

`SITE_URL` (em `data/product.ts`) é usado em canonical, Open Graph, sitemap e robots. No preview da Vercel, a URL sai de `VERCEL_URL`.

## Pixel da Meta

A variável é `NEXT_PUBLIC_META_PIXEL_ID` (o pixel da VH Store). Sem ela, o pixel não entra na página e nenhum erro aparece. Nenhum id fica no código.

O banner pede consentimento, com os botões Aceitar e Recusar. A escolha fica no `localStorage`, na chave `aprenda-javascript-cookies`. O script oficial (`fbevents.js`, via `next/script`) só é inserido depois do Aceitar.

Eventos, todos depois do aceite. Nenhum leva `event_id`: a landing não tem Conversions API. O `InitiateCheckout` fica só no checkout da loja.

- `PageView`, uma vez por abertura de página.
- `ViewContent`, uma vez por abertura, com o id da apostila na loja (`content_ids`), `content_type` `product`, nome e categoria do catálogo, `value` (de `PRICE_VALUE`) e `currency` `BRL`.
- `SectionView` (evento customizado), uma vez por seção que entra na tela, com `section_name`.
- `ClickComprar` (evento customizado), no clique de cada botão de compra, com `cta_location`.

O link do checkout repassa `fbclid` e os parâmetros `utm_*` da página, e mantém o `produto`.
