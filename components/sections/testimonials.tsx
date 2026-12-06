import { Reveal } from "@/components/reveal";
import { TestimonialsCarousel } from "@/components/testimonials-carousel";
import { testimonialsSection } from "@/data/content";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section
      id="testimonials"
      data-section="testimonials"
      className="scroll-mt-8 bg-[#101c34] px-5 py-8 sm:px-8 md:py-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <Reveal>
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-accent">{testimonialsSection.eyebrow}</p>
          <h2 className="mt-3 max-w-4xl text-balance text-[clamp(1.75rem,4vw,2.8rem)] font-extrabold leading-[1.12] tracking-[-0.03em]">
            {testimonialsSection.title}
          </h2>
        </Reveal>
        <Reveal className="mt-8 md:mt-10">
          <TestimonialsCarousel items={testimonials} />
        </Reveal>
      </div>
    </section>
  );
}