"use client";

import { useEffect, useRef, type CSSProperties } from "react";

const COMMAND = 'console.log("Olá, JavaScript!")';
const OUTPUT = "Olá, JavaScript!";

export function PainTerminal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !document.documentElement.classList.contains("motion")) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        el.classList.add("seen");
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
      className="pain-terminal h-full overflow-hidden rounded-2xl border border-accent/30 bg-[#0a1224] font-mono text-[13px] leading-7 shadow-[0_30px_60px_-28px_rgba(0,0,0,0.85)]"
      style={{ "--end": `${COMMAND.length}ch` } as CSSProperties}
    >
      <div className="flex items-center gap-1.5 border-b border-accent/15 px-4 py-2.5 text-[11px] text-soft/50">
        <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2">node</span>
      </div>
      <div className="px-4 py-3">
        <p className="whitespace-nowrap text-soft">
          <span className="text-accent">&gt; </span>
          <span className="pain-typing">
            <span className="pain-text">{COMMAND}</span>
            <i className="pain-caret" aria-hidden="true" />
          </span>
        </p>
        <p className="pain-output text-ok">{OUTPUT}</p>
      </div>
    </div>
  );
}
