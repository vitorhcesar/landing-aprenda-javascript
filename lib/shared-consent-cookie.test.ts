import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  SHARED_CONSENT_MAX_AGE_SECONDS,
  formatSharedConsentCookie,
  readSharedConsentCookie,
  resolveSharedConsentCookieDomain,
} from "./shared-consent-cookie";

describe("cookie vh_consent compartilhado", () => {
  it("grava 1 no aceite e 0 na recusa, no domínio pai, por 400 dias", () => {
    assert.equal(SHARED_CONSENT_MAX_AGE_SECONDS, 60 * 60 * 24 * 400);
    assert.equal(
      formatSharedConsentCookie({
        granted: true,
        hostname: "aprenda-javascript.vitorhcesar.com.br",
        secure: true,
      }),
      "vh_consent=1; Path=/; Max-Age=34560000; SameSite=Lax; Domain=.vitorhcesar.com.br; Secure",
    );
    assert.equal(
      formatSharedConsentCookie({
        granted: false,
        hostname: "vitorhcesar.com.br",
        secure: true,
      }),
      "vh_consent=0; Path=/; Max-Age=34560000; SameSite=Lax; Domain=.vitorhcesar.com.br; Secure",
    );
  });

  it("omite Domain fora de vitorhcesar.com.br e Secure fora de HTTPS", () => {
    assert.equal(resolveSharedConsentCookieDomain("localhost"), null);
    assert.equal(resolveSharedConsentCookieDomain("evil-vitorhcesar.com.br"), null);
    assert.equal(resolveSharedConsentCookieDomain("preview.vercel.app"), null);
    assert.equal(
      formatSharedConsentCookie({ granted: true, hostname: "localhost", secure: false }),
      "vh_consent=1; Path=/; Max-Age=34560000; SameSite=Lax",
    );
  });

  it("lê só 1 e 0, e a recusa vence quando há cookies duplicados", () => {
    assert.equal(readSharedConsentCookie(null), null);
    assert.equal(readSharedConsentCookie(""), null);
    assert.equal(readSharedConsentCookie("vh_consent=yes"), null);
    assert.equal(readSharedConsentCookie("vh_consent=1"), true);
    assert.equal(readSharedConsentCookie("vh_attr=x; vh_consent=0; theme=dark"), false);
    assert.equal(readSharedConsentCookie("vh_consent=1; vh_consent=0"), false);
    assert.equal(readSharedConsentCookie("vh_consent=0; vh_consent=1"), false);
    assert.equal(readSharedConsentCookie("xvh_consent=0; vh_consent=1"), true);
  });
});
