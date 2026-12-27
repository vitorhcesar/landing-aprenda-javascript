"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { ATTRIBUTION_RECAPTURE_EVENT } from "@/components/attribution-capture";
import { armCheckoutHref, useCheckoutHref } from "@/components/checkout-href";
import { pricing } from "@/data/pricing";
import { APOSTILA_VIEW_CONTENT } from "@/lib/meta-product";
import {
  formatSharedConsentCookie,
  readSharedConsentCookie,
} from "@/lib/shared-consent-cookie";

const STORAGE_KEY = "aprenda-javascript-cookies";

type Choice = "accepted" | "declined" | "pending";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    // Uma abertura de página, mesmo se o efeito rodar de novo.
    __aprendaJavascriptMetaPage?: boolean;
  }
}

// Sobrevive ao remount do StrictMode, ao contrário de um ref.
const seenSections = new Set<string>();

function pixelIdFromEnv() {
  const id = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() ?? "";
  return /^\d{5,20}$/.test(id) ? id : "";
}

function readChoice(): Choice {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    // Valores antigos continuam válidos para não pedir o consentimento de novo.
    if (stored === "accepted" || stored === "aceito") return "accepted";
    if (stored === "declined" || stored === "recusado") return "declined";
  } catch {
    return "pending";
  }
  return "pending";
}

function saveChoice(stored: Exclude<Choice, "pending">) {
  try {
    localStorage.setItem(STORAGE_KEY, stored);
  } catch {
    // a escolha segue no estado da página
  }
}

function readSharedChoice(): boolean | null {
  try {
    return readSharedConsentCookie(document.cookie);
  } catch {
    return null;
  }
}

// Grava vh_consent no domínio pai para a loja e as outras landings lerem a escolha.
function writeSharedChoice(granted: boolean) {
  try {
    document.cookie = formatSharedConsentCookie({
      granted,
      hostname: window.location.hostname,
      secure: window.location.protocol === "https:",
    });
  } catch {
    // sem cookie a escolha continua no armazenamento local desta landing
  }
}

// Escolha desta landing; se ainda não houver, adota a escolha feita em outro
// subdomínio (loja ou landing do Python) pelo cookie compartilhado vh_consent.
// Aceite e recusa são adotados do mesmo jeito. Nada é aceito sem escolha explícita.
function resolveInitialChoice(): { choice: Choice; adoptedShared: boolean } {
  const local = readChoice();
  const shared = readSharedChoice();

  // Recusa feita em outro subdomínio vale aqui também: não carrega o pixel
  // contra uma recusa explícita, mesmo que esta landing tenha um aceite antigo.
  if (shared === false) {
    if (local !== "declined") saveChoice("declined");
    return { choice: "declined", adoptedShared: local !== "declined" };
  }

  if (local === "pending") {
    if (shared === null) return { choice: "pending", adoptedShared: false };
    saveChoice("accepted");
    return { choice: "accepted", adoptedShared: true };
  }

  // Escolha antiga feita só nesta landing: publica no cookie compartilhado
  // para o checkout enxergar, sem sobrescrever uma escolha já compartilhada.
  if (shared === null) writeSharedChoice(local === "accepted");
  return { choice: local, adoptedShared: false };
}

function pixelScript(pixelId: string) {
  return `
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${pixelId}');
`.trim();
}

