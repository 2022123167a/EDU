"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MapPin, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buildLangPath, LangCode } from "@/lib/i18n";
import { normalizeSearchText } from "@/lib/utils";

export interface HeroSearchUniItem {
  slug: string;
  name: string;
  searchName: string;
  countryKey: string;
  locationText: string;
}

interface HeroSearchBarProps {
  lang: LangCode;
  placeholder: string;
  allCountriesLabel: string;
  countryAria: string;
  countries: { value: string; label: string }[];
  buttonLabel: string;
  universities: HeroSearchUniItem[];
}

export function HeroSearchBar({
  lang,
  placeholder,
  allCountriesLabel,
  countryAria,
  countries,
  buttonLabel,
  universities,
}: HeroSearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("");
  const [focused, setFocused] = useState(false);

  const suggestions = useMemo(() => {
    const nq = normalizeSearchText(query);
    if (!nq || nq.length < 2) return [];
    return universities
      .filter((u) => {
        if (country && u.countryKey !== country) return false;
        const hay = normalizeSearchText(`${u.name} ${u.searchName} ${u.locationText}`);
        return hay.includes(nq);
      })
      .slice(0, 6);
  }, [query, country, universities]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (country) params.set("country", country);
    const qs = params.toString();
    const base = buildLangPath(lang, "/universities/");
    router.push(qs ? `${base}?${qs}` : base);
  };

  return (
    <div className="relative w-full max-w-2xl">
      <form
        onSubmit={handleSubmit}
        role="search"
        className="flex flex-col gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-2 shadow-[0_8px_24px_-8px_rgba(22,50,92,0.1)] dark:border-[#1E293B] dark:bg-[#111C33] dark:shadow-none sm:flex-row sm:items-center sm:p-2"
      >
        <label className="flex flex-1 items-center gap-2.5 px-3 py-1.5 min-w-0">
          <Search className="h-5 w-5 shrink-0 text-slate-400" />
          <input
            type="search"
            name="q"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 180)}
            placeholder={placeholder}
            autoComplete="off"
            className="w-full min-w-0 bg-transparent text-sm font-medium text-[#334155] placeholder:text-slate-400 focus:outline-none dark:text-[#F8FAFC] dark:placeholder:text-slate-500 sm:text-[15px]"
          />
        </label>

        <div className="h-px w-full bg-[#E2E8F0] dark:bg-[#1E293B] sm:h-7 sm:w-px" />

        <select
          name="country"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          aria-label={countryAria}
          className="h-10 rounded-xl bg-transparent px-3 text-sm font-semibold text-[#16325C] focus:outline-none dark:bg-[#111C33] dark:text-[#F8FAFC] sm:max-w-[165px] cursor-pointer"
        >
          <option value="">{allCountriesLabel}</option>
          {countries.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>

        <Button type="submit" variant="amber" size="md" className="w-full sm:w-auto sm:px-6">
          {buttonLabel}
        </Button>
      </form>

      {focused && suggestions.length > 0 && (
        <div className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xl dark:border-[#1E293B] dark:bg-[#111C33]">
          <ul className="divide-y divide-slate-100 dark:divide-[#1E293B]">
            {suggestions.map((u) => (
              <li key={u.slug}>
                <Link
                  href={buildLangPath(lang, `/universities/${u.slug}/`)}
                  className="flex items-center justify-between gap-3 px-4 py-3 text-sm transition-colors hover:bg-[#F8FAFC] dark:hover:bg-[#0B1120]"
                >
                  <span className="font-semibold text-[#16325C] dark:text-[#F8FAFC]">
                    {u.name}
                  </span>
                  <span className="flex shrink-0 items-center gap-1 text-xs text-[#64748B] dark:text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-slate-400" />
                    {u.locationText}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
