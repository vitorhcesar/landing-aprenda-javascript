import { Copy } from "@/components/rich-text";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { paraQuem } from "@/data/conteudo";

function Lista({ itens, tom }: { itens: readonly string[]; tom: "sim" | "nao" }) {
  return (
    <ul className="mt-5 space-y-3">
      {itens.map((item) => (
        <li key={item} className="flex gap-3 text-[16px] leading-relaxed text-soft">
          <span
            aria-hidden="true"
            className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${tom === "sim" ? "bg-accent" : "bg-soft/50"}`}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ParaQuem() {
  return (
    <Section id="dentro" title={paraQuem.titulo} className="bg-ink">
      <div className="grid gap-4 md:grid-cols-2">
        <Reveal>
          <article className="h-full rounded-3xl border border-accent/25 bg-navy/80 p-6 md:p-8">
            <h3 className="text-xl font-extrabold text-accent">Para quem é</h3>
            <Lista itens={paraQuem.e} tom="sim" />
          </article>
        </Reveal>
        <Reveal delay={0.08}>
          <article className="h-full rounded-3xl border border-white/15 bg-[#101a30] p-6 md:p-8">
            <h3 className="text-xl font-extrabold">Para quem não é</h3>
            <Lista itens={paraQuem.nao} tom="nao" />
          </article>
        </Reveal>
      </div>
      <Reveal>
        <Copy text={paraQuem.fechamento} className="max-w-3xl" />
      </Reveal>
    </Section>
  );
}
