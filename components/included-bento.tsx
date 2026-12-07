import Image from "next/image";
import { CtaLink } from "@/components/cta-link";
import { PriceOffer } from "@/components/price-offer";
import { GuaranteeNote } from "@/components/guarantee-note";
import { Rich } from "@/components/rich-text";
import { workbook } from "@/data/content";
import { workbookPages, type WorkbookPage } from "@/data/pages";

function pageFor(caption: string): WorkbookPage {
  const page = workbookPages.find((item) => item.caption === caption);
  if (!page) throw new Error(`Página da apostila sem imagem: ${caption}`);
  return page;
}

const callouts = [
  { name: "Conceito", tone: "border-accent/40 bg-accent/15 text-accent" },
  { name: "Cuidado", tone: "border-[#ff8f6b]/45 bg-[#ff8f6b]/15 text-[#ffb09a]" },
  { name: "Dica", tone: "border-ok/40 bg-ok/15 text-ok" },
  { name: "Versão", tone: "border-cta/40 bg-cta/15 text-cta" },
] as const;

const eyebrow = "font-mono text-xs font-semibold tracking-[0.16em] text-accent uppercase";
const panel = "rounded-3xl border border-accent/20 bg-navy/70";
const pageShadow = "shadow-[0_18px_40px_-24px_rgba(0,0,0,0.8)]";
const body = "text-[16px] leading-relaxed text-soft";

