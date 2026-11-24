import Image from "next/image";
import { Copy } from "@/components/rich-text";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { dor } from "@/data/conteudo";
import { paginasApostila } from "@/data/paginas";

const amostras = [paginasApostila[2], paginasApostila[4]].filter((pagina) => pagina != null);

export function Dor() {
  return (
    <Section id="dor" title={dor.titulo} className="bg-[#101c34]">
      <Reveal>
        <div className="max-w-3xl space-y-4">
          {dor.paragrafos.map((paragrafo) => (
            <Copy key={paragrafo} text={paragrafo} />
          ))}
        </div>
      </Reveal>
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(260px,0.85fr)]">
        <div className="grid gap-4 sm:grid-cols-2">
          {amostras.map((pagina) => (
            <Reveal key={pagina.legenda}>
              <figure className="overflow-hidden rounded-2xl border border-accent/20 bg-white">
                <Image
                  src={pagina.imagem}
                  alt={pagina.alt}
                  sizes="(max-width: 1024px) 92vw, 420px"
                  className="h-auto w-full"
                />
                <figcaption className="bg-navy px-3 py-2 text-sm font-bold text-soft">{pagina.legenda}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-accent/25 bg-ink font-mono text-sm shadow-[0_24px_50px_-28px_rgba(0,0,0,0.8)]">
            <p className="border-b border-accent/15 px-4 py-2.5 text-xs font-semibold text-soft/70">validar.py</p>
            <pre className="whitespace-pre-wrap px-4 py-4 leading-7 text-soft">
              <span className="text-accent">$</span>
              {" python validar.py 122\n"}
              <span className="text-ok">✓</span>
              {" 122 orquestrador .......... "}
              <span className="text-ok">passou</span>
              {"\n"}
              <span className="text-cta">placar</span>
              {" 122/122"}
            </pre>
            <div className="mx-4 mb-4 h-1.5 overflow-hidden rounded bg-white/10" aria-hidden="true">
              <div className="h-full w-full bg-ok" />
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
