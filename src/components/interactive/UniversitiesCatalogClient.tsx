"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { RotateCcw, Scale, Search, SlidersHorizontal, Wallet, X } from "lucide-react";
import { RecentlyViewedStrip } from "@/components/interactive/RecentlyViewed";
import { UniversityCard } from "@/components/shared/UniversityCard";
import { Button, buttonVariants } from "@/components/ui/button";
import { buildLangPath, LangCode } from "@/lib/i18n";
import type { UniversitiesIndexData } from "@/lib/types";
import { getUxStrings } from "@/lib/ux-strings";
import { cn, formatCountUnit, normalizeSearchText } from "@/lib/utils";

const PAGE_SIZE = 24;
type BudgetRange = "" | "under2500" | "2500to5000" | "5000plus";

interface UniversitiesCatalogClientProps {
  lang: LangCode;
  data: UniversitiesIndexData;
  tuitionBySlug: Record<string, { usd: number; raw: string }>;
}

export function UniversitiesCatalogClient({
  lang,
  data,
  tuitionBySlug,
}: UniversitiesCatalogClientProps) {
  const ux = getUxStrings(lang);
  const searchParams = useSearchParams();
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [type, setType] = useState("");
  const [budget, setBudget] = useState<BudgetRange>("");
  const [sort, setSort] = useState("");
  const [toggles, setToggles] = useState<Record<string, boolean>>({});
  const [shown, setShown] = useState(PAGE_SIZE);
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);

  useEffect(() => {
    const pq = searchParams.get("q");
    const pc = searchParams.get("country");
    const pci = searchParams.get("city");
    if (pq) setQuery(pq);
    if (pc) setCountry(pc);
    if (pci) setCity(pci);
  }, [searchParams]);

  const availableCities = useMemo(() => {
    const map = new Map<string, string>();
    for (const u of data.items) {
      if (!country || u.countryKey === country) {
        if (u.cityKey) map.set(u.cityKey, u.cityLabel || u.cityKey);
      }
    }
    return Array.from(map.entries())
      .map(([value, label]) => ({ value, label }))
      .sort((a, b) => a.label.localeCompare(b.label, lang));
  }, [data.items, country, lang]);

  useEffect(() => {
    if (city && !availableCities.some((c) => c.value === city)) {
      setCity("");
    }
  }, [availableCities, city]);

  const filtered = useMemo(() => {
    const nq = normalizeSearchText(query);
    const list = data.items.filter((u) => {
      if (nq) {
        const hay = normalizeSearchText(
          `${u.searchName} ${u.name} ${u.cityKey} ${u.cityLabel} ${u.countryKey} ${u.countryLabel} ${u.alias}`
        );
        if (!hay.includes(nq)) return false;
      }
      if (country && u.countryKey !== country) return false;
      if (city && u.cityKey !== city) return false;
      if (type && u.type !== type) return false;
      if (toggles.med && !u.med) return false;
      if (toggles.eng && !u.eng) return false;
      if (toggles.en && !u.en) return false;
      if (toggles.house && !u.house) return false;

      if (budget) {
        // Only real, published USD fees are matched. No fee is ever inferred from university type.
        const fee = tuitionBySlug[u.slug];
        if (!fee) return false;
        if (budget === "under2500" && fee.usd >= 2500) return false;
        if (budget === "2500to5000" && (fee.usd < 2500 || fee.usd > 5000)) return false;
        if (budget === "5000plus" && fee.usd <= 5000) return false;
      }
      return true;
    });

    if (sort === "qs") {
      return [...list].sort(
        (a, b) => (parseInt(a.qs, 10) || 9999) - (parseInt(b.qs, 10) || 9999)
      );
    }
    if (sort === "az") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name, lang));
    }
    return list;
  }, [data.items, query, country, city, type, budget, toggles, sort, lang, tuitionBySlug]);

  const hasActiveFilters = Boolean(
    query || country || city || type || budget || sort || Object.values(toggles).some(Boolean)
  );

  const resetAll = () => {
    setQuery("");
    setCountry("");
    setCity("");
    setType("");
    setBudget("");
    setSort("");
    setToggles({});
    setShown(PAGE_SIZE);
  };

  const toggleKey = (k: string) => {
    setToggles((prev) => ({ ...prev, [k]: !prev[k] }));
    setShown(PAGE_SIZE);
  };

  const toggleCompare = (slug: string) => {
    setCompareSlugs((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= 3) return prev;
      return [...prev, slug];
    });
  };

  const visibleItems = filtered.slice(0, shown);
  const nameBySlug = useMemo(
    () => new Map(data.items.map((u) => [u.slug, u.name])),
    [data.items]
  );

  // Only offer budget ranges that contain at least one university with a published fee.
  const publishedUsd = Object.values(tuitionBySlug).map((f) => f.usd);
  const budgetOptions: { value: BudgetRange; label: string }[] = [
    { value: "", label: ux.budgetAll },
    ...(publishedUsd.some((v) => v < 2500)
      ? [{ value: "under2500" as BudgetRange, label: ux.budgetUnder2500 }]
      : []),
    ...(publishedUsd.some((v) => v >= 2500 && v <= 5000)
      ? [{ value: "2500to5000" as BudgetRange, label: ux.budget2500To5000 }]
      : []),
    ...(publishedUsd.some((v) => v > 5000)
      ? [{ value: "5000plus" as BudgetRange, label: ux.budget5000Plus }]
      : []),
  ];

  const inputClass =
    "h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm font-medium text-[#16325C] transition-colors focus:border-[#16325C] focus:bg-white focus:outline-none dark:border-[#1E293B] dark:bg-[#0B1120] dark:text-[#F8FAFC] dark:focus:border-[#F59E0B] cursor-pointer";

  return (
    <div>
      {/* Recently Viewed Strip */}
      <RecentlyViewedStrip lang={lang} variant="catalog" />

      {/* Filter Card */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_-8px_rgba(22,50,92,0.06)] dark:border-[#1E293B] dark:bg-[#111C33] dark:shadow-none sm:p-5">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <label className="relative flex items-center md:col-span-5">
            <Search className="pointer-events-none absolute start-3.5 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShown(PAGE_SIZE);
              }}
              placeholder={data.filters.searchPlaceholder}
              autoComplete="off"
              className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] pe-3.5 ps-10 text-sm text-[#334155] placeholder:text-slate-400 transition-colors focus:border-[#16325C] focus:bg-white focus:outline-none dark:border-[#1E293B] dark:bg-[#0B1120] dark:text-[#F8FAFC] dark:placeholder:text-slate-500 dark:focus:border-[#F59E0B]"
            />
          </label>

          <select
            value={country}
            onChange={(e) => {
              setCountry(e.target.value);
              setShown(PAGE_SIZE);
            }}
            aria-label={data.filters.countryAria}
            className={`${inputClass} md:col-span-3`}
          >
            <option value="">{data.filters.allCountriesLabel}</option>
            {data.filters.countries.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>

          <select
            value={city}
            onChange={(e) => {
              setCity(e.target.value);
              setShown(PAGE_SIZE);
            }}
            aria-label={data.filters.cityAria}
            className={`${inputClass} md:col-span-2`}
          >
            <option value="">{data.filters.allCitiesLabel}</option>
            {availableCities.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setShown(PAGE_SIZE);
            }}
            aria-label={data.filters.sortAria}
            className={`${inputClass} md:col-span-2`}
          >
            {data.filters.sortOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        {/* Type Pills + Attribute Toggles */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 dark:border-[#1E293B]">
          <div className="inline-flex rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-1 dark:border-[#1E293B] dark:bg-[#0B1120]">
            {data.filters.typeOptions.map((opt) => {
              const active = type === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    setType(opt.value);
                    setShown(PAGE_SIZE);
                  }}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                    active
                      ? "bg-[#16325C] text-white shadow-xs dark:bg-[#F59E0B] dark:text-[#0F172A]"
                      : "text-[#64748B] hover:text-[#16325C] dark:text-slate-400 dark:hover:text-white"
                  )}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="hidden h-5 w-px bg-[#E2E8F0] dark:bg-[#1E293B] sm:block" />

          <div className="flex flex-wrap items-center gap-2">
            <SlidersHorizontal className="hidden h-4 w-4 text-slate-400 sm:block" />
            {data.filters.toggles.map((tg) => {
              const active = Boolean(toggles[tg.key]);
              return (
                <button
                  key={tg.key}
                  type="button"
                  onClick={() => toggleKey(tg.key)}
                  className={cn(
                    "rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                    active
                      ? "border-[#F59E0B] bg-amber-50 text-[#16325C] dark:bg-amber-950/50 dark:text-amber-300"
                      : "border-[#E2E8F0] bg-white text-[#334155] hover:border-slate-300 dark:border-[#1E293B] dark:bg-[#0B1120] dark:text-slate-300"
                  )}
                >
                  {tg.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Budget Filter Pills (published fees only; hidden if no fees are published) */}
        {budgetOptions.length > 1 && (
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 dark:border-[#1E293B]">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#64748B] dark:text-slate-400">
            <Wallet className="h-3.5 w-3.5 text-[#F59E0B]" />
            {ux.budgetLabel}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {budgetOptions.map((opt) => {
              const active = budget === opt.value;
              return (
                <button
                  key={opt.value || "__all"}
                  type="button"
                  onClick={() => {
                    setBudget(opt.value);
                    setShown(PAGE_SIZE);
                  }}
                  className={cn(
                    "rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                    active
                      ? "border-emerald-500 bg-emerald-50 text-emerald-800 dark:border-emerald-500/70 dark:bg-emerald-950/60 dark:text-emerald-300"
                      : "border-[#E2E8F0] bg-white text-[#334155] hover:border-slate-300 dark:border-[#1E293B] dark:bg-[#0B1120] dark:text-slate-300"
                  )}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
        )}
        {budget && (
          <p className="mt-2 text-xs text-[#64748B] dark:text-slate-400">{ux.budgetHint}</p>
        )}
      </div>

      {/* Results Count + Reset */}
      <div className="mt-6 mb-5 flex items-center justify-between gap-4">
        <p className="text-sm font-bold text-[#16325C] dark:text-[#F8FAFC]">
          {formatCountUnit(lang, filtered.length, data.filters.unitLabel)}
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B45309] hover:text-[#1E40AF] dark:text-[#F59E0B] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{data.filters.resetLabel}</span>
          </button>
        )}
      </div>

      {/* Results Grid */}
      {visibleItems.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((u) => (
              <UniversityCard
                key={u.slug}
                uni={u}
                lang={lang}
                moreLabel={data.filters.moreLabel}
                tuitionPill={tuitionBySlug[u.slug]?.raw || null}
                compareState={{
                  selected: compareSlugs.includes(u.slug),
                  disabled: compareSlugs.length >= 3,
                  addLabel: ux.compareAdd,
                  addedLabel: ux.compareAdded,
                  onToggle: toggleCompare,
                }}
              />
            ))}
          </div>

          {filtered.length > shown && (
            <div className="mt-10 text-center">
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => setShown((s) => s + PAGE_SIZE)}
              >
                {data.filters.loadMoreLabel}
              </Button>
            </div>
          )}
        </>
      ) : (
        <div className="rounded-2xl border border-[#E2E8F0] bg-white px-6 py-14 text-center dark:border-[#1E293B] dark:bg-[#111C33]">
          <p className="text-base font-semibold text-[#64748B] dark:text-slate-300">
            {data.filters.emptyText}
          </p>
          <Button
            type="button"
            variant="amber"
            size="sm"
            onClick={resetAll}
            className="mt-4"
          >
            {data.filters.resetLabel}
          </Button>
        </div>
      )}

      {/* Smart Compare Tray — Positioned cleanly ABOVE mobile floating buttons */}
      {compareSlugs.length > 0 && (
        <div className="fixed inset-x-3 bottom-16 z-30 mx-auto max-w-2xl sm:inset-x-auto sm:start-6 sm:bottom-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#16325C]/20 bg-white/95 px-4 py-3 shadow-xl backdrop-blur-md dark:border-[#F59E0B]/40 dark:bg-[#111C33]/95">
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#16325C] dark:text-[#F8FAFC]">
                <Scale className="h-4 w-4 text-[#F59E0B]" />
                {ux.compareTrayTitle} ({compareSlugs.length}/3)
              </span>
              <div className="flex flex-wrap gap-1.5">
                {compareSlugs.map((slug) => (
                  <span
                    key={slug}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#EFF6FF] px-2 py-1 text-[11px] font-semibold text-[#16325C] dark:bg-[#0B1120] dark:text-[#CBD5E1]"
                  >
                    <span className="max-w-[110px] truncate">
                      {nameBySlug.get(slug) || slug}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleCompare(slug)}
                      aria-label="Remove"
                      className="text-slate-400 hover:text-rose-500 cursor-pointer"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCompareSlugs([])}
                className="text-xs font-semibold text-[#64748B] hover:text-[#16325C] dark:text-slate-400 dark:hover:text-white cursor-pointer"
              >
                {ux.compareClear}
              </button>
              <Link
                href={`${buildLangPath(lang, "/compare/")}?u=${encodeURIComponent(
                  compareSlugs.join(",")
                )}`}
                className={cn(buttonVariants({ variant: "amber", size: "sm" }))}
              >
                {ux.compareNow}
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
