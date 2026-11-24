import type { ReactNode } from "react";
import { Copy } from "@/components/rich-text";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { paraQuem } from "@/data/conteudo";

function Icone({ tom, className = "" }: { tom: "sim" | "nao"; className?: string }) {
  const sim = tom === "sim";
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={`h-5 w-5 shrink-0 ${sim ? "text-ok" : "text-[#ff8f6b]"} ${className}`}
    >
      <circle cx="10" cy="10" r="9" fill="currentColor" fillOpacity="0.16" />
      {sim ? (
        <path
          d="M6 10.3 8.7 13 14.2 7.2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M7.1 7.1 12.9 12.9M12.9 7.1 7.1 12.9"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

function Lista({ itens, tom }: { itens: readonly string[]; tom: "sim" | "nao" }) {
  const rotulo = tom === "sim" ? "Inclui: " : "Não inclui: ";
  return (
    <ul className="mt-5 space-y-3">
      {itens.map((item) => (
        <li key={item} className="flex gap-3 text-[16px] leading-relaxed text-soft">
          <Icone tom={tom} className="mt-0.5" />
          <span>
            <span className="sr-only">{rotulo}</span>
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

function tituloComMarca(): ReactNode {
  const marca = "de verdade";
  const indice = paraQuem.titulo.indexOf(marca);
  const resto = paraQuem.titulo.slice(indice + marca.length);
  const ponto = resto.startsWith(".") ? "." : "";
  const depois = ponto ? resto.slice(ponto.length) : resto;
  return (
    <>
      {paraQuem.titulo.slice(0, indice)}
      <span className="marca">
        {marca}
        {ponto}
      </span>
      {depois}
    </>
  );
}

export function ParaQuem() {
  return (
    <Section id="dentro" nome="para-quem" title={tituloComMarca()} className="bg-ink">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Reveal>
          <article className="h-full rounded-3xl border border-ok/40 bg-navy/80 p-6 md:p-8">
            <h3 className="flex items-center gap-3 text-xl font-extrabold text-ok">
              <Icone tom="sim" />
              Para quem é
            </h3>
            <Lista itens={paraQuem.e} tom="sim" />
          </article>
        </Reveal>
        <Reveal delay={0.08}>
          <article className="h-full rounded-3xl border border-[#ff8f6b]/45 bg-[#101a30] p-6 md:p-8">
            <h3 className="flex items-center gap-3 text-xl font-extrabold text-[#ff8f6b]">
              <Icone tom="nao" />
              Para quem não é
            </h3>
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
