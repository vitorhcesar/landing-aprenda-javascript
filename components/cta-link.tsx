"use client";

import type { ReactNode } from "react";
import { armCheckoutHref, useCheckoutHref } from "@/components/checkout-href";

export function CtaLink({
  children,
  location,
  className = "",
}: {
  children: ReactNode;
  location: string;
  className?: string;
}) {
  const href = useCheckoutHref();

  return (
    <a
      className={className ? `btn-cta ${className}` : "btn-cta"}
      href={href}
      data-cta={location}
      onPointerDown={armCheckoutHref}
      onFocus={armCheckoutHref}
    >
      <span>{children}</span>
      <svg
        aria-hidden="true"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </a>
  );
}
