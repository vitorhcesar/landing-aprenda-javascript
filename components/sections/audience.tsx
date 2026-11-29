import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { audience } from "@/data/content";
import type { ReactNode } from "react";

function MarkIcon({
  tone,
  className = "",
}: {
  tone: "yes" | "no";
  className?: string;
}) {
  const yes = tone === "yes";
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={`h-5 w-5 shrink-0 ${yes ? "text-ok" : "text-[#ff8f6b]"} ${className}`}
    >
      <circle cx="10" cy="10" r="9" fill="currentColor" fillOpacity="0.16" />
      {yes ? (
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

function List({
  items,
  tone,
}: {
  items: readonly string[];
  tone: "yes" | "no";
}) {
  const label = tone === "yes" ? "Inclui: " : "Não inclui: ";
  return (
    <ul className="mt-5 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[16px] leading-relaxed text-soft">
          <MarkIcon tone={tone} className="mt-0.5" />
          <span>
            <span className="sr-only">{label}</span>
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

function titleWithMark(): ReactNode {
  const mark = "de verdade";
  const index = audience.title.indexOf(mark);
  const rest = audience.title.slice(index + mark.length);
  const period = rest.startsWith(".") ? "." : "";
  const after = period ? rest.slice(period.length) : rest;
  return (
    <>
      {audience.title.slice(0, index)}
      <span className="mark">
        {mark}
        {period}
      </span>
      {after}
    </>
  );
}

export function Audience() {
  return (
    <Section id="audience" name="audience" title={titleWithMark()} className="bg-ink">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:items-start">
        <Reveal>
          <article className="h-full rounded-3xl border border-ok/40 bg-navy/80 p-6 md:p-8">
            <h3 className="flex items-center gap-3 text-xl font-extrabold text-ok">
              <MarkIcon tone="yes" />É para quem
            </h3>
            <List items={audience.included} tone="yes" />
          </article>
        </Reveal>
        <Reveal delay={0.08}>
          <article className="h-full rounded-3xl border border-[#ff8f6b]/45 bg-[#101a30] p-6 md:p-8">
            <h3 className="flex items-center gap-3 text-xl font-extrabold text-[#ff8f6b]">
              <MarkIcon tone="no" />
              Não é para quem
            </h3>
            <List items={audience.excluded} tone="no" />
          </article>
        </Reveal>
      </div>
    </Section>
  );
}
