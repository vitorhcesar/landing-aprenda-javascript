import type { ReactNode } from "react";
import { CtaLink } from "@/components/cta-link";
import { Copy } from "@/components/rich-text";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { combinacao } from "@/data/conteudo";

function Icone({ children }: { children: ReactNode }) {
  return (
    <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/30 bg-ink text-accent">
      {children}
    </span>
  );
}

const icone =
  "h-6 w-6 fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.8]";

export function Combinacao() {
  const icones = [
    <svg key="pagina" viewBox="0 0 24 24" aria-hidden="true" className={icone}>
      <path d="M7 3.5h7l5 5V20a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 20V5A1.5 1.5 0 0 1 7 3.5Z" />
      <path d="M14 3.5V9h5.5M8.5 13h7M8.5 17h5" />
    </svg>,
    <svg key="terminal" viewBox="0 0 24 24" aria-hidden="true" className={icone}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
      <path d="M7 9.5 10 12.5 7 15.5M12.5 15.5h4" />
    </svg>,
    <svg key="pasta" viewBox="0 0 24 24" aria-hidden="true" className={icone}>
      <path d="M3.5 8V18.5A1.5 1.5 0 0 0 5 20h14a1.5 1.5 0 0 0 1.5-1.5v-8A1.5 1.5 0 0 0 19 9h-6.1L11 6.6A1.5 1.5 0 0 0 9.9 6H5A1.5 1.5 0 0 0 3.5 7.5V8Z" />
    </svg>,
  ];

  return (
    <Section id="combinacao" title={combinacao.titulo} className="bg-ink">
      <Reveal>
        <div className="max-w-3xl space-y-4">
          {combinacao.paragrafos.map((paragrafo) => (
            <Copy key={paragrafo} text={paragrafo} />
          ))}
        </div>
      </Reveal>
      <ol className="passos relative grid grid-cols-3 gap-2 sm:gap-4">
        <svg
          aria-hidden="true"
          className="passos-svg pointer-events-none"
          viewBox="0 0 100 2"
          preserveAspectRatio="none"
        >
          <line
            x1="0"
            y1="1"
            x2="100"
            y2="1"
            stroke="rgba(142,177,246,0.28)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
          <line
            x1="0"
            y1="1"
            x2="100"
            y2="1"
            className="passos-traco"
            stroke="#8eb1f6"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
            pathLength="1"
          />
        </svg>
        {combinacao.passos.map((passo, index) => (
          <li key={passo} className="flex flex-col items-center text-center">
            <Icone>{icones[index]}</Icone>
            <p className="mt-4 text-sm font-extrabold leading-snug sm:text-lg">
              <span className="sr-only">Passo {index + 1}. </span>
              {passo}
            </p>
          </li>
        ))}
      </ol>
      <Reveal>
        <div className="flex flex-col items-start gap-4">
          <CtaLink local="combinacao">{combinacao.cta}</CtaLink>
          <p className="max-w-xl text-sm leading-relaxed text-soft">{combinacao.apoio}</p>
        </div>
      </Reveal>
    </Section>
  );
}
