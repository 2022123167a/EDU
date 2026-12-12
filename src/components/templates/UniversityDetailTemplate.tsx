import Link from "next/link";
import { ArrowLeft, ArrowRight, MapPin, MessageCircle } from "lucide-react";
import { RecentlyViewedTracker } from "@/components/interactive/RecentlyViewed";
import { JumpItem, StickyJumpBar } from "@/components/interactive/StickyJumpBar";
import { TuitionOverviewCard } from "@/components/interactive/TuitionOverviewCard";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { RichSections } from "@/components/shared/RichSections";
import { UniversityCard } from "@/components/shared/UniversityCard";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { buttonVariants } from "@/components/ui/button";
import {
  getCompareData,
  getUniversitiesIndex,
  getUniversityCardMap,
  getUniversityDetail,
} from "@/lib/data";
import { buildLangPath, isRtlLang, LangCode } from "@/lib/i18n";
import { getUxStrings, parseUsdFromString } from "@/lib/ux-strings";
import { cn } from "@/lib/utils";

interface UniversityDetailTemplateProps {
  lang: LangCode;
  slug: string;
}

export function UniversityDetailTemplate({ lang, slug }: UniversityDetailTemplateProps) {
  const detail = getUniversityDetail(lang, slug);
  if (!detail) return null;

  const ux = getUxStrings(lang);
  const unisIndex = getUniversitiesIndex(lang);
  const uniMap = getUniversityCardMap(lang);
  const cmpRow = getCompareData(lang).universities.find((u) => u.s === slug);
  const rtl = isRtlLang(lang);
  const Arrow = rtl ? ArrowLeft : ArrowRight;
  const pagePath = buildLangPath(lang, `/universities/${slug}/`);

  const relatedUnis = detail.related.slugs
    .map((s) => uniMap.get(s))
    .filter((u): u is NonNullable<typeof u> => Boolean(u));

  // Extract published USD tuition if present in sidebar facts
  const feeFact = detail.sidebar.facts.find((f) => parseUsdFromString(f.value) !== null);
  const publishedUsd = feeFact ? parseUsdFromString(feeFact.value) : null;
  const publishedRaw = feeFact ? feeFact.value : null;

  // Map sections cleanly to anchor IDs for the Sticky Jump-Bar
  const sectionIds: (string | undefined)[] = detail.articleSections.map((sec, idx) => {
    if (idx === 0) return "section-overview";
    if (sec.blocks.some((b) => b.type === "qa")) return "section-faq";
    if (sec.blocks.some((b) => b.type === "ol")) return "section-admission";
    if (idx === 1) return "section-majors";
    return `section-${idx}`;
  });

  const jumpItems: JumpItem[] = [];
  if (detail.photo) {
    jumpItems.push({ id: "section-gallery", label: ux.jumpGallery });
  }
  jumpItems.push({ id: "section-overview", label: ux.jumpOverview });
  jumpItems.push({ id: "section-fees", label: ux.jumpMajorsFees });
  if (sectionIds.includes("section-admission")) {
    jumpItems.push({ id: "section-admission", label: ux.jumpAdmission });
  }
  if (sectionIds.includes("section-faq")) {
    jumpItems.push({ id: "section-faq", label: ux.jumpFaq });
  }

  return (
    <div>
      {/* Record visit in Recently Viewed (localStorage) */}
      <RecentlyViewedTracker
        entry={{
          slug,
          name: detail.name,
          locationText: detail.locationText,
          typeBadge: detail.typeBadge,
          lang,
        }}
      />

      {/* Calm Hero Header */}
      <section className="border-b border-[#E2E8F0] bg-white dark:border-[#1E293B] dark:bg-[#0F172A]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <Breadcrumbs crumbs={detail.crumbs} isRtl={rtl} />

          {detail.photo && (
            <figure
              id="section-gallery"
              className="relative mb-7 scroll-mt-36 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-slate-100 dark:border-[#1E293B] dark:bg-[#0B1120]"
            >
              <picture>
                {detail.photo.webp && (
                  <source type="image/webp" srcSet={detail.photo.webp} />
                )}
                <img
                  src={detail.photo.jpg}
                  alt={detail.photo.alt || detail.name}
                  className="h-56 w-full object-cover sm:h-80"
                />
              </picture>
              {detail.photo.captionHtml && (
                <figcaption
                  className="bg-slate-900/75 px-4 py-2 text-xs text-slate-200 [&_a]:text-amber-300 [&_a]:underline"
                  dangerouslySetInnerHTML={{ __html: detail.photo.captionHtml }}
                />
              )}
            </figure>
          )}

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            {!detail.photo && detail.monoText && (
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#16325C] to-[#1E40AF] text-2xl font-black text-[#F59E0B] shadow-md">
                {detail.monoText}
              </div>
            )}
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={detail.isPublic ? "public" : "private"}>
                  {detail.typeBadge}
                </Badge>
                {cmpRow?.en && <Badge variant="langEn">{ux.langEnBadge}</Badge>}
                {cmpRow?.tr && <Badge variant="langTr">{ux.langTrBadge}</Badge>}
                {detail.locationText && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-[#64748B] dark:border-[#1E293B] dark:bg-[#111C33] dark:text-[#CBD5E1]">
                    <MapPin className="h-3.5 w-3.5 text-[#F59E0B]" />
                    <span>{detail.locationText}</span>
                  </span>
                )}
              </div>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#16325C] dark:text-[#F8FAFC] sm:text-4xl">
                {detail.name}
              </h1>
              {detail.subtitleEn && (
                <p
                  className="mt-1.5 text-base font-medium text-[#64748B] dark:text-slate-400"
                  dir="ltr"
                >
                  {detail.subtitleEn}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Section Jump-Bar */}
      <StickyJumpBar items={jumpItems} />

      {/* Main Content + Sticky Quick Facts Sidebar */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <article className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_8px_24px_-8px_rgba(22,50,92,0.06)] dark:border-[#1E293B] dark:bg-[#111C33] dark:shadow-none sm:p-8 lg:col-span-8">
              {/* Tuition Clarity, Currency Switcher, Fee Tier & Share with Parents */}
              <TuitionOverviewCard
                lang={lang}
                uniName={detail.name}
                locationText={detail.locationText}
                isPublic={detail.isPublic}
                publishedUsd={publishedUsd}
                publishedRaw={publishedRaw}
                pagePath={pagePath}
              />

              <RichSections
                sections={detail.articleSections}
                sectionIds={sectionIds}
              />
            </article>

            <aside className="lg:sticky lg:top-36 lg:col-span-4">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_8px_24px_-8px_rgba(22,50,92,0.06)] dark:border-[#1E293B] dark:bg-[#111C33] dark:shadow-none">
                <h3 className="text-lg font-extrabold text-[#16325C] dark:text-[#F8FAFC]">
                  {detail.sidebar.title}
                </h3>

                <dl className="mt-4 divide-y divide-slate-100 text-sm dark:divide-[#1E293B]">
                  {detail.sidebar.facts.map((fact, idx) => (
                    <div
                      key={idx}
                      className="flex items-start justify-between gap-4 py-3"
                    >
                      <dt className="text-[#64748B] dark:text-slate-400">{fact.label}</dt>
                      <dd className="text-end font-bold text-[#16325C] dark:text-[#F8FAFC]">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 space-y-2.5">
                  {detail.sidebar.whatsappCta && (
                    <a
                      href={detail.sidebar.whatsappCta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        buttonVariants({ variant: "amber", size: "md" }),
                        "w-full"
                      )}
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>{detail.sidebar.whatsappCta.label}</span>
                    </a>
                  )}
                  {detail.sidebar.applyCta && (
                    <Link
                      href={detail.sidebar.applyCta.href}
                      className={cn(
                        buttonVariants({ variant: "outline", size: "md" }),
                        "w-full"
                      )}
                    >
                      {detail.sidebar.applyCta.label}
                    </Link>
                  )}
                </div>

                {detail.sidebar.countryGuideHtml && (
                  <div
                    className="edugate-prose mt-4 border-t border-slate-100 pt-4 text-center text-xs text-[#64748B] dark:border-[#1E293B] dark:text-slate-400"
                    dangerouslySetInnerHTML={{ __html: detail.sidebar.countryGuideHtml }}
                  />
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Universities */}
      {relatedUnis.length > 0 && (
        <section className="border-t border-[#E2E8F0] bg-white py-14 dark:border-[#1E293B] dark:bg-[#0F172A]/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-2xl font-extrabold text-[#16325C] dark:text-[#F8FAFC]">
                {detail.related.title}
              </h2>
              {detail.related.moreLink && (
                <Link
                  href={detail.related.moreLink.href}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#16325C] hover:text-[#1E40AF] dark:text-[#F59E0B]"
                >
                  <span>{detail.related.moreLink.label}</span>
                  <Arrow className="h-4 w-4" />
                </Link>
              )}
            </div>
            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedUnis.map((u) => (
                <UniversityCard
                  key={u.slug}
                  uni={u}
                  lang={lang}
                  moreLabel={unisIndex.filters.moreLabel}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner data={detail.cta} />
    </div>
  );
}
