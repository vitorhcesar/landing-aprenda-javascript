"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/attribution-cookie";

export const ATTRIBUTION_RECAPTURE_EVENT = "vh-attribution-recapture";

function hasAdvertisingConsent(storageKey: string) {
  try {
    const stored = localStorage.getItem(storageKey);
    return stored === "accepted" || stored === "aceito";
  } catch {
    return false;
  }
}

// Grava o cookie vh_attr com a origem da visita (UTM, fbclid, src, sck).
// O fbclid só entra no cookie com consentimento de publicidade.
export function AttributionCapture({ consentStorageKey }: { consentStorageKey: string }) {
  useEffect(() => {
    function capture() {
      try {
        captureAttribution({
          href: window.location.href,
          referrer: document.referrer,
          hostname: window.location.hostname,
          secure: window.location.protocol === "https:",
          advertisingConsent: hasAdvertisingConsent(consentStorageKey),
          cookieHeader: document.cookie,
          nowMs: Date.now(),
          writeCookie: (cookie) => {
            document.cookie = cookie;
          },
        });
      } catch {
        // atribuição nunca atrapalha a página
      }
    }

    capture();
    window.addEventListener(ATTRIBUTION_RECAPTURE_EVENT, capture);
    return () => window.removeEventListener(ATTRIBUTION_RECAPTURE_EVENT, capture);
  }, [consentStorageKey]);

  return null;
}
