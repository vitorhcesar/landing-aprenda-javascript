"use client";

import { armCheckoutHref, useCheckoutHref } from "@/components/checkout-href";
import type { ReactNode } from "react";

export function CtaLink({
  children,
  location,
  className = "",
  discountBadge = false,
}: {
  children: ReactNode;
  location: string;
  className?: string;
  /** Selo “-45%” no canto superior direito (hero e oferta principal). */
  discountBadge?: boolean;
}) {
  const href = useCheckoutHref();

  const link = (
    <a
      className={
        className ? `btn-cta cta-emphasis ${className}` : "btn-cta cta-emphasis"
      }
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

  if (!discountBadge) return link;

  return (
    <span className="cta-badge-wrap relative inline-flex max-w-full">
      <span className="cta-discount-badge-left" aria-hidden="true">
        Oferta -45%
      </span>
      {link}
      <span className="cta-discount-badge line-through" aria-hidden="true">
        de R$ 67,00
      </span>
    </span>
  );
}
