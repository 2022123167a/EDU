"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Clock, MapPin, X } from "lucide-react";
import { buildLangPath, LangCode } from "@/lib/i18n";
import {
  clearRecentUnis,
  pushRecentUni,
  readRecentUnis,
  RecentUniEntry,
  subscribeRecentUnis,
} from "@/lib/recently-viewed";
import { getUxStrings } from "@/lib/ux-strings";

export function RecentlyViewedTracker({ entry }: { entry: RecentUniEntry }) {
  useEffect(() => {
    pushRecentUni(entry);
  }, [entry.slug, entry.name, entry.locationText, entry.typeBadge, entry.lang]);
  return null;
}

interface RecentlyViewedStripProps {
  lang: LangCode;
  variant?: "catalog" | "drawer";
  onNavigate?: () => void;
}

export function RecentlyViewedStrip({
  lang,
  variant = "catalog",
  onNavigate,
}: RecentlyViewedStripProps) {
  const ux = getUxStrings(lang);
  const [items, setItems] = useState<RecentUniEntry[]>([]);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    setItems(readRecentUnis());
    return subscribeRecentUnis(setItems);
  }, []);

  if (dismissed || items.length === 0) return null;

  if (variant === "drawer") {
    return (
      <div className="mt-5 border-t border-[#E2E8F0] pt-4 dark:border-[#1E293B]">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#16325C] dark:text-[#F8FAFC]">
            <Clock className="h-3.5 w-3.5 text-[#F59E0B]" />
            {ux.recentlyViewed}
          </span>
          <button
            type="button"
            onClick={() => clearRecentUnis()}
            className="text-[11px] font-semibold text-[#64748B] hover:text-[#16325C] dark:text-slate-400 dark:hover:text-white cursor-pointer"
          >
            {ux.clearRecent}
          </button>
        </div>
        <div className="grid grid-cols-1 gap-2">
          {items.map((u) => (
            <Link
              key={u.slug}
              href={buildLangPath(lang, `/universities/${u.slug}/`)}
              onClick={onNavigate}
              className="flex items-center justify-between gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs transition-colors hover:border-[#F59E0B] dark:border-[#1E293B] dark:bg-[#0B1120]"
            >
              <span className="truncate font-bold text-[#16325C] dark:text-[#F8FAFC]">
                {u.name}
              </span>
              <span className="shrink-0 text-[11px] text-[#64748B] dark:text-slate-400">
                {u.locationText}
              </span>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mb-6 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_-8px_rgba(22,50,92,0.06)] dark:border-[#1E293B] dark:bg-[#111C33] dark:shadow-none">
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 text-xs font-bold text-[#16325C] dark:text-[#F8FAFC]">
          <Clock className="h-4 w-4 text-[#F59E0B]" />
          {ux.recentlyViewed}
        </span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => clearRecentUnis()}
            className="text-xs font-semibold text-[#64748B] hover:text-[#16325C] dark:text-slate-400 dark:hover:text-white cursor-pointer"
          >
            {ux.clearRecent}
          </button>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label={ux.dismiss}
            className="inline-flex h-6 w-6 items-center justify-center rounded-lg text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#16325C] dark:text-slate-400 dark:hover:bg-[#0B1120] cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((u) => (
          <Link
            key={u.slug}
            href={buildLangPath(lang, `/universities/${u.slug}/`)}
            className="group flex flex-col rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 transition-all hover:border-[#F59E0B] hover:bg-white dark:border-[#1E293B] dark:bg-[#0B1120] dark:hover:border-[#F59E0B]/60"
          >
            <span className="truncate text-sm font-bold text-[#16325C] group-hover:text-[#1E40AF] dark:text-[#F8FAFC] dark:group-hover:text-[#F59E0B]">
              {u.name}
            </span>
            <span className="mt-1 flex items-center gap-1 truncate text-xs text-[#64748B] dark:text-slate-400">
              <MapPin className="h-3 w-3 shrink-0" />
              {u.locationText}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
