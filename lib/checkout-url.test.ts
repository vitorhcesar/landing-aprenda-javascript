import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { APOSTILA_PRODUCT_ID, CHECKOUT_URL } from "../data/site";
import { checkoutHrefFromLocation, withAttribution } from "./checkout-url";
import { APOSTILA_VIEW_CONTENT } from "./meta-product";
import { PRICE_VALUE } from "../data/product";

describe("withAttribution", () => {
  it("mantém a URL quando a página não tem atribuição", () => {
    assert.equal(withAttribution(CHECKOUT_URL, ""), CHECKOUT_URL);
    assert.equal(checkoutHrefFromLocation("?ref=instagram"), CHECKOUT_URL);
  });

  it("repassa fbclid e UTM sem trocar o produto", () => {
    const href = checkoutHrefFromLocation(
      "?utm_source=ig&fbclid=AbC.123&utm_medium=cpc&utm_campaign=apostila&utm_content=hero&utm_term=javascript&utm_id=99",
    );
    const url = new URL(href);

    assert.equal(url.origin + url.pathname, "https://loja.vitorhcesar.com.br/checkout");
    assert.equal(url.searchParams.get("produto"), APOSTILA_PRODUCT_ID);
    assert.equal(url.searchParams.get("fbclid"), "AbC.123");
    assert.equal(url.searchParams.get("utm_source"), "ig");
    assert.equal(url.searchParams.get("utm_medium"), "cpc");
    assert.equal(url.searchParams.get("utm_campaign"), "apostila");
    assert.equal(url.searchParams.get("utm_content"), "hero");
    assert.equal(url.searchParams.get("utm_term"), "javascript");
    assert.equal(url.searchParams.get("utm_id"), "99");
    assert.equal(url.searchParams.get("ref"), null);
  });

  it("repassa src e sck da Utmify", () => {
    const url = new URL(checkoutHrefFromLocation("?utm_source=FB&src=meta-feed&sck=abc123"));

    assert.equal(url.searchParams.get("produto"), APOSTILA_PRODUCT_ID);
    assert.equal(url.searchParams.get("utm_source"), "FB");
    assert.equal(url.searchParams.get("src"), "meta-feed");
    assert.equal(url.searchParams.get("sck"), "abc123");
  });

  it("não sobrescreve um parâmetro que o checkout já tem", () => {
    const href = withAttribution(`${CHECKOUT_URL}&fbclid=da-loja`, "?fbclid=da-landing&utm_source=ig");
    const url = new URL(href);

    assert.equal(url.searchParams.get("produto"), APOSTILA_PRODUCT_ID);
    assert.equal(url.searchParams.get("fbclid"), "da-loja");
    assert.equal(url.searchParams.get("utm_source"), "ig");
  });

  it("ignora valor em branco", () => {
    assert.equal(checkoutHrefFromLocation("?fbclid=%20&utm_source="), CHECKOUT_URL);
  });
});

describe("ViewContent da apostila", () => {
  it("usa o id do catálogo e o preço de data/product.ts", () => {
    assert.equal(APOSTILA_VIEW_CONTENT.content_ids[0], APOSTILA_PRODUCT_ID);
    assert.equal(APOSTILA_VIEW_CONTENT.contents[0].id, APOSTILA_PRODUCT_ID);
    assert.equal(APOSTILA_VIEW_CONTENT.content_type, "product");
    assert.equal(APOSTILA_VIEW_CONTENT.value, PRICE_VALUE);
    assert.equal(APOSTILA_VIEW_CONTENT.currency, "BRL");
    assert.equal(APOSTILA_VIEW_CONTENT.content_category, "eBook / PDF > Apostilas");
    assert.match(CHECKOUT_URL, new RegExp(`produto=${APOSTILA_PRODUCT_ID}$`));
  });
});
