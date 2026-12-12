"use client";

import { Check, MessageCircle, Sparkles, X } from "lucide-react";
import { CurrencyPill, useSelectedCurrency } from "@/components/interactive/CurrencyPill";
import { ShareParentsButton } from "@/components/interactive/ShareParentsButton";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { buildLangPath, LangCode } from "@/lib/i18n";
import type { PackagesData } from "@/lib/types";
import { convertUsdAmount, getUxStrings, parseUsdFromString } from "@/lib/ux-strings";
import { cn } from "@/lib/utils";

interface PackagesGridProps {
  data: PackagesData;
  lang: LangCode;
}

export function PackagesGrid({ data, lang }: PackagesGridProps) {
  const ux = getUxStrings(lang);
  const [currency, setCurrency] = useSelectedCurrency();

  const packageSummaryLine = data.items
    .map((p) => {
      const usd = parseUsdFromString(p.price);
      return `${p.name}: ${usd ? convertUsdAmount(usd, currency) : p.price}`;
    })
    .join(" · ");

  return (
    <section
      id="packages"
      className="border-y border-[#E2E8F0] bg-white py-16 dark:border-[#1E293B] dark:bg-[#0F172A]/60 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          {data.eyebrow && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/80 bg-amber-50 px-3.5 py-1 text-xs font-bold text-[#16325C] dark:border-amber-800/60 dark:bg-amber-950/50 dark:text-amber-300">
              <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" />
              {data.eyebrow}
            </span>
          )}
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#16325C] dark:text-[#F8FAFC] sm:text-4xl">
            {data.title}
          </h2>
          {data.subtitle && (
            <p className="mt-3 text-base leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
              {data.subtitle}
            </p>
          )}

          {/* Instant Currency Converter Pill */}
          <CurrencyPill
            currency={currency}
            onChange={setCurrency}
            label={ux.currencyLabel}
            approxNote={ux.currencyApprox}
            className="mt-6 items-center"
          />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {data.items.map((pkg, idx) => {
            const curUsd = parseUsdFromString(pkg.price);
            const oldUsd = parseUsdFromString(pkg.oldPrice);
            const displayPrice =
              curUsd !== null ? convertUsdAmount(curUsd, currency) : pkg.price;
            const displayOldPrice =
              oldUsd !== null ? convertUsdAmount(oldUsd, currency) : pkg.oldPrice;
            const savingsPct =
              curUsd !== null && oldUsd !== null && oldUsd > curUsd
                ? Math.round(((oldUsd - curUsd) / oldUsd) * 100)
                : null;

            return (
              <div
                key={idx}
                className={cn(
                  "relative flex flex-col rounded-2xl border bg-white p-6 transition-all duration-200 hover:-translate-y-1 dark:bg-[#111C33]",
                  pkg.featured
                    ? "border-2 border-[#F59E0B] shadow-[0_8px_24px_-8px_rgba(22,50,92,0.14)] ring-4 ring-amber-400/15 dark:shadow-none"
                    : "border-[#E2E8F0] shadow-[0_8px_24px_-8px_rgba(22,50,92,0.06)] dark:border-[#1E293B] dark:shadow-none"
                )}
              >
                {pkg.badge && (
                  <span className="absolute -top-3 start-5 rounded-full bg-[#F59E0B] px-3.5 py-1 text-xs font-bold text-[#0F172A] shadow-sm">
                    {pkg.badge}
                  </span>
                )}

                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-xl font-extrabold text-[#16325C] dark:text-[#F8FAFC]">
                      {pkg.name}
                    </h3>
                    {savingsPct !== null && (
                      <Badge variant="savings" className="shrink-0">
                        {ux.savePct(savingsPct)}
                      </Badge>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
                    {pkg.tagline}
                  </p>
                  <div className="mt-4 flex flex-wrap items-baseline gap-2.5 border-b border-slate-100 pb-4 dark:border-[#1E293B]">
                    <span
                      className={cn(
                        "text-3xl font-black tracking-tight",
                        pkg.featured
                          ? "text-[#B45309] dark:text-[#F59E0B]"
                          : "text-[#16325C] dark:text-[#F8FAFC]"
                      )}
                    >
                      {displayPrice}
                    </span>
                    {displayOldPrice && (
                      <del className="text-base font-medium text-slate-400 dark:text-slate-500">
                        {displayOldPrice}
                      </del>
                    )}
                  </div>
                </div>

                <ul className="mt-5 flex-1 space-y-2.5">
                  {pkg.features.map((feat, fi) => (
                    <li
                      key={fi}
                      className={cn(
                        "flex items-start gap-2.5 text-sm leading-snug",
                        feat.included
                          ? "text-[#334155] dark:text-[#CBD5E1]"
                          : "text-slate-400 opacity-60 dark:text-slate-500"
                      )}
                    >
                      {feat.included ? (
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                      ) : (
                        <X className="mt-0.5 h-4 w-4 shrink-0 text-slate-300 dark:text-slate-600" />
                      )}
                      <span dangerouslySetInnerHTML={{ __html: feat.textHtml }} />
                    </li>
                  ))}
                </ul>

                <a
                  href={pkg.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({
                      variant: pkg.featured ? "amber" : "outline",
                      size: "md",
                    }),
                    "mt-6 w-full"
                  )}
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{pkg.ctaLabel}</span>
                </a>
              </div>
            );
          })}
        </div>

        {/* Terms + Share Packages with Parents */}
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 items-center gap-4 lg:grid-cols-12">
          {data.terms.length > 0 && (
            <div className="space-y-2 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 text-sm leading-relaxed text-[#64748B] dark:border-[#1E293B] dark:bg-[#111C33] dark:text-[#CBD5E1] lg:col-span-7">
              {data.terms.map((t, i) => (
                <p key={i} dangerouslySetInnerHTML={{ __html: t }} />
              ))}
            </div>
          )}
          <ShareParentsButton
            lang={lang}
            title={data.title}
            tuitionSummary={packageSummaryLine}
            path={buildLangPath(lang, "/services/#packages")}
            className="lg:col-span-5"
          />
        </div>
      </div>
    </section>
  );
}