export function IncludedBento() {
  const contents = pageFor("Sumário");
  const chapter = pageFor("Capítulo 1");
  const terminal = pageFor("Demonstração");

  return (
    <div className="space-y-4 md:space-y-5">
      <article className={`${panel} grid items-center gap-8 p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-10 md:p-10`}>
        <div>
          <p className={eyebrow}>Apostila em PDF</p>
          <ul className="mt-5 grid grid-cols-3 gap-2 sm:gap-3" aria-label="Números da apostila">
            {workbook.pdfStats.map((stat) => (
              <li key={stat.label} className="rounded-2xl border border-accent/15 bg-ink/60 px-2 py-4 text-center sm:px-3">
                <span className="block text-3xl font-extrabold tracking-[-0.04em] text-cta tabular-nums">
                  {stat.value}
                </span>
                <span className="mt-1 block text-xs font-semibold text-soft">{stat.label}</span>
              </li>
            ))}
          </ul>
          <p className={`mt-6 ${body}`}>
            <Rich text={workbook.included.pdf} />
          </p>
        </div>

        <div className="grid place-items-center py-2">
          <Image
            src={chapter.image}
            alt={chapter.alt}
            sizes="(max-width: 768px) 46vw, 330px"
            className={`col-start-1 row-start-1 h-auto w-[60%] translate-x-[22%] rotate-[5deg] rounded-lg bg-white ${pageShadow}`}
          />
          <Image
            src={contents.image}
            alt={contents.alt}
            sizes="(max-width: 768px) 46vw, 330px"
            className={`col-start-1 row-start-1 h-auto w-[60%] -translate-x-[22%] -rotate-[4deg] rounded-lg bg-white ${pageShadow}`}
          />
        </div>
      </article>

      <div className="grid gap-4 md:grid-cols-3">
        <article className={`${panel} flex h-full flex-col p-6`}>
          <p className={eyebrow}>Quadros</p>
          <ul className="mt-5 grid grid-cols-2 gap-2" aria-label="Tipos de quadro">
            {callouts.map((callout) => (
              <li
                key={callout.name}
                className={`rounded-xl border px-3 py-2.5 text-center text-sm font-extrabold ${callout.tone}`}
              >
                {callout.name}
              </li>
            ))}
          </ul>
          <p className={`mt-5 ${body}`}>
            <Rich text={workbook.included.callouts} />
          </p>
        </article>

        <article className={`${panel} flex h-full flex-col p-6`}>
          <p className={eyebrow}>Códigos</p>
          <pre className="mt-5 overflow-x-auto rounded-xl border border-accent/15 bg-ink/80 p-4 font-mono text-[13px] leading-relaxed text-soft">
            <span className="text-accent">codigos/</span>
            {"\n"}
            {"├─ "}
            <span className="text-white">exemplos/*.js</span>
            {"\n"}
            {"└─ projetos/\n"}
            {"   ├─ tarefas-web/\n"}
            {"   ├─ extrato-cli/\n"}
            {"   ├─ api-livros/\n"}
            {"   └─ painel-estoque/"}
          </pre>
          <p className={`mt-5 ${body}`}>
            <Rich text={workbook.included.code} />
          </p>
        </article>

        <article className={`${panel} flex h-full flex-col p-6`}>
          <p className={eyebrow}>Apêndices</p>
          <ul className="mt-5 space-y-2">
            {workbook.appendixItems.map((item, index) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-xl border border-accent/15 bg-ink/50 px-3 py-2.5 text-sm font-bold"
              >
                <span className="font-mono text-xs text-accent" aria-hidden="true">
                  0{index + 1}
                </span>
                <span>
                  <Rich text={item} />
                </span>
              </li>
            ))}
          </ul>
          <p className={`mt-5 ${body}`}>
            <Rich text={workbook.included.appendices} />
          </p>
        </article>
      </div>

      <article className={`${panel} grid items-center gap-8 p-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-10 md:p-10`}>
        <figure className="mx-auto w-full max-w-[300px] md:mx-0">
          <Image
            src={terminal.image}
            alt={terminal.alt}
            sizes="(max-width: 768px) 70vw, 300px"
            className={`h-auto w-full rounded-xl bg-white ${pageShadow}`}
          />
          <figcaption className="mt-3 text-sm font-semibold text-soft">Testes do painel de estoque passando no terminal</figcaption>
        </figure>

        <div>
          <p className={eyebrow}>Projetos</p>
          <p className={`mt-4 ${body}`}>
            <Rich text={workbook.included.projects} />
          </p>
          <ol className="mt-6 space-y-3">
            {workbook.projects.map((project, index) => {
              const finalProject = index === workbook.projects.length - 1;
              return (
                <li
                  key={project.name}
                  className={`flex items-center gap-4 rounded-2xl border p-4 ${
                    finalProject ? "border-cta/40 bg-cta/10" : "border-accent/15 bg-ink/50"
                  }`}
                >
                  <span className={`font-mono text-sm font-bold ${finalProject ? "text-cta" : "text-accent"}`}>
                    0{index + 1}
                  </span>
                  <span>
                    <span className="block text-base font-extrabold">{project.name}</span>
                    <span className="block text-sm text-soft">{project.detail}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </article>

      <article className={`${panel} grid gap-8 p-6 lg:grid-cols-2 lg:items-center lg:gap-10 lg:p-10`}>
        <div>
          <p className={eyebrow}>Exemplos testados</p>
          <p className={`mt-4 ${body}`}>{workbook.verified}</p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Versões e condições de teste">
            {workbook.verifiedBadges.map((badge) => (
              <li
                key={badge}
                className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-sm font-bold text-accent"
              >
                {badge}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-center gap-4 rounded-2xl border border-cta/35 bg-ink p-6 text-center md:p-8">
          <p className="flex flex-wrap items-baseline justify-center gap-x-2 gap-y-1 text-center">
            <span className="text-2xl font-extrabold tracking-[-0.02em]">{workbook.anchorLead}</span>
            <PriceOffer size="md" />
          </p>
          <p className="text-sm text-soft">{workbook.anchorNote}</p>
          <p className="max-w-sm text-sm leading-relaxed text-pretty text-soft">
            <Rich text={workbook.zipNote} />
          </p>
          <CtaLink location="included">{workbook.includedCta}</CtaLink>
          <GuaranteeNote />
        </div>
      </article>
    </div>
  );
}
