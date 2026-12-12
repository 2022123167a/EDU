"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export interface JumpItem {
  id: string;
  label: string;
}

export function StickyJumpBar({ items }: { items: JumpItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id || "");

  useEffect(() => {
    if (!items.length || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-140px 0px -65% 0px", threshold: 0.01 }
    );

    for (const item of items) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [items]);

  if (items.length < 2) return null;

  return (
    <div className="sticky top-[72px] z-30 border-b border-[#E2E8F0] bg-white/90 backdrop-blur-md dark:border-[#1E293B] dark:bg-[#0B1120]/90">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Page sections"
          className="no-scrollbar flex items-center gap-2 overflow-x-auto py-2.5"
        >
          {items.map((item) => {
            const active = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={cn(
                  "shrink-0 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all",
                  active
                    ? "bg-[#16325C] text-white shadow-xs dark:bg-[#F59E0B] dark:text-[#0F172A]"
                    : "bg-[#F8FAFC] text-[#334155] hover:bg-[#EFF6FF] hover:text-[#16325C] dark:bg-[#111C33] dark:text-[#CBD5E1] dark:hover:bg-[#172542] dark:hover:text-white"
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
