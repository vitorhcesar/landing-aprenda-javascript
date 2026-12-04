"use client";

import { useSyncExternalStore } from "react";
import { CHECKOUT_URL } from "@/data/site";
import { checkoutHrefFromLocation } from "@/lib/checkout-url";

function subscribe() {
  return () => {};
}

function checkoutHref() {
  return checkoutHrefFromLocation(window.location.search);
}

function serverCheckoutHref() {
  return CHECKOUT_URL;
}

export function useCheckoutHref() {
  return useSyncExternalStore(subscribe, checkoutHref, serverCheckoutHref);
}

// Atualiza o href antes do clique, do foco e do "abrir em nova aba".
export function armCheckoutHref(event: { currentTarget: HTMLAnchorElement }) {
  event.currentTarget.href = checkoutHref();
}
