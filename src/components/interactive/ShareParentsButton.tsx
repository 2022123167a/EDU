"use client";

import { useState } from "react";
import { Check, Copy, Share2, Users } from "lucide-react";
import { getUxStrings } from "@/lib/ux-strings";
import { LangCode } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface ShareParentsButtonProps {
  lang: LangCode;
  title: string;
  city?: string;
  tuitionSummary?: string;
  path: string;
  compact?: boolean;
  className?: string;
}

export function ShareParentsButton({
  lang,
  title,
  city,
  tuitionSummary,
  path,
  compact = false,
  className,
}: ShareParentsButtonProps) {
  const ux = getUxStrings(lang);
  const [copied, setCopied] = useState(false);

  const buildMessage = () => {
    const origin =
      typeof window !== "undefined" ? window.location.origin : "https://edugatestudy.com";
    const fullUrl = `${origin}${path}`;
    const lines = [title];
    if (city) lines.push(city);
    if (tuitionSummary) lines.push(tuitionSummary);
    lines.push(fullUrl);
    return lines.join("\n");
  };

  const handleWhatsAppShare = () => {
    const msg = buildMessage();
    window.open(
      `https://wa.me/?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleCopy = async () => {
    const msg = buildMessage();
    try {
      await navigator.clipboard.writeText(msg);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = msg;
      ta.style.cssText = "position:fixed;top:0;left:0;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div
      className={cn(
        "rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#1E293B] dark:bg-[#0B1120]/70",
        compact && "p-3",
        className
      )}
    >
      <div className="flex items-center gap-2 text-xs font-bold text-[#16325C] dark:text-[#F8FAFC]">
        <Users className="h-4 w-4 text-[#F59E0B]" />
        <span>{ux.shareParents}</span>
      </div>
      <div className="mt-2.5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={handleWhatsAppShare}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[#15803D] cursor-pointer"
        >
          <Share2 className="h-3.5 w-3.5 shrink-0" />
          <span>{ux.shareParentsWa}</span>
        </button>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-semibold text-[#16325C] transition-colors hover:border-[#1E40AF]/40 hover:bg-slate-50 dark:border-[#1E293B] dark:bg-[#111C33] dark:text-[#CBD5E1] dark:hover:border-[#F59E0B]/50 cursor-pointer"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
          <span>{copied ? ux.copied : ux.copyLink}</span>
        </button>
      </div>
    </div>
  );
}
