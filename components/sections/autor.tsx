import { CartaoSpotlight } from "@/components/cartao-spotlight";
import { Copy } from "@/components/rich-text";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { autor } from "@/data/conteudo";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/data/site";

export function Autor() {
  return (
    <Section id="autor" title={autor.titulo} className="bg-[#101c34]">
      <Reveal>
        <div className="max-w-3xl space-y-4">
          {autor.paragrafos.map((paragrafo) => (
            <Copy key={paragrafo} text={paragrafo} />
          ))}
        </div>
      </Reveal>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {autor.feitos.map((feito) => (
          <li key={feito.titulo}>
            <CartaoSpotlight className="h-full rounded-2xl border border-accent/20 bg-ink p-5">
              <h3 className="text-lg font-extrabold">{feito.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-soft">{feito.detalhe}</p>
            </CartaoSpotlight>
          </li>
        ))}
      </ul>
      <Reveal>
        <p className="text-[17px] leading-[1.65] text-soft">
          {autor.suporte}{" "}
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
    </Section>
  );
}
