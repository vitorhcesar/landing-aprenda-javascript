"use client";

import { useState, type KeyboardEvent } from "react";
import { Rich } from "@/components/rich-text";
import { faq } from "@/data/faq";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/data/site";

export function Faq() {
  const [aberto, setAberto] = useState<number | null>(null);

  function aoTeclado(event: KeyboardEvent<HTMLDivElement>) {
    const alvo = event.target;
    if (!(alvo instanceof HTMLButtonElement)) return;
    const botoes = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>("button[aria-expanded]"),
    );
    const indice = botoes.indexOf(alvo);
    if (indice < 0) return;
    let proximo = indice;
    if (event.key === "ArrowDown") proximo = Math.min(botoes.length - 1, indice + 1);
    else if (event.key === "ArrowUp") proximo = Math.max(0, indice - 1);
    else if (event.key === "Home") proximo = 0;
    else if (event.key === "End") proximo = botoes.length - 1;
    else return;
    event.preventDefault();
    botoes[proximo]?.focus();
  }

  return (
    <section id="faq" data-secao="faq" className="scroll-mt-8 bg-[#101c34] px-5 py-8 sm:px-8 md:py-16">
      <div className="mx-auto w-full max-w-3xl">
        <h2 className="text-balance text-[clamp(1.75rem,4vw,2.8rem)] font-extrabold leading-[1.12] tracking-[-0.03em]">
          Perguntas que costumam aparecer
        </h2>
        <div className="mt-8 divide-y divide-accent/15 border-y border-accent/15" onKeyDown={aoTeclado}>
          {faq.map((item, index) => {
            const abertoAgora = aberto === index;
            return (
              <div key={item.pergunta}>
                <h3>
                  <button
                    id={`faq-botao-${index}`}
                    type="button"
                    className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left text-base font-extrabold md:text-lg"
                    aria-expanded={abertoAgora}
                    aria-controls={`faq-painel-${index}`}
                    onClick={() => setAberto(abertoAgora ? null : index)}
                  >
                    {item.pergunta}
                    <span className="faq-mais text-accent" aria-hidden="true">
                      <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M10 4v12M4 10h12" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-painel-${index}`}
                  className="faq-painel"
                  role="region"
                  aria-labelledby={`faq-botao-${index}`}
                  data-aberto={abertoAgora ? "true" : "false"}
                >
                  <div className="overflow-hidden" inert={abertoAgora ? undefined : true}>
                    <p className="pb-5 text-[16px] leading-relaxed text-soft">
                      <Rich text={item.resposta} />
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-6 text-[16px] leading-relaxed text-soft">
          Ainda com dúvida? Me chama no Instagram{" "}
          <a
            href={INSTAGRAM_URL}
            className="font-bold text-accent underline decoration-accent/40 underline-offset-4"
            target="_blank"
            rel="noopener noreferrer"
          >
            {INSTAGRAM_HANDLE}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
