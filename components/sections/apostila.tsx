import { BentoRecebe } from "@/components/bento-recebe";
import { CartoesProjeto } from "@/components/cartoes-projeto";
import { Gallery } from "@/components/gallery";
import { Copy } from "@/components/rich-text";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { Trilha } from "@/components/trilha";
import { apostila } from "@/data/conteudo";
import { paginasApostila } from "@/data/paginas";

export function Apostila() {
  return (
    <Section id="apostila" title={apostila.titulo} className="bg-ink">
      <Reveal>
        <div className="max-w-3xl space-y-4">
          <Copy text={apostila.intro} />
          <Copy text={apostila.conferido} />
        </div>
      </Reveal>

      <Gallery items={[...paginasApostila]} label="Páginas da apostila" />

      <div>
        <Reveal>
          <h3 className="text-xl font-extrabold md:text-2xl">{apostila.recebeTitulo}</h3>
        </Reveal>
        <div className="mt-5">
          <BentoRecebe />
        </div>
      </div>

      <div>
        <Reveal>
          <h3 className="text-xl font-extrabold md:text-2xl">{apostila.caminhoTitulo}</h3>
        </Reveal>
        <div className="mt-5">
          <Trilha />
        </div>
      </div>

      <CartoesProjeto />
    </Section>
  );
}
