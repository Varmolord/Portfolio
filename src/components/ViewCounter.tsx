"use client";

import { useEffect, useState } from "react";
import { registerView } from "@/app/actions";

const KEY = "portfolio-view-counted";

/** Counts one view per browser session and shows the total. Hidden until the number arrives. */
export function ViewCounter({ template, locale }: { template: string; locale: string }) {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let cached: string | null = null;
    try {
      cached = sessionStorage.getItem(KEY);
    } catch {}

    // Already counted this session: reuse the stored number instead of incrementing again.
    const reuse = cached !== null && !Number.isNaN(Number(cached));

    let cancelled = false;
    const load = reuse ? Promise.resolve(Number(cached)) : registerView();
    load.then((n) => {
      if (cancelled || n === null) return;
      setCount(n);
      try {
        sessionStorage.setItem(KEY, String(n));
      } catch {}
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (count === null) return null;
  return <span>{template.replace("{n}", count.toLocaleString(locale))}</span>;
}
