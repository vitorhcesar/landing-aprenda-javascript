import { Caixas } from "@/components/caixas";
import { CtaLink } from "@/components/cta-link";
import { Copy, Rich } from "@/components/rich-text";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { oferta } from "@/data/conteudo";

export function Oferta() {
  return (
    <Section id="oferta" nome="oferta" title={oferta.titulo} className="bg-[#101c34]">
      <div className="grid items-center gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
        <Reveal>
          <Caixas />
        </Reveal>
        <Reveal>
          <div className="space-y-5">
            <div>
              <h3 className="text-2xl font-extrabold">{oferta.nome}</h3>
              <p className="mt-2 text-5xl font-extrabold tracking-[-0.04em] text-cta">{oferta.preco}</p>
            </div>
            <ul className="space-y-3">
              {oferta.itens.map((item) => (
                <li key={item} className="text-[16px] leading-relaxed text-soft">
                  <Rich text={item} />
                </li>
              ))}
            </ul>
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
        <CtaLink local="preco">{oferta.cta}</CtaLink>
      </Reveal>
    </Section>
  );
}
