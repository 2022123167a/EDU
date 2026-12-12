"use client";

import { useEffect, useState } from "react";
import { Coins } from "lucide-react";
import { CURRENCIES, CurrencyCode } from "@/lib/ux-strings";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "edugate_currency_v1";
const EVENT_NAME = "edugate-currency-change";

export function useSelectedCurrency(): [CurrencyCode, (c: CurrencyCode) => void] {
  const [currency, setCurrencyState] = useState<CurrencyCode>("USD");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as CurrencyCode | null;
      if (saved && CURRENCIES.some((c) => c.code === saved)) {
        setCurrencyState(saved);
      }
    } catch {
      // ignore
    }

    const onSync = (e: Event) => {
      const next = (e as CustomEvent<CurrencyCode>).detail;
      if (next && CURRENCIES.some((c) => c.code === next)) {
        setCurrencyState(next);
      }
    };
    window.addEventListener(EVENT_NAME, onSync);
    return () => window.removeEventListener(EVENT_NAME, onSync);
  }, []);

  const setCurrency = (next: CurrencyCode) => {
    setCurrencyState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: next }));
  };

  return [currency, setCurrency];
}

interface CurrencyPillProps {
  currency: CurrencyCode;
  onChange: (c: CurrencyCode) => void;
  label: string;
  approxNote?: string;
  className?: string;
}

export function CurrencyPill({
  currency,
  onChange,
  label,
  approxNote,
  className,
}: CurrencyPillProps) {
  return (
    <div className={cn("flex flex-col items-start gap-2 sm:items-center", className)}>
      <div className="inline-flex flex-wrap items-center gap-2 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-1.5 dark:border-[#1E293B] dark:bg-[#0B1120]">
        <span className="inline-flex items-center gap-1.5 px-2.5 text-xs font-bold text-[#64748B] dark:text-slate-400">
          <Coins className="h-3.5 w-3.5 text-[#F59E0B]" />
          {label}
        </span>
        <div className="flex items-center gap-1">
          {CURRENCIES.map((c) => {
            const active = currency === c.code;
            return (
              <button
                key={c.code}
                type="button"
                onClick={() => onChange(c.code)}
                className={cn(
                  "rounded-xl px-3 py-1.5 text-xs font-bold transition-all cursor-pointer",
                  active
                    ? "bg-[#16325C] text-white shadow-xs dark:bg-[#F59E0B] dark:text-[#0F172A]"
                    : "text-[#334155] hover:bg-white hover:text-[#16325C] dark:text-slate-300 dark:hover:bg-[#111C33] dark:hover:text-white"
                )}
              >
                {c.code}
              </button>
            );
          })}
        </div>
      </div>
      {approxNote && currency !== "USD" && (
        <p className="text-xs text-[#64748B] dark:text-slate-400">{approxNote}</p>
      )}
    </div>
  );
}
