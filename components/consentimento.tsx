"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { CHECKOUT_URL } from "@/data/site";

const CHAVE = "aprenda-python-cookies";

type Escolha = "aceito" | "recusado" | "pendente";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

function idDoPixel() {
  const id = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() ?? "";
  return /^\d{5,20}$/.test(id) ? id : "";
}

function lerEscolha(): Escolha {
  try {
    const valor = localStorage.getItem(CHAVE);
    if (valor === "aceito" || valor === "recusado") return valor;
  } catch {
    return "pendente";
  }
  return "pendente";
}

function gravarEscolha(valor: Exclude<Escolha, "pendente">) {
  try {
    localStorage.setItem(CHAVE, valor);
  } catch {
    // a escolha segue no estado da página
  }
}

function scriptDoPixel(pixelId: string) {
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
fbq('track', 'PageView');
fbq('track', 'ViewContent', {content_name: 'Aprenda Python de uma vez por todas', content_type: 'product', value: 44, currency: 'BRL'});
`.trim();
}

export function Consentimento() {
  const pixelId = idDoPixel();
  const [escolha, setEscolha] = useState<Escolha | "inicial">("inicial");
  const [pronto, setPronto] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setEscolha(pixelId ? lerEscolha() : "recusado");
    }, 0);
    return () => window.clearTimeout(timer);
  }, [pixelId]);

  useEffect(() => {
    const dock = document.getElementById("dock-fixo");
    if (!dock) return;

    const medir = () => {
      document.documentElement.style.setProperty("--dock", `${dock.offsetHeight}px`);
    };

    medir();
    const observer = new ResizeObserver(medir);
    observer.observe(dock);
    return () => {
      observer.disconnect();
      document.documentElement.style.setProperty("--dock", "0px");
    };
  }, [escolha]);

  useEffect(() => {
    if (escolha !== "aceito") return;
    const timer = window.setInterval(() => {
      if (!window.fbq) return;
      setPronto(true);
      window.clearInterval(timer);
    }, 100);
    return () => window.clearInterval(timer);
  }, [escolha]);

  useEffect(() => {
    if (!pronto) return;

    const vistos = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const nome = (entry.target as HTMLElement).dataset.secao;
          if (!nome || vistos.has(nome)) return;
          vistos.add(nome);
          window.fbq?.("trackCustom", "SectionView", { section_name: nome });
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.35 },
    );

    document.querySelectorAll<HTMLElement>("[data-secao]").forEach((elemento) => observer.observe(elemento));

    const noClique = (event: MouseEvent) => {
      const alvo = (event.target as Element | null)?.closest?.("[data-cta]");
      const local = alvo?.getAttribute("data-cta");
      if (!local) return;
      window.fbq?.("track", "InitiateCheckout", { cta_location: local });
    };

    document.addEventListener("click", noClique, true);
    return () => {
      observer.disconnect();
      document.removeEventListener("click", noClique, true);
    };
  }, [pronto]);

  function escolher(valor: Exclude<Escolha, "pendente">) {
    gravarEscolha(valor);
    setEscolha(valor);
  }

  const mostrarBanner = Boolean(pixelId) && escolha === "pendente";

  return (
    <>
      {pixelId && escolha === "aceito" ? (
        <Script id="meta-pixel" strategy="afterInteractive" onLoad={() => setPronto(true)}>
          {scriptDoPixel(pixelId)}
        </Script>
      ) : null}
      <div id="dock-fixo" className="fixed inset-x-0 bottom-0 z-40 flex flex-col">
        {mostrarBanner ? (
          <div
            role="region"
            aria-label="Consentimento de cookies"
            className="border-t border-accent/25 bg-[#101c34]/95 px-4 py-3 backdrop-blur-md md:pb-[max(0.75rem,env(safe-area-inset-bottom))]"
          >
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm leading-relaxed text-soft">
                Usamos o pixel da Meta para medir visitas e cliques de compra. Ele só carrega se você aceitar.
              </p>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  className="min-h-11 flex-1 rounded-xl border border-white/20 px-4 text-sm font-extrabold text-white sm:flex-none"
                  onClick={() => escolher("recusado")}
                >
                  Recusar
                </button>
                <button
                  type="button"
                  className="min-h-11 flex-1 rounded-xl bg-cta px-4 text-sm font-extrabold text-ink sm:flex-none"
                  onClick={() => escolher("aceito")}
                >
                  Aceitar
                </button>
              </div>
            </div>
          </div>
        ) : null}
        <a className="bg-cta text-ink md:hidden" href={CHECKOUT_URL} data-cta="rodape-fixo">
          <span className="flex min-h-14 items-center justify-center gap-2 px-4 text-base font-extrabold">
            Quero o combo por R$ 44
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
          <span aria-hidden="true" className="block" style={{ height: "env(safe-area-inset-bottom)" }} />
        </a>
      </div>
    </>
  );
}
