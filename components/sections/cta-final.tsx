import { CtaLink } from "@/components/cta-link";
import { GuaranteeNote } from "@/components/guarantee-note";
import { ProductBox } from "@/components/product-box";
import { Copy } from "@/components/rich-text";
import { SectionPointer } from "@/components/section-pointer";
import { finalCta } from "@/data/content";
import { codeRain } from "@/data/hero";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/data/site";
import { type CSSProperties } from "react";

const columns = [4, 16, 29, 44, 58, 73, 88];

export function CtaFinal() {
  return (
    <section
      id="start"
      data-section="closing"
      className="closing relative isolate overflow-hidden bg-ink px-5 py-12 sm:px-8 md:py-20"
      style={{ "--mx": 0.5, "--my": 0.28 } as CSSProperties}
    >
      <div className="code-rain" aria-hidden="true">
        {columns.map((left, index) => (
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
            {codeRain[index % codeRain.length]}
          </span>
        ))}
      </div>
      <div className="cta-spot" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />
      <SectionPointer id="start" />
      <div className="relative z-[1] mx-auto flex w-full max-w-3xl flex-col items-center gap-8 text-center">
        <div className="box-tilt">
          <div className="box-float">
            <ProductBox size="sm" />
          </div>
        </div>
        <h2 className="text-balance text-[clamp(1.75rem,4vw,2.8rem)] font-extrabold leading-[1.12] tracking-[-0.03em]">
          {finalCta.title}
        </h2>
        <Copy text={finalCta.text} />
        <ol
          className="relative flex w-full max-w-lg items-center justify-between gap-2"
          aria-label="Do console.log ao projeto final"
        >
          <span
            className="absolute top-1/2 right-3 left-3 h-px -translate-y-1/2 bg-accent/25"
            aria-hidden="true"
          />
          <span
            className="mini-path-line absolute top-1/2 right-3 left-3 h-px -translate-y-1/2 bg-gradient-to-r from-accent to-cta"
            aria-hidden="true"
          />
          {finalCta.path.map((step) => (
            <li
              key={step}
              className="relative rounded-full border border-accent/30 bg-ink px-2.5 py-1.5 text-[11px] font-bold whitespace-nowrap sm:px-3 sm:text-sm"
            >
              {step}
            </li>
          ))}
        </ol>
        <div className="flex flex-col items-center gap-3">
          <CtaLink location="final" className="btn-sheen-once" discountBadge>
            {finalCta.cta}
          </CtaLink>
          <GuaranteeNote />
        </div>
        <p className="max-w-xl text-sm leading-relaxed text-soft">
          {finalCta.note}{" "}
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
        <p className="font-bold text-white">
          Vítor H. Cesar · Desenvolvedor Full Stack
        </p>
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
