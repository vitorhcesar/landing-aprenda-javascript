import { CtaLink } from "@/components/cta-link";
import { Copy } from "@/components/rich-text";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { combinacao } from "@/data/conteudo";

export function Combinacao() {
  return (
    <Section id="combinacao" title={combinacao.titulo} className="bg-ink">
      <Reveal>
        <div className="max-w-3xl space-y-4">
          {combinacao.paragrafos.map((paragrafo) => (
            <Copy key={paragrafo} text={paragrafo} />
          ))}
        </div>
      </Reveal>
      <Reveal>
        <ol className="grid gap-3 md:grid-cols-3">
          {combinacao.passos.map((passo, index) => (
            <li key={passo} className="rounded-2xl border border-accent/25 bg-navy/80 p-5">
              <p className="font-mono text-sm font-bold text-accent">0{index + 1}</p>
              <p className="mt-2 text-lg font-extrabold">{passo}</p>
            </li>
          ))}
        </ol>
      </Reveal>
      <Reveal>
        <div className="flex flex-col items-start gap-4">
          <CtaLink local="combinacao">{combinacao.cta}</CtaLink>
          <p className="max-w-xl text-sm leading-relaxed text-soft">{combinacao.apoio}</p>
        </div>
      </Reveal>
    </Section>
  );
}
