"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MessageCircle, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { isRtlLang, LangCode } from "@/lib/i18n";
import type { MajorsData } from "@/lib/types";
import { cn, formatCountUnit, normalizeSearchText } from "@/lib/utils";

interface MajorsClientProps {
  lang: LangCode;
  data: MajorsData;
}

export function MajorsClient({ lang, data }: MajorsClientProps) {
  const [query, setQuery] = useState("");
  const [branch, setBranch] = useState("");
  const rtl = isRtlLang(lang);
  const Arrow = rtl ? ArrowLeft : ArrowRight;

  const filtered = useMemo(() => {
    const nq = normalizeSearchText(query);
    return data.items.filter((m) => {
      if (branch && m.branch !== branch) return false;
      if (nq && !normalizeSearchText(`${m.name} ${m.description}`).includes(nq)) return false;
      return true;
    });
  }, [data.items, query, branch]);

  return (
    <div className="space-y-6">
      {/* Search + Branch Tabs */}
      <div className="rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111C33] p-4 shadow-xs sm:p-5">
        <label className="relative flex max-w-md items-center">
          <Search className="pointer-events-none absolute start-3.5 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={data.searchPlaceholder}
            autoComplete="off"
            className="h-11 w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] pe-3.5 ps-10 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#16325C] focus:bg-white dark:bg-[#111C33] focus:outline-none"
          />
        </label>

        <div className="mt-4 flex flex-wrap gap-2">
          {data.tabs.map((tab) => {
            const active = branch === tab.value;
            return (
              <button
                key={tab.value || "__all"}
                type="button"
                onClick={() => setBranch(tab.value)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                  active
                    ? "border-[#16325C] bg-[#16325C] text-white"
                    : "border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] text-[#334155] dark:text-[#CBD5E1] hover:border-slate-300 hover:bg-white dark:hover:bg-[#172542] dark:bg-[#111C33]"
                )}
              >
                <span>{tab.label}</span>
                {tab.count !== null && (
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 text-[11px]",
                      active ? "bg-white dark:bg-[#111C33]/20 text-white" : "bg-slate-200/80 text-[#334155] dark:text-[#CBD5E1]"
                    )}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Count + Degrees Link */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-bold text-[#16325C]">
          {formatCountUnit(lang, filtered.length, data.unitLabel)}
        </p>
        {data.degreesLink && (
          <Link
            href={data.degreesLink.href}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B45309] dark:text-[#F59E0B] hover:text-[#1E40AF]"
          >
            <span>{data.degreesLink.label}</span>
            <Arrow className="h-4 w-4" />
          </Link>
        )}
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111C33] p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
          >
            <Badge variant="amber" className="self-start">
              {item.branch}
            </Badge>
            <h3 className="mt-3 text-lg font-extrabold text-[#16325C]">{item.name}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
              {item.description}
            </p>
            <a
              href={item.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#16325C] transition-colors hover:text-[#1E40AF]"
            >
              <MessageCircle className="h-4 w-4 text-[#B45309] dark:text-[#F59E0B]" />
              <span>{item.ctaLabel}</span>
              <Arrow className="h-4 w-4" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
