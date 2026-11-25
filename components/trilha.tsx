"use client";

import Image from "next/image";
import { useState, type KeyboardEvent } from "react";
import { Rich } from "@/components/rich-text";
import { apostila } from "@/data/conteudo";
import { paginasApostila, type Pagina } from "@/data/paginas";

type Parte = (typeof apostila.partes)[number];

const legendasPorParte: Record<string, readonly string[]> = {
  I: ["Capítulo 1"],
  V: ["Classes e objetos"],
  VII: ["Concorrência", "Orquestrador"],
};

function nivelDa(numero: string) {
  if (numero === "I" || numero === "II" || numero === "III") {
    return { nome: "Iniciante", classe: "text-accent", mostra: numero === "I" };
  }
  if (numero === "VII") {
    return { nome: "Avançado", classe: "text-cta", mostra: true };
  }
  return { nome: "Intermediário", classe: "text-soft", mostra: numero === "IV" };
}

function marcosDa(numero: string) {
  if (numero === "VI") return apostila.projetos.slice(0, 3);
  if (numero === "VII") return apostila.projetos.slice(3);
  return [];
}

function paginasDa(numero: string): Pagina[] {
  const legendas = legendasPorParte[numero] ?? [];
  return legendas.flatMap((legenda) => {
    const pagina = paginasApostila.find((item) => item.legenda === legenda);
    return pagina ? [pagina] : [];
  });
}

function ConteudoParte({ parte }: { parte: Parte }) {
  const marcos = marcosDa(parte.numero);
  const paginas = paginasDa(parte.numero);

  return (
    <div>
      <ul className="space-y-2 text-[16px] leading-relaxed text-soft">
        {parte.itens.map((item) => (
          <li key={item}>
            <Rich text={item} />
          </li>
        ))}
      </ul>
      {marcos.length > 0 ? (
        <ul className="mt-5 space-y-2">
          {marcos.map((marco) => (
            <li
              key={marco.nome}
              className="relative flex gap-3 rounded-xl border border-cta/30 bg-ink/60 px-3 py-2"
            >
              <span
                className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-cta shadow-[0_0_8px_rgba(255,193,77,0.8)]"
                aria-hidden="true"
              />
              <span>
                <span className="block text-sm font-extrabold text-cta">{marco.nome}</span>
                <span className="block text-sm text-soft">{marco.detalhe}</span>
              </span>
            </li>
          ))}
        </ul>
      ) : null}
      {paginas.length > 0 ? (
        <div className={`mt-5 grid gap-3 ${paginas.length > 1 ? "sm:grid-cols-2" : "max-w-sm"}`}>
          {paginas.map((pagina) => (
            <figure key={pagina.legenda} className="overflow-hidden rounded-xl border border-accent/20 bg-white">
              <Image
                src={pagina.imagem}
                alt={pagina.alt}
                sizes="(max-width: 768px) 90vw, 360px"
                className="h-auto w-full"
              />
              <figcaption className="bg-navy px-3 py-2 text-sm font-bold text-soft">{pagina.legenda}</figcaption>
            </figure>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function Rotulo({ parte }: { parte: Parte }) {
  const nivel = nivelDa(parte.numero);
  if (!nivel.mostra) return null;
  return (
    <span className={`mb-1 block text-[11px] font-bold tracking-[0.16em] uppercase ${nivel.classe}`}>
      {nivel.nome}
    </span>
  );
}

export function Trilha() {
  const [ativa, setAtiva] = useState(0);
  const partes = apostila.partes;

  function aoTeclado(event: KeyboardEvent<HTMLDivElement>) {
    const teclas = ["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft", "Home", "End"];
    if (!teclas.includes(event.key)) return;
    event.preventDefault();
    let proxima = ativa;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") proxima = (ativa + 1) % partes.length;
    if (event.key === "ArrowUp" || event.key === "ArrowLeft") proxima = (ativa - 1 + partes.length) % partes.length;
    if (event.key === "Home") proxima = 0;
    if (event.key === "End") proxima = partes.length - 1;
    const numero = partes[proxima]?.numero;
    setAtiva(proxima);
    if (numero) document.getElementById(`aba-${numero}`)?.focus();
  }

  return (
    <div>
      <div className="hidden md:grid md:grid-cols-[minmax(220px,300px)_minmax(0,1fr)] md:items-start md:gap-8">
        <div className="relative md:sticky md:top-8 md:pl-7">
          <div className="trilha-eixo" aria-hidden="true">
            <span className="trilha-eixo-base" />
            <span className="trilha-eixo-fill" />
          </div>
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label="Partes da apostila"
            className="relative flex flex-col gap-1"
            onKeyDown={aoTeclado}
          >
            {partes.map((parte, index) => {
              const selecionada = ativa === index;
              const marcos = marcosDa(parte.numero);
              return (
                <button
                  key={parte.numero}
                  id={`aba-${parte.numero}`}
                  type="button"
                  role="tab"
                  aria-selected={selecionada}
                  aria-controls={`painel-${parte.numero}`}
                  tabIndex={selecionada ? 0 : -1}
                  className={`relative rounded-2xl px-3 py-3 text-left ${
                    selecionada ? "bg-white/[0.05] ring-1 ring-accent/40" : "hover:bg-white/[0.03]"
                  }`}
                  onClick={() => setAtiva(index)}
                >
                  <Rotulo parte={parte} />
                  <span className="block font-mono text-[11px] font-semibold tracking-[0.14em] text-accent uppercase">
                    Parte {parte.numero}
                  </span>
                  <span className="mt-1 block text-base font-extrabold">{parte.titulo}</span>
                  {marcos.map((marco) => (
                    <span key={marco.nome} className="relative mt-1.5 block text-xs font-semibold text-cta">
                      <span className="trilha-marco" aria-hidden="true" />
                      {marco.nome}
                    </span>
                  ))}
                </button>
              );
            })}
          </div>
        </div>
        <div className="rounded-3xl border border-accent/20 bg-[#101c34] p-5 md:p-8">
          {partes.map((parte, index) => (
            <div
              key={parte.numero}
              id={`painel-${parte.numero}`}
              role="tabpanel"
              aria-labelledby={`aba-${parte.numero}`}
              hidden={ativa !== index}
            >
              <h4 className="text-lg font-extrabold">
                Parte {parte.numero}. {parte.titulo}
              </h4>
              <div className="mt-4">
                <ConteudoParte parte={parte} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative md:hidden">
        <div className="trilha-eixo" aria-hidden="true">
          <span className="trilha-eixo-base" />
          <span className="trilha-eixo-fill" />
        </div>
        <div className="pl-7">
          {partes.map((parte, index) => (
            <details
              key={parte.numero}
              name="caminho"
              open={index === 0}
              className="border-b border-accent/15"
            >
              <summary className="cursor-pointer list-none py-4 [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-3">
                  <span>
                    <Rotulo parte={parte} />
                    <span className="block font-mono text-[11px] font-semibold tracking-[0.14em] text-accent uppercase">
                      Parte {parte.numero}
                    </span>
                    <span className="mt-1 block text-lg font-extrabold">{parte.titulo}</span>
                  </span>
                  <span className="trilha-mais mt-1 text-accent" aria-hidden="true">
                    <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M10 4v12M4 10h12" strokeLinecap="round" />
                    </svg>
                  </span>
                </span>
              </summary>
              <div className="pb-5">
                <ConteudoParte parte={parte} />
              </div>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
