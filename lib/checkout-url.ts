import { CHECKOUT_URL } from "@/data/site";

// O pixel grava _fbc no host da landing. A loja está noutro host e
// remonta o cookie a partir do fbclid da URL do checkout. src e sck são os
// parâmetros extras da Utmify que a loja grava junto com as UTMs.
const ATTRIBUTION_PARAMS = [
  "fbclid",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "utm_id",
  "src",
  "sck",
] as const;

export function withAttribution(checkoutUrl: string, search: string): string {
  const incoming = new URLSearchParams(search);
  const target = new URL(checkoutUrl);
  let changed = false;

  for (const key of ATTRIBUTION_PARAMS) {
    const value = incoming.get(key)?.trim();
    if (!value || target.searchParams.has(key)) continue;
    target.searchParams.append(key, value);
    changed = true;
  }

  return changed ? target.toString() : checkoutUrl;
}

export function checkoutHrefFromLocation(search: string): string {
  return withAttribution(CHECKOUT_URL, search);
}
