"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpStatProps {
  to: number;
  plus: boolean;
  display: string;
}

export function CountUpStat({ to, plus, display }: CountUpStatProps) {
  const [text, setText] = useState(display);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const fmt = (n: number) => n.toLocaleString("en-US");
    let animated = false;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !animated) {
            animated = true;
            io.unobserve(entry.target);
            const dur = 1200;
            let start: number | null = null;
            const step = (ts: number) => {
              if (!start) start = ts;
              const p = Math.min(1, (ts - start) / dur);
              const val = Math.round(to * (1 - Math.pow(1 - p, 3)));
              setText(`${plus && p === 1 ? "+" : ""}${fmt(val)}`);
              if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          }
        }
      },
      { threshold: 0.35 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [to, plus]);

  return <span ref={ref}>{text}</span>;
}
