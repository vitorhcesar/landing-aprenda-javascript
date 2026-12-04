# Aprenda Python de uma vez por todas

Landing page da apostila em PDF.

## Rodar

```bash
npm install
npm run dev
```

Scripts de verificação: `npm run lint`, `npm run typecheck` e `npm run build`.

## Domínio

O site publicado fica em https://aprenda-python.vitorhcesar.com.br. Essa é a constante `SITE_URL` em `data/site.ts`. Em produção e no computador, canonical, Open Graph, sitemap e robots usam esse endereço. No preview da Vercel, a URL sai de `VERCEL_URL`, para o compartilhamento não apontar para o site publicado.

## Onde editar

- Checkout de todos os botões: `data/site.ts`
- Textos da página: `data/content.ts` e `data/faq.ts`
- Depoimentos: `data/testimonials.ts`. A lista vazia esconde a seção. Foto, se houver, fica em `public/` e o caminho entra no campo `photo`.
- Ícones do site: pasta `public/` (`favicon.ico`, PNGs, SVG, apple touch icon e `site.webmanifest`).

## Pixel da Meta

A variável é `NEXT_PUBLIC_META_PIXEL_ID`. Sem ela, o pixel não entra na página e nenhum erro aparece.

O banner pede consentimento, com os botões Aceitar e Recusar. A escolha fica no `localStorage`, na chave `aprenda-python-cookies`. O script oficial (`fbevents.js`, via `next/script`) só é inserido depois do Aceitar. Recusar guarda a negativa e não carrega o pixel.

Eventos, todos depois do aceite. Nenhum leva `event_id`: a landing não tem Conversions API. O `InitiateCheckout` fica só no checkout da loja.

- `PageView`, uma vez por abertura de página.
- `ViewContent`, uma vez por abertura, com o id da apostila na loja (`content_ids`), `content_type` `product`, nome e categoria do catálogo, `value` 37 e `currency` `BRL`.
- `SectionView` (evento customizado), uma vez por seção que entra na tela, com `section_name`.
- `ClickComprar` (evento customizado), no clique de cada botão de compra, com `cta_location`: `hero`, `study-method`, `price`, `included`, `final` ou `sticky-bar`.

O link do checkout repassa `fbclid` e os parâmetros `utm_*` da página, e mantém o `produto`.
