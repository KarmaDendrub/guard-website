"use client";

import { useEffect } from "react";
import { pushToDataLayer } from "@/lib/analytics";

/** Delegated click tracking for every tel: link on the site — pushes phone_click to GTM's dataLayer. */
export function PhoneClickTracker() {
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const link = (e.target as HTMLElement | null)?.closest('a[href^="tel:"]');
      if (!(link instanceof HTMLAnchorElement)) return;
      pushToDataLayer({
        event: "phone_click",
        phone_number: link.href.replace("tel:", ""),
      });
      (window as any).gtag?.("event", "conversion", {
        send_to: "AW-958841623/aTAoCNGDwewcEJeGm8kD",
      });
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
