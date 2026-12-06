"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import type { Testimonial } from "@/data/testimonials";

function InitialAvatar({ name }: { name: string }) {
  const initial = name.trim().charAt(0).toUpperCase();
  return (
    <span
      aria-hidden="true"
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-accent/25 bg-[#F5F3EE] text-lg font-extrabold text-navy"
    >
      {initial}
    </span>
  );
}

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <article className="flex h-full flex-col gap-5 rounded-3xl border border-accent/25 bg-gradient-to-b from-navy/90 to-[#0f1a32] p-6 shadow-[0_24px_50px_-36px_rgba(0,0,0,0.9)] md:p-8">
      <blockquote className="text-[16px] leading-relaxed text-soft md:text-[17px]">{item.text}</blockquote>
      <footer className="mt-auto flex items-center gap-3 border-t border-accent/15 pt-4">
        {item.photo ? (
          <Image
            src={item.photo}
            alt=""
            width={48}
            height={48}
            className="h-12 w-12 rounded-full object-cover"
          />
        ) : (
          <InitialAvatar name={item.name} />
        )}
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
          <p className="font-extrabold text-white">{item.name}</p>
        )}
      </footer>
    </article>
  );
}

export function TestimonialsCarousel({ items }: { items: readonly Testimonial[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const slide = useCallback(
    (dir: -1 | 1) => {
      const next = Math.max(0, Math.min(items.length - 1, index + dir));
      setIndex(next);
      const node = trackRef.current?.children[next];
      if (node instanceof HTMLElement) node.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    },
    [index, items.length],
  );

  const count = items.length;

  if (count === 1) {
    return (
      <div className="mx-auto w-full max-w-2xl">
        <TestimonialCard item={items[0]!} />
      </div>
    );
  }

  const useNavCarousel = count > 3;
  const useTripleLayout = count === 3;

  return (
    <div className="relative">
      {useNavCarousel ? (
        <div className="mb-4 flex items-center justify-end gap-2 md:absolute md:right-0 md:-top-14 md:mb-0">
          <button
            type="button"
            className="rounded-full border border-accent/35 bg-navy/80 px-3 py-2 text-sm font-bold text-soft transition hover:border-accent hover:text-white disabled:opacity-40"
            onClick={() => slide(-1)}
            disabled={index === 0}
            aria-label="Depoimento anterior"
          >
            ←
          </button>
          <button
            type="button"
            className="rounded-full border border-accent/35 bg-navy/80 px-3 py-2 text-sm font-bold text-soft transition hover:border-accent hover:text-white disabled:opacity-40"
            onClick={() => slide(1)}
            disabled={index === items.length - 1}
            aria-label="Próximo depoimento"
          >
            →
          </button>
        </div>
      ) : null}
      <ul
        ref={trackRef}
        className={
          useTripleLayout
            ? "flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden"
            : useNavCarousel
              ? "flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              : "grid gap-4 md:grid-cols-2"
        }
      >
        {items.map((item) => (
          <li
            key={`${item.name}-${item.text.slice(0, 24)}`}
            className={
              useTripleLayout
                ? "w-[min(88vw,22rem)] shrink-0 snap-center sm:w-[24rem] lg:w-auto lg:min-w-0 lg:shrink"
                : useNavCarousel
                  ? "w-[min(100%,22rem)] shrink-0 snap-center sm:w-[24rem]"
                  : "min-w-0"
            }
          >
            <TestimonialCard item={item} />
          </li>
        ))}
      </ul>
    </div>
  );
}