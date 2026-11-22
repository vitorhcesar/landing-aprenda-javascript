import { Gallery } from "@/components/gallery";
import { Copy, Rich } from "@/components/rich-text";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { desafios, secoes } from "@/data/conteudo";
import { paginaGabarito } from "@/data/paginas";

export function Desafios() {
  return (
    <Section id="desafios" title={desafios.titulo} className="bg-[#101c34]">
      <Reveal>
        <div className="max-w-3xl space-y-4">
          <Copy text={desafios.intro} />
          <Copy text={desafios.trilha} />
          <Copy text={desafios.ritmo} />
        </div>
      </Reveal>

      <Reveal>
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(300px,400px)] lg:gap-8">
          <div className="rounded-3xl border border-accent/20 bg-ink/70 p-6 md:p-8">
            <h3 className="text-xl font-extrabold">{desafios.recebeTitulo}</h3>
            <ul className="mt-5 space-y-3">
              {desafios.recebe.map((item) => (
                <li key={item} className="text-[16px] leading-relaxed text-soft">
                  <Rich text={item} />
                </li>
              ))}
            </ul>
            <h3 className="mt-8 text-xl font-extrabold">
              <Rich text={desafios.validadorTitulo} />
            </h3>
            <ul className="mt-4 space-y-2">
              {desafios.comandos.map((comando) => (
                <li key={comando.cmd} className="flex flex-col gap-1 rounded-xl bg-navy px-4 py-3 sm:flex-row sm:items-baseline sm:justify-between">
                  <code className="font-mono text-sm text-accent">{comando.cmd}</code>
                  <span className="text-sm text-soft">{comando.efeito}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[16px] leading-relaxed text-soft">
              <Rich text={desafios.comportamento} />
            </p>
          </div>
          <Gallery items={[paginaGabarito]} label="Página do gabarito comentado" destaque />
        </div>
      </Reveal>

      <div>
        <Reveal>
          <h3 className="text-xl font-extrabold md:text-2xl">{desafios.mapaTitulo}</h3>
        </Reveal>
        <ol className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-12">
          {secoes.map((secao) => (
            <li
              key={secao.n}
              className={`rounded-2xl border border-accent/20 bg-ink p-4 ${secao.detalhe ? "sm:col-span-2" : ""} ${secao.span}`}
            >
              <p className="font-mono text-xs font-semibold tracking-wide text-accent">
                {secao.nivel} · {String(secao.n).padStart(2, "0")}
              </p>
              <h4 className="mt-2 text-lg font-extrabold leading-snug">{secao.titulo}</h4>
              <p className="mt-2 font-mono text-sm text-soft/80">
                {secao.de === secao.ate ? `desafio ${secao.de}` : `desafios ${secao.de}–${secao.ate}`}
              </p>
              {secao.detalhe ? <p className="mt-3 text-sm leading-relaxed text-soft">{secao.detalhe}</p> : null}
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
