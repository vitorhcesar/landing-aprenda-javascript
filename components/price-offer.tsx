import type { ReactNode } from "react";
import { pricing } from "@/data/pricing";

type PriceOfferProps = {
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
  suffix?: ReactNode;
};

const sizeClasses = {
  xs: {
    wrap: "gap-1.5 text-sm",
    compare: "text-[0.85em]",
    current: "text-base font-extrabold",
  },
  sm: {
    wrap: "gap-2 text-[14.5px]",
    compare: "text-sm",
    current: "text-[15px] font-bold text-white",
  },
  md: {
    wrap: "gap-2 text-lg",
    compare: "text-base",
    current: "text-2xl font-extrabold tracking-[-0.03em] text-cta",
  },
  lg: {
    wrap: "gap-3",
    compare: "text-xl",
    current: "text-5xl font-extrabold tracking-[-0.04em] text-cta",
  },
} as const;

export function PriceOffer({ size = "sm", className = "", suffix }: PriceOfferProps) {
  const styles = sizeClasses[size];

  return (
    <span className={`inline-flex flex-wrap items-baseline ${styles.wrap} ${className}`}>
      {pricing.compareAt ? (
        <span className={`text-soft/75 line-through decoration-soft/50 ${styles.compare}`}>
          de {pricing.compareAt}
        </span>
      ) : null}
      <span className={`text-cta ${styles.current}`}>
        {pricing.compareAt ? "por " : ""}
        {pricing.current}
      </span>
      {suffix ? <span className="text-soft">{suffix}</span> : null}
    </span>
  );
}