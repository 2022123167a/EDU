import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock, MessageCircle } from "lucide-react";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { RichSections } from "@/components/shared/RichSections";
import { UniversityCard } from "@/components/shared/UniversityCard";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { buttonVariants } from "@/components/ui/button";
import {
  getBlogData,
  getCountryDetail,
  getUniversitiesIndex,
  getUniversityCardMap,
} from "@/lib/data";
import { buildLangPath, isRtlLang, LangCode } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface CountryDetailTemplateProps {
  lang: LangCode;
  slug: string;
}

export function CountryDetailTemplate({ lang, slug }: CountryDetailTemplateProps) {
  const detail = getCountryDetail(lang, slug);
  if (!detail) return null;

  const rtl = isRtlLang(lang);
  const Arrow = rtl ? ArrowLeft : ArrowRight;
  const unisIndex = getUniversitiesIndex(lang);
  const uniMap = getUniversityCardMap(lang);
  const blogData = getBlogData(lang);
  const blogMap = new Map(blogData.index.items.map((b) => [b.slug, b]));

  const countryUnis = (detail.universitiesSection?.slugs || [])
    .map((s) => uniMap.get(s))
    .filter((u): u is NonNullable<typeof u> => Boolean(u));

  const countryBlogs = (detail.blogSection?.slugs || [])
    .map((s) => blogMap.get(s))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white dark:bg-[#0F172A]/60">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(720px_320px_at_50%_0%,rgba(29,78,216,0.04),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <Breadcrumbs crumbs={detail.crumbs} isRtl={rtl} />
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#16325C] text-xl font-black tracking-wider text-amber-300 shadow-sm">
              {detail.code}
            </span>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-[#16325C] sm:text-4xl">
                {detail.title}
              </h1>
              <p className="mt-2 max-w-3xl text-base text-[#334155] dark:text-[#CBD5E1] sm:text-lg">
                {detail.subtitle}
              </p>
            </div>
          </div>

          {detail.stats.length > 0 && (
            <div className="mt-8 grid grid-cols-3 gap-3 sm:max-w-xl">
              {detail.stats.map((st, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] px-4 py-3 text-center"
                >
                  <div className="text-2xl font-black text-[#16325C]">{st.value}</div>
                  <div className="text-xs font-medium text-[#64748B] dark:text-slate-400">{st.label}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <article className="rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111C33] p-6 shadow-xs sm:p-8 lg:col-span-8">
              <RichSections sections={detail.articleSections} />
            </article>

            <aside className="lg:sticky lg:top-24 lg:col-span-4">
              <div className="rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111C33] p-6 shadow-xs">
                <h3 className="text-lg font-extrabold text-[#16325C]">
                  {detail.sidebar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                  {detail.sidebar.description}
                </p>
                <div className="mt-5 space-y-2.5">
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
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Universities in this Country */}
      {detail.universitiesSection && countryUnis.length > 0 && (
        <section className="border-t border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#0F172A]/60 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-2xl font-extrabold text-[#16325C]">
                {detail.universitiesSection.title}
              </h2>
              {detail.universitiesSection.moreLink && (
                <Link
                  href={detail.universitiesSection.moreLink.href}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#16325C] hover:text-[#1E40AF]"
                >
                  <span>{detail.universitiesSection.moreLink.label}</span>
                  <Arrow className="h-4 w-4" />
                </Link>
              )}
            </div>
            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {countryUnis.map((u) => (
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

      {/* Related Articles */}
      {detail.blogSection && countryBlogs.length > 0 && (
        <section className="border-t border-[#E2E8F0] dark:border-[#1E293B] py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-2xl font-extrabold text-[#16325C]">
                {detail.blogSection.title}
              </h2>
              {detail.blogSection.moreLink && (
                <Link
                  href={detail.blogSection.moreLink.href}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#16325C] hover:text-[#1E40AF]"
                >
                  <span>{detail.blogSection.moreLink.label}</span>
                  <Arrow className="h-4 w-4" />
                </Link>
              )}
            </div>
            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {countryBlogs.map((art) => (
                <Link
                  key={art.slug}
                  href={buildLangPath(lang, `/blog/${art.slug}/`)}
                  className="group flex flex-col rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111C33] p-6 shadow-xs transition-all hover:-translate-y-1 hover:shadow-md"
                >
                  <Badge variant="amber" className="self-start">
                    {art.category}
                  </Badge>
                  <h3 className="mt-3 text-lg font-extrabold text-[#16325C] group-hover:text-[#1E40AF]">
                    {art.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-[#334155] dark:text-[#CBD5E1]">{art.excerpt}</p>
                  {art.readTime && (
                    <div className="mt-4 flex items-center gap-1.5 text-xs text-[#64748B] dark:text-slate-400">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{art.readTime}</span>
                    </div>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner data={detail.cta} />
    </div>
  );
}
