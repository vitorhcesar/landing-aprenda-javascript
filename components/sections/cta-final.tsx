import { type CSSProperties } from "react";
import { ApoioGarantia } from "@/components/apoio-garantia";
import { Caixas } from "@/components/caixas";
import { CtaLink } from "@/components/cta-link";
import { RastroSecao } from "@/components/rastro-secao";
import { Copy } from "@/components/rich-text";
import { ctaFinal } from "@/data/conteudo";
import { chuva } from "@/data/hero";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/data/site";

const colunas = [4, 16, 29, 44, 58, 73, 88];

export function CtaFinal() {
  return (
    <section
      id="comecar"
      data-secao="fechamento"
      className="cta-fecho relative isolate overflow-hidden bg-ink px-5 py-12 sm:px-8 md:py-20"
      style={{ "--mx": 0.5, "--my": 0.28 } as CSSProperties}
    >
      <div className="chuva" aria-hidden="true">
        {colunas.map((left, index) => (
          <span
            key={left}
            style={
              {
                left: `${left}%`,
                "--dur": `${18 + (index % 5) * 3}s`,
                "--delay": `${-index * 1.6}s`,
              } as CSSProperties
            }
          >
            {chuva[index % chuva.length]}
          </span>
        ))}
      </div>
      <div className="cta-spot" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />
      <RastroSecao id="comecar" />
      <div className="relative z-[1] mx-auto flex w-full max-w-3xl flex-col items-center gap-8 text-center">
        <div className="caixas-inclina">
          <div className="caixas-flutua">
            <Caixas tamanho="sm" />
          </div>
        </div>
        <h2 className="text-balance text-[clamp(1.75rem,4vw,2.8rem)] font-extrabold leading-[1.12] tracking-[-0.03em]">
          {ctaFinal.titulo}
        </h2>
        <Copy text={ctaFinal.texto} />
        <ol className="relative flex w-full max-w-lg items-center justify-between gap-2" aria-label="Do print ao projeto final">
          <span className="absolute top-1/2 right-3 left-3 h-px -translate-y-1/2 bg-accent/25" aria-hidden="true" />
          <span
            className="mini-trilha-linha absolute top-1/2 right-3 left-3 h-px -translate-y-1/2 bg-gradient-to-r from-accent to-cta"
            aria-hidden="true"
          />
          {ctaFinal.trilha.map((passo) => (
            <li
              key={passo}
              className="relative rounded-full border border-accent/30 bg-ink px-2.5 py-1.5 text-[11px] font-bold whitespace-nowrap sm:px-3 sm:text-sm"
            >
              {passo}
            </li>
          ))}
        </ol>
        <div className="flex flex-col items-center gap-3">
          <CtaLink local="final" className="btn-sheen-once">
            {ctaFinal.cta}
          </CtaLink>
          <ApoioGarantia />
        </div>
        <p className="max-w-xl text-sm leading-relaxed text-soft">
          {ctaFinal.apoio}{" "}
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
      <footer className="relative z-[1] mx-auto mt-16 flex w-full max-w-6xl flex-col items-center gap-2 border-t border-accent/15 pt-8 text-center text-sm text-soft">
        <p className="font-bold text-white">Vítor H. Cesar · Desenvolvedor Full Stack</p>
        <a
          href={INSTAGRAM_URL}
          className="font-bold text-accent underline decoration-accent/40 underline-offset-4"
          target="_blank"
          rel="noopener noreferrer"
        >
          {INSTAGRAM_HANDLE}
        </a>
      </footer>
    </section>
  );
}
