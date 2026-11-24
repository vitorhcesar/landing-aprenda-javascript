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
fbq('track', 'ViewContent', {content_name: 'Aprenda Python de uma vez por todas', content_type: 'product', value: 37, currency: 'BRL'});
`.trim();
}

export function Consentimento() {
  const pixelId = idDoPixel();
  const [escolha, setEscolha] = useState<Escolha | "inicial">("inicial");
  const [pronto, setPronto] = useState(false);
  const [heroNaTela, setHeroNaTela] = useState(true);
  const [reduzMovimento, setReduzMovimento] = useState(false);
  const [barraPresente, setBarraPresente] = useState(false);
  const [barraVisivel, setBarraVisivel] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setEscolha(pixelId ? lerEscolha() : "recusado");
    }, 0);
    return () => window.clearTimeout(timer);
  }, [pixelId]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const aplicar = () => setReduzMovimento(media.matches);
    aplicar();
    media.addEventListener("change", aplicar);
    return () => media.removeEventListener("change", aplicar);
  }, []);

  useEffect(() => {
    const alvo = document.querySelector<HTMLElement>("[data-cta='hero']");
    if (!alvo) return;

    const observer = new IntersectionObserver(([entry]) => {
      setHeroNaTela(Boolean(entry?.isIntersecting));
    });
    observer.observe(alvo);
    return () => observer.disconnect();
  }, []);

  const mostrarBanner = Boolean(pixelId) && escolha === "pendente";
  const pedirBarra = !mostrarBanner && !heroNaTela;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (reduzMovimento) {
        setBarraPresente(pedirBarra);
        setBarraVisivel(pedirBarra);
        return;
      }
      if (pedirBarra) {
        setBarraPresente(true);
        return;
      }
      setBarraVisivel(false);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [pedirBarra, reduzMovimento]);

  useEffect(() => {
    if (reduzMovimento || !barraPresente || !pedirBarra) return;
    let segundo = 0;
    const primeiro = window.requestAnimationFrame(() => {
      segundo = window.requestAnimationFrame(() => setBarraVisivel(true));
    });
    return () => {
      window.cancelAnimationFrame(primeiro);
      window.cancelAnimationFrame(segundo);
    };
  }, [barraPresente, pedirBarra, reduzMovimento]);

  useEffect(() => {
    if (pedirBarra || reduzMovimento || !barraPresente) return;
    const timer = window.setTimeout(() => setBarraPresente(false), 280);
    return () => window.clearTimeout(timer);
  }, [pedirBarra, reduzMovimento, barraPresente]);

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
      if (!document.getElementById("dock-fixo")) {
        document.documentElement.style.setProperty("--dock", "0px");
      }
    };
  }, [escolha, barraPresente]);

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

  return (
    <>
      {pixelId && escolha === "aceito" ? (
        <Script id="meta-pixel" strategy="afterInteractive" onLoad={() => setPronto(true)}>
          {scriptDoPixel(pixelId)}
        </Script>
      ) : null}
      <div id="dock-fixo" className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex flex-col">
        {mostrarBanner ? (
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
                  onClick={() => escolher("recusado")}
                >
                  Recusar
                </button>
                <button
                  type="button"
                  className="min-h-11 flex-1 rounded-xl bg-cta px-4 text-sm font-extrabold text-ink sm:flex-none md:flex-1"
                  onClick={() => escolher("aceito")}
                >
                  Aceitar
                </button>
              </div>
            </div>
          </div>
        ) : null}
        {mostrarBanner ? (
          <div aria-hidden="true" className="bg-[#0b1426] md:hidden" style={{ height: "env(safe-area-inset-bottom)" }} />
        ) : null}
        {barraPresente ? (
          <div
            className={`cta-flutuante flex justify-center px-5 pt-3 md:hidden${barraVisivel ? " esta-visivel" : ""}`}
            style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
          >
            <div
              aria-hidden="true"
              className="cta-flutuante-fundo"
              style={{
                backgroundImage:
                  "linear-gradient(to top, #0b1426 0, #0b1426 max(0.75rem, env(safe-area-inset-bottom)), rgba(11,20,38,0.94) calc(max(0.75rem, env(safe-area-inset-bottom)) + 12px), rgba(11,20,38,0) 100%)",
              }}
            />
            <a
              className="inline-flex min-h-12 max-w-full items-center justify-center gap-2 rounded-full bg-cta px-6 text-base font-extrabold text-ink shadow-[0_14px_30px_-12px_rgba(0,0,0,0.8)]"
              href={CHECKOUT_URL}
              data-cta="rodape-fixo"
              aria-hidden={barraVisivel ? undefined : true}
              tabIndex={barraVisivel ? undefined : -1}
            >
              <span className="whitespace-nowrap">Quero a apostila por R$ 37</span>
              <svg
                aria-hidden="true"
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
