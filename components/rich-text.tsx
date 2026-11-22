import { Fragment, type ReactNode } from "react";

const TOKEN = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;

function renderToken(part: string): ReactNode {
  if (part.startsWith("**") && part.endsWith("**")) {
    return <strong className="font-bold text-white">{part.slice(2, -2)}</strong>;
  }
  if (part.startsWith("`") && part.endsWith("`")) {
    return (
      <code className="rounded-md bg-white/10 px-1.5 py-0.5 font-mono text-[0.9em] text-accent">
        {part.slice(1, -1)}
      </code>
    );
  }
  if (part.startsWith("*") && part.endsWith("*")) {
    return <em>{part.slice(1, -1)}</em>;
  }
  const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
  if (link) {
    const external = link[2].startsWith("http");
    return (
      <a
        href={link[2]}
        className="font-bold text-accent underline decoration-accent/40 underline-offset-4"
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {link[1]}
      </a>
    );
  }
  return part;
}

export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(TOKEN).map((part, index) => (
        <Fragment key={index}>{renderToken(part)}</Fragment>
      ))}
    </>
  );
}

export function Copy({ text, className = "" }: { text: string; className?: string }) {
  return (
    <p className={`text-[17px] leading-[1.65] text-soft ${className}`}>
      <Rich text={text} />
    </p>
  );
}
