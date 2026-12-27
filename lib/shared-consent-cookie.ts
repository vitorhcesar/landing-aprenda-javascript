// Escolha de cookies de publicidade compartilhada entre os subdomínios de
// vitorhcesar.com.br (landings e loja). Mesmo nome, valores e prazo do cookie
// que a VH Store lê no checkout: 1 = aceitou, 0 = recusou, 400 dias.
export const SHARED_CONSENT_COOKIE = "vh_consent";
export const SHARED_CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 400;

const GRANTED = "1";
const REFUSED = "0";

// Mesma regra de domínio do cookie de atribuição vh_attr.
export function resolveSharedConsentCookieDomain(hostname: string): string | null {
  const host = hostname.toLowerCase();
  if (host === "vitorhcesar.com.br" || host.endsWith(".vitorhcesar.com.br")) {
    return ".vitorhcesar.com.br";
  }
  return null;
}

export function formatSharedConsentCookie(input: {
  granted: boolean;
  hostname: string;
  secure: boolean;
}): string {
  const domain = resolveSharedConsentCookieDomain(input.hostname);
  const parts = [
    `${SHARED_CONSENT_COOKIE}=${input.granted ? GRANTED : REFUSED}`,
    "Path=/",
    `Max-Age=${SHARED_CONSENT_MAX_AGE_SECONDS}`,
    "SameSite=Lax",
  ];
  if (domain) parts.push(`Domain=${domain}`);
  if (input.secure) parts.push("Secure");
  return parts.join("; ");
}

// true = aceitou, false = recusou, null = ainda não escolheu (ou valor desconhecido).
// Se houver mais de um vh_consent (ex.: um antigo só do host e o compartilhado),
// a recusa vence.
export function readSharedConsentCookie(cookieHeader: string | null | undefined): boolean | null {
  let result: boolean | null = null;
  for (const part of (cookieHeader ?? "").split(";")) {
    const separator = part.indexOf("=");
    if (separator < 0) continue;
    if (part.slice(0, separator).trim() !== SHARED_CONSENT_COOKIE) continue;
    const value = part.slice(separator + 1).trim();
    if (value === REFUSED) return false;
    if (value === GRANTED) result = true;
  }
  return result;
}
