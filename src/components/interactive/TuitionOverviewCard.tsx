"use client";

import { Badge } from "@/components/ui/badge";
import { CurrencyPill, useSelectedCurrency } from "./CurrencyPill";
import { ShareParentsButton } from "./ShareParentsButton";
import { LangCode } from "@/lib/i18n";
import { convertUsdAmount, getUxStrings } from "@/lib/ux-strings";
import { cn } from "@/lib/utils";

interface TuitionOverviewCardProps {
  lang: LangCode;
  uniName: string;
  locationText: string;
  isPublic: boolean;
  publishedUsd: number | null;
  publishedRaw: string | null;
  pagePath: string;
}

export function TuitionOverviewCard({
  lang,
  uniName,
  locationText,
  publishedUsd,
  publishedRaw,
  pagePath,
}: TuitionOverviewCardProps) {
  const ux = getUxStrings(lang);
  const [currency, setCurrency] = useSelectedCurrency();

  // Tier position is derived ONLY from a real published fee (never inferred from university type)
  const activeTier =
    publishedUsd === null ? -1 : publishedUsd < 2500 ? 0 : publishedUsd <= 5000 ? 1 : 2;

  const tiers = [ux.tuitionTierLow, ux.tuitionTierMid, ux.tuitionTierHigh];
  const convertedDisplay =
    publishedUsd !== null ? convertUsdAmount(publishedUsd, currency) : null;

  const shareSummary =
    convertedDisplay !== null
      ? `${ux.tuitionTierTitle}: ${convertedDisplay} (${publishedRaw || `$${publishedUsd}`})`
      : `${ux.tuitionTierTitle}: ${ux.tuitionTierOnRequest}`;

  return (
    <div
      id="section-fees"
      className="mb-8 scroll-mt-36 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 dark:border-[#1E293B] dark:bg-[#0B1120]/70 sm:p-6"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="text-xs font-bold uppercase tracking-wide text-[#64748B] dark:text-slate-400">
            {ux.tuitionTierTitle}
          </span>
          {convertedDisplay ? (
            <div className="mt-1.5 flex flex-wrap items-baseline gap-2.5">
              <span className="text-2xl font-black text-[#16325C] dark:text-[#F59E0B] sm:text-3xl">
                {convertedDisplay}
              </span>
              {currency !== "USD" && publishedRaw && (
                <Badge variant="default">{publishedRaw}</Badge>
              )}
            </div>
          ) : (
            <p className="mt-1 text-sm font-semibold text-[#16325C] dark:text-[#F8FAFC]">
              {ux.tuitionTierOnRequest}
            </p>
          )}
          {publishedUsd !== null && (
            <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
              {ux.tuitionTierPublished}
            </p>
          )}
        </div>

        {publishedUsd !== null && (
          <CurrencyPill
            currency={currency}
            onChange={setCurrency}
            label={ux.currencyLabel}
            className="sm:items-end"
          />
        )}
      </div>

      {publishedUsd !== null && currency !== "USD" && (
        <p className="mt-2 text-xs text-[#64748B] dark:text-slate-400">
          {ux.currencyApprox}
        </p>
      )}

      {/* Visual Fee-Range Tier Bar */}
      {publishedUsd !== null && (
      <div className="mt-5 grid grid-cols-3 gap-2">
        {tiers.map((tierLabel, idx) => {
          const active = idx === activeTier;
          return (
            <div key={idx} className="space-y-1.5">
              <div
                className={cn(
                  "h-2 rounded-full transition-colors",
                  active
                    ? idx === 0
                      ? "bg-emerald-500"
                      : idx === 1
                      ? "bg-[#F59E0B]"
                      : "bg-[#16325C] dark:bg-[#F59E0B]"
                    : "bg-[#E2E8F0] dark:bg-[#1E293B]"
                )}
              />
              <span
                className={cn(
                  "block text-[11px] leading-tight",
                  active
                    ? "font-bold text-[#16325C] dark:text-[#F8FAFC]"
                    : "text-[#64748B] dark:text-slate-500"
                )}
              >
                {tierLabel}
              </span>
            </div>
          );
        })}
      </div>
      )}

      {/* Share with Parents */}
      <ShareParentsButton
        lang={lang}
        title={uniName}
        city={locationText}
        tuitionSummary={shareSummary}
        path={pagePath}
        compact
        className="mt-5 bg-white dark:bg-[#111C33]"
      />
    </div>
  );
}
