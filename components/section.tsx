import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";

export function Section({
  id,
  title,
  children,
  className = "",
}: {
  id?: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-8 px-5 py-20 sm:px-8 md:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-6xl">
        <Reveal>
          <h2 className="max-w-4xl text-balance text-[clamp(1.75rem,4vw,2.8rem)] font-extrabold leading-[1.12] tracking-[-0.03em]">
            {title}
          </h2>
        </Reveal>
        <div className="mt-8 flex flex-col gap-8 md:mt-10 md:gap-10">{children}</div>
      </div>
    </section>
  );
}
