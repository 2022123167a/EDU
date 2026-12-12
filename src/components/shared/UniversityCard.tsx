import Link from "next/link";
import { ArrowLeft, ArrowRight, Award, Check, MapPin, Scale } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buildLangPath, isRtlLang, LangCode } from "@/lib/i18n";
import type { UniversityCardItem } from "@/lib/types";
import { cn } from "@/lib/utils";

interface UniversityCardProps {
  uni: UniversityCardItem;
  lang: LangCode;
  moreLabel: string;
  tuitionPill?: string | null;
  compareState?: {
    selected: boolean;
    disabled: boolean;
    addLabel: string;
    addedLabel: string;
    onToggle: (slug: string) => void;
  };
}

export function UniversityCard({
  uni,
  lang,
  moreLabel,
  tuitionPill,
  compareState,
}: UniversityCardProps) {
  const rtl = isRtlLang(lang);
  const Arrow = rtl ? ArrowLeft : ArrowRight;
  const href = buildLangPath(lang, `/universities/${uni.slug}/`);

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_8px_24px_-8px_rgba(22,50,92,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_12px_28px_-10px_rgba(22,50,92,0.12)] dark:border-[#1E293B] dark:bg-[#111C33] dark:shadow-none dark:hover:border-[#F59E0B]/50">
      <Link href={href} className="flex flex-1 flex-col">
        {uni.photoJpg ? (
          <div className="relative h-40 w-full overflow-hidden bg-slate-100 dark:bg-[#0B1120]">
            <picture>
              {uni.photoWebp && <source type="image/webp" srcSet={uni.photoWebp} />}
              <img
                src={uni.photoJpg}
                alt={uni.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </picture>
            <div className="absolute top-3 start-3 flex flex-wrap gap-1.5">
              <Badge
                variant={uni.isPublic ? "public" : "private"}
                className="shadow-xs backdrop-blur-sm"
              >
                {uni.typeBadge}
              </Badge>
              {uni.en && (
                <Badge variant="langEn" className="shadow-xs backdrop-blur-sm">
                  EN
                </Badge>
              )}
            </div>
            {uni.qsChip && (
              <div className="absolute top-3 end-3">
                <Badge variant="qs" className="shadow-xs">
                  <Award className="h-3 w-3" />
                  {uni.qsChip}
                </Badge>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-start justify-between gap-3 px-5 pt-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#16325C] to-[#1E40AF] text-sm font-extrabold tracking-wide text-[#F59E0B] shadow-xs">
              {uni.monoText || uni.name.slice(0, 2)}
            </div>
            <div className="flex flex-wrap items-center justify-end gap-1.5">
              <Badge variant={uni.isPublic ? "public" : "private"}>{uni.typeBadge}</Badge>
              {uni.en && <Badge variant="langEn">EN</Badge>}
              {uni.qsChip && (
                <Badge variant="qs">
                  <Award className="h-3 w-3" />
                  {uni.qsChip}
                </Badge>
              )}
            </div>
          </div>
        )}

        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-lg font-bold leading-snug text-[#16325C] transition-colors group-hover:text-[#1E40AF] dark:text-[#F8FAFC] dark:group-hover:text-[#F59E0B]">
            {uni.name}
          </h3>
          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[#64748B] dark:text-slate-400">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <span>{uni.locationText}</span>
          </p>

          {tuitionPill && (
            <div className="mt-2.5">
              <Badge variant="savings">{tuitionPill}</Badge>
            </div>
          )}

          {uni.chips.length > 0 && (
            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {uni.chips.slice(0, 3).map((ch, idx) => (
                <span
                  key={idx}
                  className="rounded-lg bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#334155] border border-[#E2E8F0]/70 dark:border-[#1E293B] dark:bg-[#0B1120] dark:text-[#CBD5E1]"
                >
                  {ch}
                </span>
              ))}
            </div>
          )}

          <div className="mt-auto flex items-center justify-between gap-2 pt-4">
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16325C] transition-colors group-hover:text-[#1E40AF] dark:text-[#F8FAFC] dark:group-hover:text-[#F59E0B]">
              <span>{moreLabel}</span>
              <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
            </span>
          </div>
        </div>
      </Link>

      {compareState && (
        <div className="border-t border-slate-100 px-5 py-2.5 dark:border-[#1E293B]">
          <button
            type="button"
            disabled={compareState.disabled && !compareState.selected}
            onClick={() => compareState.onToggle(uni.slug)}
            className={cn(
              "inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed",
              compareState.selected
                ? "bg-[#EFF6FF] text-[#16325C] border border-blue-200 dark:bg-[#F59E0B]/15 dark:text-[#F59E0B] dark:border-[#F59E0B]/40"
                : "text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#16325C] dark:text-slate-400 dark:hover:bg-[#0B1120] dark:hover:text-white"
            )}
          >
            {compareState.selected ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <Scale className="h-3.5 w-3.5" />
            )}
            <span>
              {compareState.selected ? compareState.addedLabel : compareState.addLabel}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
