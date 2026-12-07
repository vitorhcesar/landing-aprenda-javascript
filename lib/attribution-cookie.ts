// Cookie vh_attr: mesmo formato e mesma regra da loja (loja.vitorhcesar.com.br).
// Último clique com parâmetro de campanha vence; visita sem parâmetro não
// apaga nem altera o que já estava guardado. Vale 30 dias, no domínio
// .vitorhcesar.com.br, para a loja ler no checkout.

export const ATTRIBUTION_COOKIE = "vh_attr";
export const ATTRIBUTION_COOKIE_MAX_AGE_SECONDS = 30 * 24 * 60 * 60;

const TEXT_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "src",
  "sck",
] as const;

type TextKey = (typeof TEXT_KEYS)[number];

export type AttributionTouch = Partial<Record<TextKey, string>> & {
  // Valor do fbclid só com consentimento de publicidade.
  fbclid?: string;
  // A visita veio com fbclid (com ou sem consentimento). Não identifica ninguém.
  hasFbclid?: boolean;
  landingPath?: string;
  referrerHost?: string;
  touchedAtMs: number;
};

const MAX_TEXT_LENGTH = 300;
const FBCLID_PATTERN = /^[A-Za-z0-9._-]{1,255}$/;
const HOST_PATTERN = /^[a-z0-9.-]{1,253}(:\d{1,5})?$/;

function readText(value: unknown, max = MAX_TEXT_LENGTH): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.replace(/[\u0000-\u001f\u007f]/g, "").trim();
  return trimmed ? trimmed.slice(0, max) : undefined;
}

function readHost(value: unknown): string | undefined {
  const text = readText(value, 253)?.toLowerCase();
  return text && HOST_PATTERN.test(text) ? text : undefined;
}

function readReferrerHost(referrer: string | null | undefined): string | undefined {
  if (!referrer) return undefined;
  try {
    const url = new URL(referrer);
    if (url.protocol !== "https:" && url.protocol !== "http:") return undefined;
    return readHost(url.host);
  } catch {
    return undefined;
  }
}

export function hasCampaignParams(params: URLSearchParams): boolean {
  return (
    TEXT_KEYS.some((key) => Boolean(readText(params.get(key)))) ||
    Boolean(readText(params.get("fbclid")))
  );
}

export function buildAttributionTouch(input: {
  url: string;
  referrer?: string | null;
  advertisingConsent: boolean;
  nowMs: number;
}): AttributionTouch | null {
  let url: URL;
  try {
    url = new URL(input.url);
  } catch {
    return null;
  }

  const params = url.searchParams;
  if (!hasCampaignParams(params)) return null;

  const touch: AttributionTouch = { touchedAtMs: input.nowMs };

  for (const key of TEXT_KEYS) {
    const value = readText(params.get(key));
    if (value) touch[key] = value;
  }

  const fbclid = readText(params.get("fbclid"), 255);
  if (fbclid && FBCLID_PATTERN.test(fbclid)) {
    touch.hasFbclid = true;
    if (input.advertisingConsent) touch.fbclid = fbclid;
  }

  const path = readText(url.pathname, 300);
  if (path?.startsWith("/")) touch.landingPath = path;

  const referrerHost = readReferrerHost(input.referrer);
  if (referrerHost && referrerHost !== url.host.toLowerCase()) {
    touch.referrerHost = referrerHost;
  }

  return touch;
}

export function serializeAttributionTouch(touch: AttributionTouch): string {
  return encodeURIComponent(JSON.stringify(touch));
}

export function parseAttributionTouch(raw: string | null | undefined): AttributionTouch | null {
  if (!raw || raw.length > 4000) return null;

  let value: unknown;
  try {
    value = JSON.parse(decodeURIComponent(raw));
  } catch {
    return null;
  }
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;

  const record = value as Record<string, unknown>;
  const touchedAtMs = record.touchedAtMs;
  if (typeof touchedAtMs !== "number" || !Number.isFinite(touchedAtMs) || touchedAtMs <= 0) {
    return null;
  }

  const touch: AttributionTouch = { touchedAtMs: Math.floor(touchedAtMs) };

  for (const key of TEXT_KEYS) {
    const text = readText(record[key]);
    if (text) touch[key] = text;
  }

  const fbclid = readText(record.fbclid, 255);
  if (fbclid && FBCLID_PATTERN.test(fbclid)) touch.fbclid = fbclid;
  if (record.hasFbclid === true || touch.fbclid) touch.hasFbclid = true;

  const landingPath = readText(record.landingPath, 300);
  if (landingPath?.startsWith("/")) touch.landingPath = landingPath;

  const referrerHost = readHost(record.referrerHost);
  if (referrerHost) touch.referrerHost = referrerHost;

  return touch;
}

export function readAttributionTouchFromCookieHeader(
  cookieHeader: string | null | undefined,
): AttributionTouch | null {
  if (!cookieHeader) return null;

  for (const part of cookieHeader.split(";")) {
    const [rawName, ...rest] = part.trim().split("=");
    if (rawName === ATTRIBUTION_COOKIE) return parseAttributionTouch(rest.join("="));
  }
  return null;
}

function sameCampaign(a: AttributionTouch, b: AttributionTouch): boolean {
  return TEXT_KEYS.every((key) => a[key] === b[key]);
}

export function mergeAttributionTouch(
  current: AttributionTouch | null,
  next: AttributionTouch | null,
): AttributionTouch | null {
  if (!next) return current;

  if (current && !next.fbclid && current.fbclid && next.hasFbclid && sameCampaign(current, next)) {
    // Mesmo clique relido sem consentimento: não perde o fbclid já guardado.
    return { ...next, fbclid: current.fbclid };
  }
  return next;
}

export function resolveAttributionCookieDomain(hostname: string): string | null {
  const host = hostname.toLowerCase();
  if (host === "vitorhcesar.com.br" || host.endsWith(".vitorhcesar.com.br")) {
    return ".vitorhcesar.com.br";
  }
  return null;
}

export function formatAttributionCookie(input: {
  touch: AttributionTouch;
  hostname: string;
  secure: boolean;
}): string {
  const domain = resolveAttributionCookieDomain(input.hostname);
  const parts = [
    `${ATTRIBUTION_COOKIE}=${serializeAttributionTouch(input.touch)}`,
    "Path=/",
    `Max-Age=${ATTRIBUTION_COOKIE_MAX_AGE_SECONDS}`,
    "SameSite=Lax",
  ];
  if (domain) parts.push(`Domain=${domain}`);
  if (input.secure) parts.push("Secure");
  return parts.join("; ");
}

export function captureAttribution(input: {
  href: string;
  referrer: string;
  hostname: string;
  secure: boolean;
  advertisingConsent: boolean;
  cookieHeader: string;
  nowMs: number;
  writeCookie: (cookie: string) => void;
}): AttributionTouch | null {
  const current = readAttributionTouchFromCookieHeader(input.cookieHeader);
  const next = buildAttributionTouch({
    url: input.href,
    referrer: input.referrer,
    advertisingConsent: input.advertisingConsent,
    nowMs: input.nowMs,
  });
  if (!next) return current;

  const merged = mergeAttributionTouch(current, next);
  if (!merged) return current;

  // Mesmo clique relido (ex.: F5): mantém o momento original do clique.
  const unchanged =
    current &&
    JSON.stringify({ ...current, touchedAtMs: 0 }) === JSON.stringify({ ...merged, touchedAtMs: 0 });
  if (unchanged) return current;

  input.writeCookie(
    formatAttributionCookie({ touch: merged, hostname: input.hostname, secure: input.secure }),
  );
  return merged;
}
