import Image from "next/image";
import { Copy } from "@/components/rich-text";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { dor } from "@/data/conteudo";
import { paginasApostila } from "@/data/paginas";

const cap1 = paginasApostila[2];
const saida = paginasApostila[8];

const abas = ["Aula 1", "Aula 2", "Tutorial", "Live", "Aula 3"];

export function Dor() {
  if (!cap1 || !saida) return null;

  return (
    <Section title={dor.titulo} className="bg-[#101c34]">
      <Reveal>
        <div className="max-w-3xl space-y-4">
          {dor.paragrafos.map((paragrafo) => (
            <Copy key={paragrafo} text={paragrafo} />
          ))}
        </div>
      </Reveal>
      <div className="grid items-center gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="rounded-3xl border border-white/10 bg-ink p-5 md:p-7" aria-hidden="true">
            <p className="font-mono text-xs font-semibold tracking-wide text-soft/70">abas abertas</p>
            <div className="mt-4 space-y-3">
              {abas.map((aba, index) => (
                <div
                  key={aba}
                  className="rounded-xl border border-white/10 bg-navy/80 p-3"
                  style={{ marginLeft: index * 10 }}
                >
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-cta/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-accent/50" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="ml-2 font-mono text-xs text-soft/80">{aba}</span>
                  </div>
                  <div className="mt-3 h-10 rounded-md bg-white/5" />
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="grid gap-4 sm:grid-cols-[1.15fr_0.85fr]">
            <figure className="overflow-hidden rounded-2xl border border-accent/20 bg-white">
              <Image src={cap1.imagem} alt={cap1.alt} sizes="(max-width: 1024px) 90vw, 360px" className="h-auto w-full" />
              <figcaption className="bg-navy px-3 py-2 text-sm font-bold text-soft">{cap1.legenda}</figcaption>
            </figure>
            <div className="flex flex-col gap-4">
              <figure className="overflow-hidden rounded-2xl border border-accent/20 bg-white">
                <Image src={saida.imagem} alt={saida.alt} sizes="240px" className="h-auto w-full" />
                <figcaption className="bg-navy px-3 py-2 text-sm font-bold text-soft">{saida.legenda}</figcaption>
              </figure>
              <p className="rounded-2xl border border-accent/25 bg-ink px-4 py-3 font-mono text-sm text-accent">
                $ python validar.py 3
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
