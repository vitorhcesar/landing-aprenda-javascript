"use client";

import { useState } from "react";
import { Rich } from "@/components/rich-text";
import { faq } from "@/data/faq";

export function Faq() {
  const [aberto, setAberto] = useState<number | null>(null);

  return (
    <section id="faq" data-secao="faq" className="scroll-mt-8 bg-ink px-5 py-16 sm:px-8 md:py-24">
      <div className="mx-auto w-full max-w-3xl">
        <h2 className="text-balance text-[clamp(1.75rem,4vw,2.8rem)] font-extrabold leading-[1.12] tracking-[-0.03em]">
          Perguntas que costumam aparecer
        </h2>
        <div className="mt-8 divide-y divide-accent/15 border-y border-accent/15">
          {faq.map((item, index) => {
            const abertoAgora = aberto === index;
            return (
              <div key={item.pergunta}>
                <h3>
                  <button
                    type="button"
                    className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left text-base font-extrabold md:text-lg"
                    aria-expanded={abertoAgora}
                    onClick={() => setAberto(abertoAgora ? null : index)}
                  >
                    {item.pergunta}
                    <span aria-hidden="true" className="text-2xl font-medium text-accent">
                      {abertoAgora ? "–" : "+"}
                    </span>
                  </button>
                </h3>
                {abertoAgora ? (
                  <p className="pb-5 text-[16px] leading-relaxed text-soft">
                    <Rich text={item.resposta} />
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
