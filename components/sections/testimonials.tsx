import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { testimonialsSection } from "@/data/content";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <Section id="testimonials" title={testimonialsSection.title} className="bg-ink">
      <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {testimonials.map((item) => (
          <li key={`${item.name}-${item.text.slice(0, 24)}`}>
            <Reveal className="h-full">
              <article className="flex h-full flex-col gap-4 rounded-3xl border border-accent/20 bg-navy/80 p-6">
                <p className="text-[16px] leading-relaxed text-soft">{item.text}</p>
                <div className="mt-auto flex items-center gap-3">
                  {item.photo ? (
                    <Image
                      src={item.photo}
                      alt=""
                      width={48}
                      height={48}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                  ) : null}
                  <div>
                    {item.link ? (
                      <a
                        href={item.link}
                        className="font-extrabold text-white underline decoration-accent/40 underline-offset-4"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item.name}
                      </a>
                    ) : (
                      <p className="font-extrabold">{item.name}</p>
                    )}
                    {item.context ? <p className="text-sm text-soft/80">{item.context}</p> : null}
                  </div>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
