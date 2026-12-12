"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, Check, ClipboardList, MessageCircle, X } from "lucide-react";
import { RecentlyViewedStrip } from "@/components/interactive/RecentlyViewed";
import { buttonVariants } from "@/components/ui/button";
import { getUxStrings } from "@/lib/ux-strings";
import { cn } from "@/lib/utils";
import type { HomeData, SiteData } from "@/lib/types";

interface FloatingActionsProps {
  site: SiteData;
  progressCard: HomeData["hero"]["progressCard"];
}

export function FloatingActions({ site, progressCard }: FloatingActionsProps) {
  const ux = getUxStrings(site.lang);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 450);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Mobile-only slide-up Application File drawer (includes Recently Viewed) */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#0B1120]/50 backdrop-blur-xs sm:hidden"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="max-h-[85vh] w-full max-w-md overflow-y-auto rounded-t-3xl border-t border-[#E2E8F0] bg-white p-6 shadow-2xl dark:border-[#1E293B] dark:bg-[#111C33]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20" />
                <div>
                  <p className="text-base font-extrabold text-[#16325C] dark:text-[#F8FAFC]">
                    {progressCard.title}
                  </p>
                  <p className="text-xs text-[#64748B] dark:text-slate-400">
                    {progressCard.subtitle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close"
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F8FAFC] text-[#64748B] hover:text-[#16325C] dark:bg-[#0B1120] dark:text-slate-400 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ul className="space-y-3">
              {progressCard.steps.map((step, idx) => (
                <li
                  key={idx}
                  className={cn(
                    "flex items-center gap-3 text-sm",
                    step.status === "done"
                      ? "font-medium text-[#16325C] dark:text-[#F8FAFC]"
                      : step.status === "now"
                      ? "font-bold text-[#16325C] dark:text-[#F8FAFC]"
                      : "text-[#64748B] dark:text-slate-400"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs",
                      step.status === "done"
                        ? "bg-[#16325C] text-white dark:bg-[#F59E0B] dark:text-[#0F172A]"
                        : step.status === "now"
                        ? "border-2 border-[#F59E0B] bg-amber-50 text-[#B45309] dark:text-[#F59E0B] dark:bg-amber-950/50"
                        : "border border-dashed border-[#E2E8F0] text-[#64748B] dark:border-[#1E293B]"
                    )}
                  >
                    {step.status === "done" ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : step.status === "now" ? (
                      <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
                    ) : (
                      idx + 1
                    )}
                  </span>
                  <span>{step.text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#F8FAFC] dark:bg-[#0B1120]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#F59E0B] to-amber-300"
                style={{
                  width: `${Math.round(
                    ((progressCard.steps.filter((s) => s.status === "done").length +
                      (progressCard.steps.some((s) => s.status === "now") ? 0.5 : 0)) /
                      Math.max(progressCard.steps.length, 1)) *
                      100
                  )}%`,
                }}
              />
            </div>

            <div className="mt-5">
              <Link
                href={site.headerCta.href}
                onClick={() => setDrawerOpen(false)}
                className={cn(buttonVariants({ variant: "amber", size: "sm" }), "w-full")}
              >
                {site.headerCta.label}
              </Link>
            </div>

            {/* Recently Viewed Universities inside the drawer */}
            <RecentlyViewedStrip
              lang={site.lang}
              variant="drawer"
              onNavigate={() => setDrawerOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Subtle Back-to-Top button — sits cleanly above floating pills with zero collision */}
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label={ux.backToTop}
          title={ux.backToTop}
          className="fixed bottom-[72px] end-3.5 z-30 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white/90 text-[#16325C] shadow-md backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#F59E0B] dark:border-[#1E293B] dark:bg-[#111C33]/90 dark:text-[#F8FAFC] sm:bottom-20 sm:end-6 cursor-pointer"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      {/* Compact mobile floating pills (< 640px): clean bottom-4 clearance, zero text clipping */}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 px-3.5 sm:hidden">
        <div className="mx-auto flex max-w-md items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="pointer-events-auto inline-flex max-w-[47%] items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white/92 px-3.5 py-2 text-xs font-bold leading-none text-[#16325C] shadow-md backdrop-blur-md transition-transform active:scale-95 dark:border-[#1E293B] dark:bg-[#111C33]/92 dark:text-[#F8FAFC] cursor-pointer"
          >
            <ClipboardList className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" />
            <span className="truncate py-0.5">{progressCard.title}</span>
          </button>

          <a
            href={site.whatsappFloat.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="pointer-events-auto inline-flex max-w-[47%] items-center gap-1.5 rounded-full bg-[#16A34A]/95 px-3.5 py-2 text-xs font-bold leading-none text-white shadow-md backdrop-blur-md transition-transform active:scale-95"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate py-0.5">{site.whatsappFloat.label}</span>
          </a>
        </div>
      </div>

      {/* Desktop & tablet floating WhatsApp pill (>= 640px) */}
      <a
        href={site.whatsappFloat.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-6 end-6 z-40 hidden items-center gap-2 rounded-full bg-[#16A34A] px-4 py-2.5 text-sm font-bold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#15803D] hover:shadow-xl sm:inline-flex"
      >
        <MessageCircle className="h-4 w-4" />
        <span>{site.whatsappFloat.label}</span>
      </a>
    </>
  );
}
