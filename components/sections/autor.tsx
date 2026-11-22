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
        </div>
      </Reveal>
      <Reveal>
        <p className="inline-flex rounded-2xl border border-accent/25 bg-ink px-5 py-4 text-lg font-extrabold">
          {autor.assinatura}
        </p>
      </Reveal>
    </Section>
  );
}
