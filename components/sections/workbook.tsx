import { IncludedBento } from "@/components/included-bento";
import { ProjectCards } from "@/components/project-cards";
import { Reveal } from "@/components/reveal";
import { Copy } from "@/components/rich-text";
import { Section } from "@/components/section";
import { LearningPath } from "@/components/learning-path";
import { workbook } from "@/data/content";

export function Workbook() {
  return (
    <Section id="workbook" title={workbook.title} className="bg-ink">
      <Reveal>
        <div className="max-w-3xl space-y-4">
          <Copy text={workbook.intro} />
          <Copy text={workbook.verified} />
        </div>
      </Reveal>

      <div>
        <Reveal>
          <h3 className="text-xl font-extrabold md:text-2xl">{workbook.includedTitle}</h3>
        </Reveal>
        <div className="mt-5">
          <IncludedBento />
        </div>
      </div>

      <div>
        <Reveal>
          <h3 className="text-xl font-extrabold md:text-2xl">{workbook.pathTitle}</h3>
        </Reveal>
        <div className="mt-5">
          <LearningPath />
        </div>
      </div>

      <ProjectCards />
    </Section>
  );
}
