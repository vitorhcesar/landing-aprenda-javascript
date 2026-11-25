"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { benefits } from "@/data/content";

function Count({ value, active }: { value: number; active: boolean }) {
  const [current, setCurrent] = useState(value);
  const started = useRef(false);

  useLayoutEffect(() => {
    if (!active || started.current) return;
    started.current = true;
    setCurrent(0);
  }, [active]);

  useEffect(() => {
    if (!active || !started.current) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 1100);
      const eased = 1 - (1 - progress) ** 3;
      setCurrent(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, value]);

  return (
    <p className="text-3xl font-extrabold tracking-[-0.04em] text-cta tabular-nums" aria-label={String(value)}>
      <span aria-hidden="true">{current}</span>
    </p>
  );
}

export function Benefits() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !document.documentElement.classList.contains("motion")) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) setActive(true);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setActive(true);
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      data-section="benefits"
      className="border-y border-accent/15 bg-[#101c34] px-5 py-8 sm:px-8"
      aria-label="O que a apostila inclui"
    >
      <ul className="benefits-list mx-auto max-w-6xl">
        {benefits.map((item) => (
          <li key={item.caption}>
            <Count value={Number(item.value)} active={active} />
            <p className="mt-1 text-sm font-semibold leading-snug text-soft">{item.caption}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
