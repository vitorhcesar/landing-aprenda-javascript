"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { beneficios } from "@/data/conteudo";

function Numero({ valor, ativo }: { valor: number; ativo: boolean }) {
  const [atual, setAtual] = useState(valor);
  const comecou = useRef(false);

  useLayoutEffect(() => {
    if (!ativo || comecou.current) return;
    comecou.current = true;
    setAtual(0);
  }, [ativo]);

  useEffect(() => {
    if (!ativo || !comecou.current) return;
    let frame = 0;
    const inicio = performance.now();
    const tick = (agora: number) => {
      const t = Math.min(1, (agora - inicio) / 1100);
      const eased = 1 - (1 - t) ** 3;
      setAtual(Math.round(valor * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [ativo, valor]);

  return (
    <p
      className="text-3xl font-extrabold tracking-[-0.04em] text-cta tabular-nums"
      aria-label={String(valor)}
    >
      <span aria-hidden="true">{atual}</span>
    </p>
  );
}

export function Beneficios() {
  const ref = useRef<HTMLElement>(null);
  const [ativo, setAtivo] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !document.documentElement.classList.contains("motion")) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) setAtivo(true);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setAtivo(true);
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
      data-secao="beneficios"
      className="border-y border-accent/15 bg-[#101c34] px-5 py-8 sm:px-8"
      aria-label="O que a apostila inclui"
    >
      <ul className="beneficios-lista mx-auto max-w-6xl">
        {beneficios.map((item) => (
          <li key={item.legenda}>
            <Numero valor={Number(item.numero)} ativo={ativo} />
            <p className="mt-1 text-sm font-semibold leading-snug text-soft">{item.legenda}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
