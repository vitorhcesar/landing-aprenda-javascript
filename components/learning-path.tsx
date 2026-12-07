"use client";

import { Rich } from "@/components/rich-text";
import { workbook } from "@/data/content";
import { workbookPages, type WorkbookPage } from "@/data/pages";
import Image from "next/image";
import { useState, type KeyboardEvent } from "react";

type Part = (typeof workbook.parts)[number];

const captionsByPart: Record<string, readonly string[]> = {
  I: ["Capítulo 1", "Variáveis"],
  II: ["Decisões", "Repetição"],
  III: ["Arrays", "Objetos, Map e Set"],
  IV: ["Funções", "Closures"],
  V: ["Protótipos", "Classes"],
  VI: ["Event loop", "async/await"],
  VII: ["Proxy e Reflect", "JavaScript moderno"],
  VIII: ["O DOM", "fetch e HTTP"],
  IX: ["Node.js", "HTTP e Express"],
  X: ["Testes", "Ponte para o TypeScript"],
  XI: ["Projeto final", "Demonstração"],
};

function levelOf(number: string) {
  if (number === "I" || number === "II" || number === "III") {
    return { name: "Iniciante", className: "text-accent", show: number === "I" };
  }
  if (number === "IV" || number === "V" || number === "VI") {
    return { name: "Intermediário", className: "text-soft", show: number === "IV" };
  }
  if (number === "XI") {
    return { name: "Projetos", className: "text-cta", show: true };
  }
  return { name: "Avançado", className: "text-cta", show: number === "VII" };
}

function milestonesOf(number: string) {
  if (number === "XI") return workbook.projects;
  return [];
}

function pagesFor(number: string): WorkbookPage[] {
  const captions = captionsByPart[number] ?? [];
  return captions.flatMap((caption) => {
    const page = workbookPages.find((item) => item.caption === caption);
    return page ? [page] : [];
  });
}

function PartContent({ part }: { part: Part }) {
  const milestones = milestonesOf(part.number);
  const pages = pagesFor(part.number);

  return (
    <div>
      <ul className="space-y-2 text-[16px] leading-relaxed text-soft">
        {part.items.map((item) => (
          <li key={item}>
            <Rich text={item} />
          </li>
        ))}
      </ul>
      {milestones.length > 0 ? (
        <ul className="mt-5 space-y-2">
          {milestones.map((milestone) => (
            <li
              key={milestone.name}
              className="relative flex gap-3 rounded-xl border border-cta/30 bg-ink/60 px-3 py-2"
            >
              <span
                className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-cta shadow-[0_0_8px_rgba(255,193,77,0.8)]"
                aria-hidden="true"
              />
              <span>
                <span className="block text-sm font-extrabold text-cta">{milestone.name}</span>
                <span className="block text-sm text-soft">{milestone.detail}</span>
              </span>
            </li>
          ))}
        </ul>
      ) : null}
      {pages.length > 0 ? (
        <div className={`mt-5 grid gap-3 ${pages.length > 1 ? "lg:grid-cols-2" : "max-w-md"}`}>
          {pages.map((page) => (
            <figure key={page.caption} className="overflow-hidden rounded-xl border border-accent/20 bg-white">
              <Image src={page.image} alt={page.alt} sizes="(max-width: 1024px) 90vw, 340px" className="h-auto w-full" />
              <figcaption className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 bg-navy px-3 py-2">
                <span className="text-sm font-bold text-soft">{page.caption}</span>
                <a
                  href={page.image.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-accent underline decoration-accent/40 underline-offset-4"
                >
                  Abrir em tamanho maior<span className="sr-only"> ({page.caption}, nova aba)</span>
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function LevelLabel({ part }: { part: Part }) {
  const level = levelOf(part.number);
  if (!level.show) return null;
  return (
    <span className={`mb-1 block text-[11px] font-bold tracking-[0.16em] uppercase ${level.className}`}>
      {level.name}
    </span>
  );
}

export function LearningPath() {
  const [active, setActive] = useState(0);
  const parts = workbook.parts;

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const keys = ["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    let next = active;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (active + 1) % parts.length;
    if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (active - 1 + parts.length) % parts.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = parts.length - 1;
    const number = parts[next]?.number;
    setActive(next);
    if (number) document.getElementById(`tab-${number}`)?.focus();
  }

  return (
    <div>
      <div className="hidden md:grid md:grid-cols-[minmax(220px,300px)_minmax(0,1fr)] md:items-start md:gap-8">
        <div className="relative md:sticky md:top-8 md:pl-7">
          <div className="path-axis" aria-hidden="true">
            <span className="path-axis-base" />
            <span className="path-axis-fill" />
          </div>
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label="Partes da apostila"
            className="relative flex flex-col gap-1"
            onKeyDown={onKeyDown}
          >
            {parts.map((part, index) => {
              const selected = active === index;
              const milestones = milestonesOf(part.number);
              return (
                <button
                  key={part.number}
                  id={`tab-${part.number}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`panel-${part.number}`}
                  tabIndex={selected ? 0 : -1}
                  className={`relative rounded-2xl px-3 py-3 text-left ${
                    selected ? "bg-white/[0.05] ring-1 ring-accent/40" : "hover:bg-white/[0.03]"
                  }`}
                  onClick={() => setActive(index)}
                >
                  <LevelLabel part={part} />
                  <span className="block font-mono text-[11px] font-semibold tracking-[0.14em] text-accent uppercase">
                    Parte {part.number}
                  </span>
                  <span className="mt-1 block text-base font-extrabold">{part.title}</span>
                  {milestones.map((milestone) => (
                    <span key={milestone.name} className="relative mt-1.5 block text-xs font-semibold text-cta">
                      <span className="path-milestone" aria-hidden="true" />
                      {milestone.name}
                    </span>
                  ))}
                </button>
              );
            })}
          </div>
        </div>
        <div className="rounded-3xl border border-accent/20 bg-[#101c34] p-5 md:p-8">
          {parts.map((part, index) => (
            <div
              key={part.number}
              id={`panel-${part.number}`}
              role="tabpanel"
              aria-labelledby={`tab-${part.number}`}
              hidden={active !== index}
            >
              <h4 className="text-lg font-extrabold">
                Parte {part.number}. {part.title}
              </h4>
              <div className="mt-4">
                <PartContent part={part} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative md:hidden">
        <div className="path-axis" aria-hidden="true">
          <span className="path-axis-base" />
          <span className="path-axis-fill" />
        </div>
        <div className="pl-7">
          {parts.map((part, index) => (
            <details key={part.number} name="path" open={index === 0} className="border-b border-accent/15">
              <summary className="cursor-pointer list-none py-4 [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-3">
                  <span>
                    <LevelLabel part={part} />
                    <span className="block font-mono text-[11px] font-semibold tracking-[0.14em] text-accent uppercase">
                      Parte {part.number}
                    </span>
                    <span className="mt-1 block text-lg font-extrabold">{part.title}</span>
                  </span>
                  <span className="path-plus mt-1 text-accent" aria-hidden="true">
                    <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M10 4v12M4 10h12" strokeLinecap="round" />
                    </svg>
                  </span>
                </span>
              </summary>
              <div className="pb-5">
                <PartContent part={part} />
              </div>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
