"use client";

import { SpotlightCard } from "@/components/spotlight-card";
import { workbook } from "@/data/content";

export function ProjectCards() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label="Projetos da apostila">
      {workbook.projects.map((project, index) => (
        <li key={project.name}>
          <SpotlightCard className="h-full rounded-2xl border border-accent/20 bg-navy/80 p-5">
            <p className="font-mono text-sm font-bold text-accent">0{index + 1}</p>
            <h3 className="mt-2 text-lg font-extrabold">{project.name}</h3>
            <p className="mt-1 text-sm text-soft">{project.detail}</p>
          </SpotlightCard>
        </li>
      ))}
    </ul>
  );
}
