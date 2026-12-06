"use client";

import type { ReactNode } from "react";
import { armCheckoutHref, useCheckoutHref } from "@/components/checkout-href";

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

  if (!discountBadge) return link;

  return (
    <span className="cta-badge-wrap relative inline-flex max-w-full">
      {link}
      <span className="cta-discount-badge" aria-hidden="true">
        -45%
      </span>
    </span>
  );
}
