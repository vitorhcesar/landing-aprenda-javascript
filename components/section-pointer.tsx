"use client";

import { useEffect } from "react";

export function SectionPointer({ id }: { id: string }) {
  useEffect(() => {
    if (!document.documentElement.classList.contains("motion")) return;
    const el = document.getElementById(id);
    if (!el) return;

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      el.style.setProperty("--mx", ((event.clientX - rect.left) / rect.width).toFixed(4));
      el.style.setProperty("--my", ((event.clientY - rect.top) / rect.height).toFixed(4));
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    return () => el.removeEventListener("pointermove", onMove);
  }, [id]);

  return null;
}
