import { Copy } from "@/components/rich-text";
import { garantia } from "@/data/conteudo";

export function Garantia() {
  return (
    <section
      id="garantia"
      data-secao="garantia"
      className="scroll-mt-8 border-t border-accent/15 bg-ink px-5 py-8 sm:px-8 md:py-16"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 text-center md:flex-row md:items-center md:gap-10 md:text-left">
        <div className="relative h-36 w-36 shrink-0">
          <div
            className="absolute inset-3 rounded-full bg-[radial-gradient(circle,rgba(142,177,246,0.22),transparent_70%)]"
            aria-hidden="true"
          />
          <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <circle cx="60" cy="60" r="46" fill="#13213c" />
            <circle cx="60" cy="60" r="52" className="selo-trilho" />
            <circle
              cx="60"
              cy="60"
              r="52"
              className="selo-anel"
              pathLength="1"
              transform="rotate(-90 60 60)"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl font-extrabold tracking-[-0.04em] text-cta">7</span>
            <span className="text-xs font-bold tracking-[0.16em] text-soft uppercase">dias</span>
          </div>
        </div>
        <div className="max-w-2xl">
          <h2 className="text-balance text-[clamp(1.75rem,4vw,2.8rem)] font-extrabold leading-[1.12] tracking-[-0.03em]">
            {garantia.titulo}
          </h2>
          <div className="mt-4">
            <Copy text={garantia.texto} />
          </div>
        </div>
      </div>
    </section>
  );
}
