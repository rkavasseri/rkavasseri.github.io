"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

import { goatCounterUrl } from "@/lib/constants";

declare global {
  interface Window {
    goatcounter?: {
      count?: (data: { path: string; referrer: string }) => void;
    };
  }
}

export function GoatCounter() {
  const pathname = usePathname();
  const [ready, setReady] = useState(false);
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    if (!ready || !pathname || previousPath.current === pathname) return;

    const count = () => {
      if (document.visibilityState === "hidden" || !window.goatcounter?.count) {
        return;
      }

      window.goatcounter.count({
        path: pathname,
        referrer: previousPath.current
          ? new URL(previousPath.current, window.location.origin).href
          : document.referrer,
      });
      previousPath.current = pathname;
      document.removeEventListener("visibilitychange", count);
    };

    count();
    if (previousPath.current !== pathname) {
      document.addEventListener("visibilitychange", count);
    }

    return () => document.removeEventListener("visibilitychange", count);
  }, [pathname, ready]);

  // Keep local development out of the site's statistics.
  if (process.env.NODE_ENV !== "production") return null;

  return (
    <Script
      id="goatcounter"
      src="https://gc.zgo.at/count.js"
      strategy="afterInteractive"
      data-goatcounter={`${goatCounterUrl}/count`}
      // Count the initial page and subsequent routes through the same effect.
      data-goatcounter-settings='{"no_onload":true}'
      onReady={() => setReady(true)}
    />
  );
}
