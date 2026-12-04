"use client";

import { useEffect, useState } from "react";

import { goatCounterUrl } from "@/lib/constants";

export function VisitorCount() {
  const [count, setCount] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCount() {
      try {
        const response = await fetch(`${goatCounterUrl}/counter/TOTAL.json`, {
          signal: controller.signal,
        });
        if (!response.ok) return;

        const data: unknown = await response.json();
        if (
          data &&
          typeof data === "object" &&
          "count" in data &&
          typeof data.count === "string"
        ) {
          setCount(data.count);
        }
      } catch {
        // Leave the fallback in place if the service is blocked or unavailable.
      }
    }

    void loadCount();
    return () => controller.abort();
  }, []);

  return (
    <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
      Site visits:{" "}
      <span className="inline-block min-w-[5ch] tabular-nums">{count ?? "—"}</span>
    </p>
  );
}
