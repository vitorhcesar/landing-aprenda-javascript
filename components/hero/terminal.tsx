"use client";

import { useEffect, useState } from "react";

const COMMAND = "python validar.py todos";

function OkLine({ text, className }: { text: string; className?: string }) {
  return (
    <span className={className}>
      {"\n"}
      <span className="ok">✓</span> {text} <span className="ok">passou</span>
    </span>
  );
}

function Score({ value }: { value: number }) {
  return (
    <>
      {"\n"}
      <span className="y">placar</span> {value}/122
      <div className="bar-prog">
        <b style={{ transform: `scaleX(${value / 122})` }} />
      </div>
    </>
  );
}

function FinalScore() {
  return (
    <pre className="term-final">
      <span className="p">$</span> {COMMAND}
      <OkLine text="001 duas linhas ............" />
      <OkLine className="l2" text="060 funções ................" />
      <OkLine text="122 orquestrador .........." />
      <Score value={122} />
    </pre>
  );
}

export function Terminal() {
  const [chars, setChars] = useState(0);
  const [lines, setLines] = useState(0);
  const [count, setCount] = useState(0);
  const [caret, setCaret] = useState(false);

  useEffect(() => {
    if (!document.documentElement.classList.contains("motion")) return;

    let cancelled = false;
    const timers: number[] = [];

    timers.push(
      window.setTimeout(() => {
        if (cancelled) return;
        setCaret(true);
        let index = 0;
        const typing = window.setInterval(() => {
          index += 1;
          setChars(index);
          if (index >= COMMAND.length) {
            clearInterval(typing);
            setCaret(false);
            timers.push(
              window.setTimeout(() => setLines(1), 300),
              window.setTimeout(() => setLines(2), 720),
              window.setTimeout(() => setLines(3), 1140),
              window.setTimeout(() => {
                let value = 0;
                const counter = window.setInterval(() => {
                  value = Math.min(122, value + 3);
                  setCount(value);
                  if (value >= 122) clearInterval(counter);
                }, 28);
                timers.push(counter);
              }, 1560),
            );
          }
        }, 45);
        timers.push(typing);
      }, 1900),
    );

    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  return (
    <>
      <FinalScore />
      <pre className="term-live">
        <span className="p">$</span> {COMMAND.slice(0, chars)}
        {caret ? <span className="caret" /> : null}
        {lines >= 1 ? <OkLine text="001 duas linhas ............" /> : null}
        {lines >= 2 ? <OkLine className="l2" text="060 funções ................" /> : null}
        {lines >= 3 ? <OkLine text="122 orquestrador .........." /> : null}
        {lines >= 3 ? <Score value={count} /> : null}
      </pre>
    </>
  );
}
