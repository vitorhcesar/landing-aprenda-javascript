"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import type { Pagina } from "@/data/paginas";

export function Gallery({
  items,
  label,
  destaque = false,
}: {
  items: Pagina[];
  label: string;
  destaque?: boolean;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(1);
  const current = items[active];

  function open(index: number) {
    setActive(index);
    setZoom(1);
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  function step(delta: number) {
    setActive((value) => (value + delta + items.length) % items.length);
    setZoom(1);
  }

  function inclinar(event: PointerEvent<HTMLButtonElement>) {
    if (!document.documentElement.classList.contains("motion")) return;
    if (!window.matchMedia("(hover: hover) and (min-width: 768px)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const mx = (event.clientX - rect.left) / rect.width;
    const my = (event.clientY - rect.top) / rect.height;
    event.currentTarget.style.setProperty("--ry", `${(mx - 0.5) * 6}deg`);
    event.currentTarget.style.setProperty("--rx", `${(0.5 - my) * 4}deg`);
  }

  function soltar(event: PointerEvent<HTMLButtonElement>) {
    event.currentTarget.style.setProperty("--rx", "0deg");
    event.currentTarget.style.setProperty("--ry", "0deg");
  }

  if (!current) return null;

  return (
    <>
      <ul
        className={
          destaque
            ? "grid grid-cols-1 lg:sticky lg:top-8"
            : "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
        }
        aria-label={label}
      >
        {items.map((item, index) => (
          <li key={item.legenda} className="galeria-item">
            <button
              type="button"
              className="galeria-pagina group w-full overflow-hidden rounded-2xl border border-accent/20 bg-white text-left shadow-[0_18px_40px_-24px_rgba(0,0,0,0.8)]"
              onClick={() => open(index)}
              onPointerMove={inclinar}
              onPointerLeave={soltar}
            >
              <Image
                src={item.imagem}
                alt={item.alt}
                sizes={destaque ? "(max-width: 1024px) 92vw, 400px" : "(max-width: 640px) 46vw, 240px"}
                className="h-auto w-full"
              />
              <span className="block px-3 py-2 text-sm font-bold text-ink">{item.legenda}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={current.legenda}
        onClose={() => setZoom(1)}
      >
        <div className="flex h-full flex-col">
          <div className="flex flex-wrap items-center gap-2 border-b border-accent/20 px-4 py-3">
            <p className="mr-auto text-sm font-bold">{current.legenda}</p>
            <button
              type="button"
              className="min-h-11 rounded-lg border border-accent/30 px-3 text-sm font-bold"
              onClick={() => setZoom((value) => Math.max(1, Number((value - 0.25).toFixed(2))))}
            >
              Diminuir
            </button>
            <button
              type="button"
              className="min-h-11 rounded-lg border border-accent/30 px-3 text-sm font-bold"
              onClick={() => setZoom((value) => Math.min(3, Number((value + 0.25).toFixed(2))))}
            >
              Aumentar
            </button>
            {items.length > 1 ? (
              <>
                <button
                  type="button"
                  className="min-h-11 rounded-lg border border-accent/30 px-3 text-sm font-bold"
                  onClick={() => step(-1)}
                >
                  Anterior
                </button>
                <button
                  type="button"
                  className="min-h-11 rounded-lg border border-accent/30 px-3 text-sm font-bold"
                  onClick={() => step(1)}
                >
                  Próxima
                </button>
              </>
            ) : null}
            <button
              type="button"
              className="min-h-11 rounded-lg bg-cta px-4 text-sm font-extrabold text-ink"
              onClick={close}
            >
              Fechar
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-auto p-4">
            <div className="mx-auto" style={{ width: `${Math.round(zoom * 100)}%`, maxWidth: zoom === 1 ? 920 : "none" }}>
              <Image
                src={current.imagem}
                alt={current.alt}
                sizes="100vw"
                className="h-auto w-full bg-white"
              />
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