export function Consent() {
  const pixelId = pixelIdFromEnv();
  const checkoutHref = useCheckoutHref();
  const [choice, setChoice] = useState<Choice | "initial">("initial");
  const [ready, setReady] = useState(false);
  const [heroOnScreen, setHeroOnScreen] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [barMounted, setBarMounted] = useState(false);
  const [barVisible, setBarVisible] = useState(false);
  const floatingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!pixelId) {
        setChoice("declined");
        return;
      }
      const initial = resolveInitialChoice();
      setChoice(initial.choice);
      // A captura de atribuição roda antes e só olha o armazenamento local.
      if (initial.adoptedShared) {
        window.dispatchEvent(new Event(ATTRIBUTION_RECAPTURE_EVENT));
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [pixelId]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const target = document.querySelector<HTMLElement>("[data-cta='hero']");
    if (!target) return;

    const observer = new IntersectionObserver(([entry]) => {
      setHeroOnScreen(Boolean(entry?.isIntersecting));
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const showBanner = Boolean(pixelId) && choice === "pending";
  const wantBar = !showBanner && !heroOnScreen;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (reduceMotion) {
        setBarMounted(wantBar);
        setBarVisible(wantBar);
        return;
      }
      if (wantBar) {
        setBarMounted(true);
        return;
      }
      setBarVisible(false);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [wantBar, reduceMotion]);

  useEffect(() => {
    if (reduceMotion || !barMounted || !wantBar) return;
    let second = 0;
    const first = window.requestAnimationFrame(() => {
      second = window.requestAnimationFrame(() => setBarVisible(true));
    });
    return () => {
      window.cancelAnimationFrame(first);
      window.cancelAnimationFrame(second);
    };
  }, [barMounted, wantBar, reduceMotion]);

  useEffect(() => {
    if (wantBar || reduceMotion || !barMounted) return;
    const node = floatingRef.current;
    const finish = () => setBarMounted(false);

    if (!node) {
      finish();
      return;
    }

    const onTransitionEnd = (event: TransitionEvent) => {
      if (event.target !== node) return;
      if (event.propertyName !== "opacity" && event.propertyName !== "transform") return;
      finish();
    };

    node.addEventListener("transitionend", onTransitionEnd);
    const fallback = window.setTimeout(finish, 320);
    return () => {
      node.removeEventListener("transitionend", onTransitionEnd);
      window.clearTimeout(fallback);
    };
  }, [wantBar, reduceMotion, barMounted]);

  const dockPaddingActive = showBanner || (barMounted && barVisible);

  useEffect(() => {
    const root = document.documentElement;

    if (!dockPaddingActive) {
      root.style.setProperty("--dock", "0px");
      return;
    }

    const dock = document.getElementById("sticky-dock");
    if (!dock) {
      root.style.setProperty("--dock", "0px");
      return;
    }

    const measure = () => {
      if (!dockPaddingActive) {
        root.style.setProperty("--dock", "0px");
        return;
      }
      root.style.setProperty("--dock", `${dock.offsetHeight}px`);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(dock);
    return () => {
      observer.disconnect();
    };
  }, [dockPaddingActive, choice, barMounted, barVisible, showBanner]);

  useEffect(() => {
    if (choice !== "accepted") return;
    const timer = window.setInterval(() => {
      if (!window.fbq) return;
      setReady(true);
      window.clearInterval(timer);
    }, 100);
    return () => window.clearInterval(timer);
  }, [choice]);

  useEffect(() => {
    if (!ready || !window.fbq) return;

    // PageView e ViewContent ficam na landing. InitiateCheckout é do checkout.
    if (!window.__aprendaJavascriptMetaPage) {
      window.__aprendaJavascriptMetaPage = true;
      window.fbq("track", "PageView");
      window.fbq("track", "ViewContent", APOSTILA_VIEW_CONTENT);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const sectionName = (entry.target as HTMLElement).dataset.section;
          if (!sectionName || seenSections.has(sectionName)) return;
          seenSections.add(sectionName);
          window.fbq?.("trackCustom", "SectionView", { section_name: sectionName });
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.35 },
    );

    document.querySelectorAll<HTMLElement>("[data-section]").forEach((element) => observer.observe(element));

    // ClickComprar é customizado de propósito: Lead e InitiateCheckout são
    // eventos padrão, e o checkout da loja já envia o início do checkout.
    const onPurchaseClick = (event: MouseEvent) => {
      const target = (event.target as Element | null)?.closest?.("[data-cta]");
      const location = target?.getAttribute("data-cta");
      if (!location) return;
      window.fbq?.("trackCustom", "ClickComprar", { cta_location: location });
    };

    document.addEventListener("click", onPurchaseClick, true);
    return () => {
      observer.disconnect();
      document.removeEventListener("click", onPurchaseClick, true);
    };
  }, [ready]);

  function choose(stored: Exclude<Choice, "pending">) {
    saveChoice(stored);
    writeSharedChoice(stored === "accepted");
    setChoice(stored);
    window.dispatchEvent(new Event(ATTRIBUTION_RECAPTURE_EVENT));
  }

  return (
    <>
      {pixelId && choice === "accepted" ? (
        <Script id="meta-pixel" strategy="afterInteractive" onLoad={() => setReady(true)}>
          {pixelScript(pixelId)}
        </Script>
      ) : null}
      <div
        id="sticky-dock"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex flex-col bg-transparent"
      >
        {showBanner ? (
          <div
            role="region"
            aria-label="Consentimento de cookies"
            className="pointer-events-auto border-t border-accent/25 bg-[#101c34] px-4 py-3 md:pointer-events-auto md:mb-[max(1.5rem,env(safe-area-inset-bottom))] md:mr-[max(1.5rem,env(safe-area-inset-right))] md:w-[min(400px,calc(100%-3rem))] md:max-w-[400px] md:self-end md:rounded-2xl md:border md:border-accent/25 md:bg-ink md:shadow-[0_16px_32px_-18px_rgba(5,10,22,0.72)]"
          >
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between md:max-w-none md:flex-col md:items-stretch md:gap-3">
              <p className="text-sm leading-relaxed text-soft">
                Usamos o pixel da Meta para medir visitas e cliques de compra. Ele só carrega se você aceitar.
              </p>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  className="min-h-11 flex-1 rounded-xl border border-white/20 px-4 text-sm font-extrabold text-white sm:flex-none md:flex-1"
                  onClick={() => choose("declined")}
                >
                  Recusar
                </button>
                <button
                  type="button"
                  className="min-h-11 flex-1 rounded-xl bg-cta px-4 text-sm font-extrabold text-ink sm:flex-none md:flex-1"
                  onClick={() => choose("accepted")}
                >
                  Aceitar
                </button>
              </div>
            </div>
          </div>
        ) : null}
        {showBanner ? (
          <div aria-hidden="true" className="bg-[#0b1426] md:hidden" style={{ height: "env(safe-area-inset-bottom)" }} />
        ) : null}
        {barMounted ? (
          <div
            ref={floatingRef}
            className={`floating-cta flex justify-center px-4 pt-3 md:hidden${barVisible ? " is-visible" : ""}`}
            style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
            inert={barVisible ? undefined : true}
            aria-hidden={barVisible ? undefined : true}
          >
            <div
              aria-hidden="true"
              className="floating-cta-backdrop"
              style={{
                backgroundImage:
                  "linear-gradient(to top, #0b1426 0, #0b1426 max(0.75rem, env(safe-area-inset-bottom)), rgba(11,20,38,0.94) calc(max(0.75rem, env(safe-area-inset-bottom)) + 12px), rgba(11,20,38,0) 100%)",
              }}
            />
            <a
              className="sticky-bar-cta inline-flex min-h-[52px] w-full max-w-[min(100%,24rem)] items-center justify-center gap-2 rounded-full bg-cta px-4 text-[14px] font-extrabold tracking-tight text-ink shadow-[0_14px_30px_-12px_rgba(0,0,0,0.8)] sm:px-5 sm:text-[15px]"
              href={checkoutHref}
              data-cta="sticky-bar"
              onPointerDown={armCheckoutHref}
              onFocus={armCheckoutHref}
              aria-hidden={barVisible ? undefined : true}
              tabIndex={barVisible ? undefined : -1}
            >
              <span className="whitespace-nowrap">
                Quero a apostila por {pricing.currentShort}
              </span>
              <svg
                aria-hidden="true"
                className="shrink-0"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        ) : null}
      </div>
    </>
  );
}
