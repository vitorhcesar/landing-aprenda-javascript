import { ApoioGarantia } from "@/components/apoio-garantia";
import { Caixas } from "@/components/caixas";
import { CtaLink } from "@/components/cta-link";
import { Copy, Rich } from "@/components/rich-text";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { oferta } from "@/data/conteudo";

function Ok() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-ok">
      <circle cx="10" cy="10" r="9" fill="currentColor" fillOpacity="0.16" />
      <path
        d="M6 10.3 8.7 13 14.2 7.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Oferta() {
  return (
    <Section id="oferta" nome="oferta" title={oferta.titulo} className="bg-[#101c34]">
      <div className="grid items-center gap-8 md:grid-cols-[220px_minmax(0,1fr)]">
        <Reveal>
          <Caixas />
        </Reveal>
        <Reveal>
          <div className="preco-moldura">
            <div className="preco-giro" aria-hidden="true" />
            <div className="preco-miolo space-y-5 p-6 md:p-8">
              <div>
                <h3 className="text-2xl font-extrabold">{oferta.nome}</h3>
                <p className="mt-2 text-5xl font-extrabold tracking-[-0.04em] text-cta">{oferta.preco}</p>
              </div>
              <ul className="space-y-3">
                {oferta.itens.map((item) => (
                  <li key={item} className="flex gap-3 text-[16px] leading-relaxed text-soft">
                    <Ok />
                    <span>
                      <Rich text={item} />
                    </span>
                  </li>
                ))}
              </ul>
              <div className="space-y-3">
                <Copy text={oferta.entrega} />
                <Copy text={oferta.pagamento} />
              </div>
              <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                <CtaLink local="preco">{oferta.cta}</CtaLink>
                <ApoioGarantia />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
