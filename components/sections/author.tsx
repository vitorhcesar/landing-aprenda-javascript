import { SpotlightCard } from "@/components/spotlight-card";
import { Copy } from "@/components/rich-text";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { author } from "@/data/content";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/data/site";

export function Author() {
  return (
    <Section id="author" title={author.title} className="bg-[#101c34]">
      <Reveal>
        <div className="max-w-3xl space-y-4">
          {author.paragraphs.map((paragraph) => (
            <Copy key={paragraph} text={paragraph} />
          ))}
        </div>
      </Reveal>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {author.highlights.map((item) => (
          <li key={item.title}>
            <SpotlightCard className="h-full rounded-2xl border border-accent/20 bg-ink p-5">
              <h3 className="text-lg font-extrabold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-soft">{item.detail}</p>
            </SpotlightCard>
          </li>
        ))}
      </ul>
      <Reveal>
        <p className="text-[17px] leading-[1.65] text-soft">
          {author.support}{" "}
          <a
            href={INSTAGRAM_URL}
            className="font-bold text-accent underline decoration-accent/40 underline-offset-4"
            target="_blank"
            rel="noopener noreferrer"
          >
            {INSTAGRAM_HANDLE}
          </a>
          .
        </p>
      </Reveal>
    </Section>
  );
}
