import { guarantee } from "@/data/content";

export function GuaranteeNote({ className = "" }: { className?: string }) {
  return (
    <p className={`inline-flex items-center gap-2 text-sm font-bold text-soft ${className}`}>
      <span className="h-2 w-2 rounded-full bg-ok" aria-hidden="true" />
      {guarantee.note}
    </p>
  );
}
