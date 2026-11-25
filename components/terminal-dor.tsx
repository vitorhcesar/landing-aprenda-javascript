"use client";

import { useEffect, useRef, type CSSProperties } from "react";

const COMANDO = 'print("Olá, Python!")';
const SAIDA = "Olá, Python!";

export function TerminalDor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !document.documentElement.classList.contains("motion")) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        el.classList.add("visto");
        observer.disconnect();
      },
      { threshold: 0.45 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="dor-terminal h-full overflow-hidden rounded-2xl border border-accent/30 bg-[#0a1224] font-mono text-[13px] leading-7 shadow-[0_30px_60px_-28px_rgba(0,0,0,0.85)]"
      style={{ "--fim": `${COMANDO.length}ch` } as CSSProperties}
    >
      <div className="flex items-center gap-1.5 border-b border-accent/15 px-4 py-2.5 text-[11px] text-soft/50">
        <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2">python</span>
      </div>
      <div className="px-4 py-3">
        <p className="whitespace-nowrap text-soft">
          <span className="text-accent">&gt;&gt;&gt; </span>
          <span className="dor-digitando">
            <span className="dor-texto">{COMANDO}</span>
            <i className="dor-caret" aria-hidden="true" />
          </span>
        </p>
        <p className="dor-saida text-ok">{SAIDA}</p>
      </div>
    </div>
  );
}
