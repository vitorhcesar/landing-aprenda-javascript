import { Caixas } from "@/components/caixas";
import { CtaLink } from "@/components/cta-link";
import { Copy } from "@/components/rich-text";
import { Reveal } from "@/components/reveal";
import { ctaFinal } from "@/data/conteudo";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/data/site";

export function CtaFinal() {
  return (
    <section id="comecar" data-secao="fechamento" className="bg-[#101c34] px-5 py-16 sm:px-8 md:py-24">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-8 text-center">
        <Reveal className="flex flex-col items-center gap-8">
          <Caixas tamanho="sm" />
          <h2 className="text-balance text-[clamp(1.75rem,4vw,2.8rem)] font-extrabold leading-[1.12] tracking-[-0.03em]">
            {ctaFinal.titulo}
          </h2>
          <Copy text={ctaFinal.texto} />
          <CtaLink local="final">{ctaFinal.cta}</CtaLink>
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
        </Reveal>
      </div>
      <footer className="mx-auto mt-16 flex w-full max-w-6xl flex-col items-center gap-2 border-t border-accent/15 pt-8 text-center text-sm text-soft">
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
