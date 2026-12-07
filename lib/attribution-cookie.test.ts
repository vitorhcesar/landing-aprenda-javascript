import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  captureAttribution,
  formatAttributionCookie,
  parseAttributionTouch,
  readAttributionTouchFromCookieHeader,
} from "./attribution-cookie";

const BASE = {
  referrer: "https://l.instagram.com/",
  hostname: "aprenda-javascript.vitorhcesar.com.br",
  secure: true,
  nowMs: 1_800_000_000_000,
};

function run(href: string, opts: { consent?: boolean; cookieHeader?: string } = {}) {
  const writes: string[] = [];
  const touch = captureAttribution({
    ...BASE,
    href,
    advertisingConsent: opts.consent ?? false,
    cookieHeader: opts.cookieHeader ?? "",
    writeCookie: (cookie) => writes.push(cookie),
  });
  return { touch, writes };
}

describe("captureAttribution (cookie vh_attr da landing)", () => {
  it("grava UTMs, src e sck no domínio compartilhado por 30 dias", () => {
    const { touch, writes } = run(
      "https://aprenda-javascript.vitorhcesar.com.br/?utm_source=FB&utm_campaign=python|123&src=feed&sck=k1",
    );

    assert.equal(writes.length, 1);
    assert.match(writes[0], /^vh_attr=/);
    assert.match(writes[0], /Domain=\.vitorhcesar\.com\.br/);
    assert.match(writes[0], /Max-Age=2592000/);
    assert.match(writes[0], /SameSite=Lax/);
    assert.match(writes[0], /Secure/);
    assert.equal(touch?.utm_source, "FB");
    assert.equal(touch?.utm_campaign, "python|123");
    assert.equal(touch?.src, "feed");
    assert.equal(touch?.sck, "k1");
    assert.equal(touch?.referrerHost, "l.instagram.com");
    assert.equal(touch?.landingPath, "/");
  });

  it("guarda o fbclid só com consentimento", () => {
    const sem = run("https://aprenda-javascript.vitorhcesar.com.br/?fbclid=AbC.1");
    assert.equal(sem.touch?.fbclid, undefined);
    assert.equal(sem.touch?.hasFbclid, true);

    const com = run("https://aprenda-javascript.vitorhcesar.com.br/?fbclid=AbC.1", { consent: true });
    assert.equal(com.touch?.fbclid, "AbC.1");
  });

  it("visita sem parâmetro não grava nem apaga o cookie", () => {
    const first = run("https://aprenda-javascript.vitorhcesar.com.br/?utm_source=ig");
    const header = first.writes[0].split(";")[0];
    const again = run("https://aprenda-javascript.vitorhcesar.com.br/", { cookieHeader: header });

    assert.equal(again.writes.length, 0);
    assert.equal(again.touch?.utm_source, "ig");
  });

  it("último clique com parâmetro vence", () => {
    const first = run("https://aprenda-javascript.vitorhcesar.com.br/?utm_source=ig");
    const header = first.writes[0].split(";")[0];
    const next = run("https://aprenda-javascript.vitorhcesar.com.br/?utm_source=fb", { cookieHeader: header });

    assert.equal(next.writes.length, 1);
    assert.equal(next.touch?.utm_source, "fb");
  });

  it("recarregar a mesma URL não regrava", () => {
    const first = run("https://aprenda-javascript.vitorhcesar.com.br/?utm_source=ig");
    const header = first.writes[0].split(";")[0];
    const reload = run("https://aprenda-javascript.vitorhcesar.com.br/?utm_source=ig", { cookieHeader: header });

    assert.equal(reload.writes.length, 0);
  });

  it("aceitar o consentimento depois guarda o fbclid sem perder o resto", () => {
    const first = run("https://aprenda-javascript.vitorhcesar.com.br/?utm_source=ig&fbclid=Zz9");
    const header = first.writes[0].split(";")[0];
    const after = run("https://aprenda-javascript.vitorhcesar.com.br/?utm_source=ig&fbclid=Zz9", {
      consent: true,
      cookieHeader: header,
    });

    assert.equal(after.writes.length, 1);
    assert.equal(after.touch?.fbclid, "Zz9");
    assert.equal(after.touch?.utm_source, "ig");
  });

  it("não define Domain fora de vitorhcesar.com.br e ignora cookie inválido", () => {
    const cookie = formatAttributionCookie({
      touch: { touchedAtMs: 1 },
      hostname: "localhost",
      secure: false,
    });
    assert.doesNotMatch(cookie, /Domain=/);
    assert.doesNotMatch(cookie, /Secure/);
    assert.equal(parseAttributionTouch("%7Bnao-json"), null);
    assert.equal(readAttributionTouchFromCookieHeader("outro=1"), null);
  });
});
