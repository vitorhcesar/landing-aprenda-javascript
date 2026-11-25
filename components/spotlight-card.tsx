"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

export function SpotlightCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(event: PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || !document.documentElement.classList.contains("motion")) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    el.style.setProperty("--mx", ((event.clientX - rect.left) / rect.width).toFixed(4));
    el.style.setProperty("--my", ((event.clientY - rect.top) / rect.height).toFixed(4));
  }

  function onLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.removeProperty("--mx");
    el.style.removeProperty("--my");
  }

  return (
    <div ref={ref} className={`spotlight ${className}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </div>
  );
}
