import Image from "next/image";
import { Rich } from "@/components/rich-text";
import { apostila } from "@/data/conteudo";
import { paginasApostila } from "@/data/paginas";

const quadros = [
  { nome: "Conceito", classe: "border-accent/40 bg-accent/15 text-accent" },
  { nome: "Cuidado", classe: "border-[#ff8f6b]/45 bg-[#ff8f6b]/15 text-[#ffb09a]" },
  { nome: "Dica", classe: "border-ok/40 bg-ok/15 text-ok" },
  { nome: "Versão", classe: "border-cta/40 bg-cta/15 text-cta" },
] as const;

const apendices = ["Terminal, venv e pip", "Guia de erros", "Documentação e versões"] as const;

const card = "flex h-full flex-col rounded-3xl border border-accent/20 bg-navy/70 p-5 md:p-6";

export function BentoRecebe() {
  const capa = paginasApostila.find((pagina) => pagina.legenda === "Capa");

  return (
    <div className="bento">
      <article className={`bento-pdf ${card} gap-5 sm:flex-row sm:items-center`}>
        {capa ? (
          <Image
            src={capa.imagem}
            alt={capa.alt}
            sizes="(max-width: 640px) 70vw, 200px"
            className="h-auto w-full max-w-[200px] rounded-lg bg-white shadow-[0_18px_40px_-24px_rgba(0,0,0,0.8)]"
          />
        ) : null}
        <div>
          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-accent uppercase">PDF</p>
          <p className="mt-3 text-[16px] leading-relaxed text-soft">
            <Rich text={apostila.recebe.pdf} />
          </p>
        </div>
      </article>

      <article className={`bento-arvore ${card}`}>
        <p className="font-mono text-xs font-semibold tracking-[0.16em] text-accent uppercase">Códigos</p>
        <pre className="mt-4 overflow-x-auto rounded-xl border border-accent/15 bg-ink/80 p-4 font-mono text-[13px] leading-relaxed text-soft">
          <span className="text-accent">codigos/</span>
          {"\n"}
          {"  ├─ "}
          <span className="text-white">.py</span>
          {"\n"}
          {"  ├─ "}
          <span className="text-white">.py</span>
          {"\n"}
          {"  ├─ "}
          <span className="text-white">.py</span>
          {"\n"}
          {"  └─ projetos/"}
          {"\n"}
          {"      ├─ biblioteca/"}
          {"\n"}
          {"      ├─ boletim/"}
          {"\n"}
          {"      ├─ api/"}
          {"\n"}
          {"      └─ orquestrador/"}
        </pre>
        <p className="mt-4 text-[16px] leading-relaxed text-soft">
          <Rich text={apostila.recebe.codigos} />
        </p>
      </article>

      <article className={`bento-quadros ${card}`}>
        <p className="font-mono text-xs font-semibold tracking-[0.16em] text-accent uppercase">Quadros</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {quadros.map((quadro) => (
            <li
              key={quadro.nome}
              className={`rounded-full border px-3 py-1 text-sm font-bold ${quadro.classe}`}
            >
              {quadro.nome}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[16px] leading-relaxed text-soft">
          <Rich text={apostila.recebe.quadros} />
        </p>
      </article>

      <article className={`bento-projetos ${card}`}>
        <p className="font-mono text-xs font-semibold tracking-[0.16em] text-accent uppercase">Projetos</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {apostila.projetos.map((projeto) => (
            <li key={projeto.nome} className="rounded-xl border border-accent/15 bg-ink/50 px-3 py-2">
              <span className="block text-sm font-extrabold">{projeto.nome}</span>
              <span className="block text-xs text-soft">{projeto.detalhe}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[16px] leading-relaxed text-soft">
          <Rich text={apostila.recebe.projetos} />
        </p>
      </article>

      <article className={`bento-apendices ${card}`}>
        <p className="font-mono text-xs font-semibold tracking-[0.16em] text-accent uppercase">Apêndices</p>
        <ol className="mt-4 space-y-2">
          {apendices.map((item, index) => (
            <li key={item} className="flex items-center gap-3 text-sm font-semibold">
              <span className="font-mono text-xs text-accent">0{index + 1}</span>
              {item}
            </li>
          ))}
        </ol>
        <p className="mt-4 text-[16px] leading-relaxed text-soft">
          <Rich text={apostila.recebe.apendices} />
        </p>
      </article>
    </div>
  );
}
