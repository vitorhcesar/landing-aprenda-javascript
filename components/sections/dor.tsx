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
      <div className="grid max-w-4xl gap-4 sm:grid-cols-2">
        {amostras.map((pagina) => (
          <Reveal key={pagina.legenda}>
            <figure className="overflow-hidden rounded-2xl border border-accent/20 bg-white">
              <Image
                src={pagina.imagem}
                alt={pagina.alt}
                sizes="(max-width: 640px) 92vw, 420px"
                className="h-auto w-full"
              />
              <figcaption className="bg-navy px-3 py-2 text-sm font-bold text-soft">{pagina.legenda}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
