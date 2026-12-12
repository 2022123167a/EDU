"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buildLangPath, LangCode } from "@/lib/i18n";
import type { BlogData } from "@/lib/types";
import { cn } from "@/lib/utils";

interface BlogClientProps {
  lang: LangCode;
  data: BlogData["index"];
}

export function BlogClient({ lang, data }: BlogClientProps) {
  const [category, setCategory] = useState("");

  const filtered = useMemo(() => {
    if (!category) return data.items;
    return data.items.filter((a) => a.category === category);
  }, [data.items, category]);

  return (
    <div className="space-y-8">
      {/* Category Pills */}
      <div className="flex flex-wrap gap-2">
        {data.categories.map((cat) => {
          const active = category === cat.value;
          return (
            <button
              key={cat.value || "__all"}
              type="button"
              onClick={() => setCategory(cat.value)}
              className={cn(
                "rounded-full border px-4 py-2 text-xs font-semibold transition-all cursor-pointer",
                active
                  ? "border-[#16325C] bg-[#16325C] text-white shadow-xs"
                  : "border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111C33] text-[#334155] dark:text-[#CBD5E1] hover:border-slate-300 hover:bg-[#F8FAFC] dark:hover:bg-[#172542]"
              )}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((art) => (
          <Link
            key={art.slug}
            href={buildLangPath(lang, `/blog/${art.slug}/`)}
            className="group flex flex-col rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111C33] p-6 shadow-xs transition-all hover:-translate-y-1 hover:border-slate-300 hover:shadow-md"
          >
            <Badge variant="amber" className="self-start">
              {art.category}
            </Badge>
            <h3 className="mt-3 text-lg font-extrabold leading-snug text-[#16325C] transition-colors group-hover:text-[#1E40AF]">
              {art.title}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
              {art.excerpt}
            </p>
            {art.readTime && (
              <div className="mt-4 flex items-center gap-1.5 border-t border-slate-100 dark:border-[#1E293B] pt-3 text-xs font-medium text-[#64748B] dark:text-slate-400">
                <Clock className="h-3.5 w-3.5 text-slate-400" />
                <span>{art.readTime}</span>
              </div>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
