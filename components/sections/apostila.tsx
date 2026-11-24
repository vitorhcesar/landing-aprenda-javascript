import { Gallery } from "@/components/gallery";
import { Copy, Rich } from "@/components/rich-text";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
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

      <Reveal>
        <div className="rounded-3xl border border-accent/20 bg-navy/70 p-6 md:p-8">
          <h3 className="text-xl font-extrabold">{apostila.recebeTitulo}</h3>
          <ul className="mt-5 space-y-3">
            {apostila.recebe.map((item) => (
              <li key={item} className="text-[16px] leading-relaxed text-soft">
                <Rich text={item} />
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <div>
        <Reveal>
          <h3 className="text-xl font-extrabold md:text-2xl">{apostila.caminhoTitulo}</h3>
        </Reveal>
        <ol className="mt-5 grid gap-3 md:grid-cols-2">
          {apostila.partes.map((parte) => (
            <li
              key={parte.numero}
              className={`rounded-2xl border border-accent/20 bg-[#101c34] p-5 ${parte.numero === "VII" ? "md:col-span-2" : ""}`}
            >
              <p className="font-mono text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                Parte {parte.numero}
              </p>
              <h4 className="mt-2 text-lg font-extrabold">{parte.titulo}</h4>
              <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-soft">
                {parte.itens.map((item) => (
                  <li key={item}>
                    <Rich text={item} />
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>

      <Reveal>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {apostila.projetos.map((projeto, index) => (
            <li key={projeto.nome} className="rounded-2xl border border-accent/20 bg-navy/80 p-5">
              <p className="font-mono text-sm font-bold text-accent">0{index + 1}</p>
              <h3 className="mt-2 text-lg font-extrabold">{projeto.nome}</h3>
              <p className="mt-1 text-sm text-soft">{projeto.detalhe}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
