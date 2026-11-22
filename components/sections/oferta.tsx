import { Caixas } from "@/components/caixas";
import { CtaLink } from "@/components/cta-link";
import { Copy, Rich } from "@/components/rich-text";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { oferta } from "@/data/conteudo";

export function Oferta() {
  return (
    <Section id="oferta" title={oferta.titulo} className="bg-[#101c34]">
      <div className="grid items-center gap-8 lg:grid-cols-[320px_minmax(0,1fr)]">
        <Reveal>
          <Caixas />
        </Reveal>
        <Reveal>
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-extrabold">{oferta.apostilaNome}</h3>
              <p className="mt-2 text-lg text-soft">
                De <s className="text-soft/70">{oferta.de}</s> por{" "}
                <strong className="text-3xl font-extrabold text-cta">{oferta.por}</strong>.
              </p>
            </div>
            <div className="rounded-2xl border border-accent/20 bg-ink p-5">
              <p className="text-sm text-soft">{oferta.bumpIntro}</p>
              <h3 className="mt-2 text-xl font-extrabold">{oferta.bumpNome}</h3>
              <p className="mt-2 text-soft">
                Por mais <strong className="text-2xl font-extrabold text-white">{oferta.bumpPreco}</strong>{" "}
                ({oferta.bumpNota}).
              </p>
            </div>
            <Copy text={oferta.total} />
          </div>
        </Reveal>
      </div>
      <Reveal>
        <div className="space-y-4">
          <Copy text={oferta.entrega} />
          <Copy text={oferta.pagamento} />
          <ul className="flex flex-wrap gap-2">
            {oferta.selos.map((selo) => (
              <li key={selo} className="rounded-full border border-accent/30 px-3 py-1.5 text-sm font-bold text-soft">
                {selo}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
      <Reveal>
        <div className="flex flex-col items-start gap-4">
          <CtaLink>{oferta.cta}</CtaLink>
          <p className="max-w-xl text-sm leading-relaxed text-soft">
            <Rich text={oferta.apoio} />
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
