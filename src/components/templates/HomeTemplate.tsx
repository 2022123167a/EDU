import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  FileText,
  GraduationCap,
  Handshake,
  MessageCircle,
  Palette,
  Plane,
  Send,
  Stethoscope,
  Atom,
} from "lucide-react";
import { CountUpStat } from "@/components/interactive/CountUpStat";
import { HeroSearchBar } from "@/components/interactive/HeroSearchBar";
import { AnnouncementTicker } from "@/components/shared/AnnouncementTicker";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { PackagesGrid } from "@/components/shared/PackagesGrid";
import { UniversityCard } from "@/components/shared/UniversityCard";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  getBlogData,
  getHomeData,
  getUniversitiesIndex,
  getUniversityCardMap,
} from "@/lib/data";
import { buildLangPath, isRtlLang, LangCode } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const STEP_ICONS = [MessageCircle, FileText, Send, Plane];
const BRANCH_ICONS = [GraduationCap, Briefcase, Palette, BookOpen, Stethoscope, Plane, Atom];

export function HomeTemplate({ lang }: { lang: LangCode }) {
  const home = getHomeData(lang);
  const unisIndex = getUniversitiesIndex(lang);
  const uniMap = getUniversityCardMap(lang);
  const blogData = getBlogData(lang);
  const rtl = isRtlLang(lang);
  const Arrow = rtl ? ArrowLeft : ArrowRight;

  const searchUnis = unisIndex.items.map((u) => ({
    slug: u.slug,
    name: u.name,
    searchName: u.searchName,
    countryKey: u.countryKey,
    locationText: u.locationText,
  }));

  const featuredUnis = home.featuredUniversities.slugs
    .map((s) => uniMap.get(s))
    .filter((u): u is NonNullable<typeof u> => Boolean(u));

  const blogMap = new Map(blogData.index.items.map((b) => [b.slug, b]));
  const featuredBlogs = home.blogSection.slugs
    .map((s) => blogMap.get(s))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  const heroTitlePlain = home.hero.titleHtml.replace(/<[^>]+>/g, "").trim();
  const statsHighlight = home.hero.chips
    .slice(0, 2)
    .map((c) => `${c.value} ${c.label}`)
    .join(" · ");
  const tickerItems = [
    heroTitlePlain,
    home.hero.badges[1],
    statsHighlight,
    home.hero.badges[0],
    home.hero.badges[2],
  ].filter((x): x is string => Boolean(x));

  return (
    <div>
      {/* Live Announcement News-Ticker Bar right below SiteHeader */}
      <AnnouncementTicker items={tickerItems} isRtl={rtl} />

      {/* 1. Calm, Airy Hero Section — Crisp White + Cool Mist (Light) / Midnight Navy (Dark) */}
      <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-gradient-to-b from-white via-[#F8FAFC] to-[#F8FAFC] dark:border-[#1E293B] dark:from-[#0B1120] dark:via-[#0F172A] dark:to-[#0B1120]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_460px_at_50%_0%,rgba(29,78,216,0.045),transparent_68%),radial-gradient(640px_360px_at_90%_95%,rgba(239,246,255,0.85),transparent_70%)] dark:bg-[radial-gradient(900px_460px_at_50%_0%,rgba(245,158,11,0.07),transparent_68%),radial-gradient(640px_360px_at_90%_95%,rgba(30,64,175,0.12),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Hero Copy + Unified Search Bar */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/80 bg-white px-4 py-1.5 text-xs font-bold text-[#16325C] shadow-2xs dark:border-amber-800/60 dark:bg-[#111C33] dark:text-amber-300">
                <Compass className="h-3.5 w-3.5 text-[#F59E0B]" />
                {home.hero.eyebrow}
              </span>

              <h1
                className="hero-heading mt-5 text-4xl font-black leading-[1.16] tracking-tight text-[#16325C] dark:text-[#F8FAFC] sm:text-5xl lg:text-[56px]"
                dangerouslySetInnerHTML={{ __html: home.hero.titleHtml }}
              />

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#334155] dark:text-[#CBD5E1] sm:text-lg">
                {home.hero.lead}
              </p>

              {/* Unified Search Pill */}
              <div className="mt-8">
                <HeroSearchBar
                  lang={lang}
                  placeholder={home.hero.searchPlaceholder}
                  allCountriesLabel={home.hero.searchAllCountriesLabel}
                  countryAria={home.hero.searchCountryAria}
                  countries={home.hero.searchCountries}
                  buttonLabel={home.hero.searchButtonLabel}
                  universities={searchUnis}
                />
              </div>

              {/* Primary & Secondary Actions */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={home.hero.primaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: "navy", size: "md" }))}
                >
                  <MessageCircle className="h-4 w-4 text-amber-400" />
                  <span>{home.hero.primaryCta.label}</span>
                </a>
                <Link
                  href={home.hero.secondaryCta.href}
                  className={cn(buttonVariants({ variant: "outline", size: "md" }))}
                >
                  <span>{home.hero.secondaryCta.label}</span>
                  <Arrow className="h-4 w-4" />
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#334155] dark:text-[#CBD5E1] sm:text-sm">
                {home.hero.badges.map((badge, idx) => (
                  <span key={idx} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B45309] dark:text-[#F59E0B]" />
                    <span>{badge}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Right Column: Clean Application File Card + Metric Chips */}
            <div className="hidden lg:col-span-5 lg:block">
              <div className="relative rounded-3xl border border-[#E2E8F0] bg-white dark:bg-[#111C33] p-7 shadow-[0_8px_24px_-8px_rgba(22,50,92,0.08)]">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#1E293B] pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20" />
                    <span className="text-lg font-extrabold text-[#16325C]">
                      {home.hero.progressCard.title}
                    </span>
                  </div>
                  <span className="rounded-full bg-slate-100 dark:bg-[#0B1120] px-3 py-1 text-xs font-semibold text-[#64748B] dark:text-slate-400">
                    {home.hero.progressCard.subtitle}
                  </span>
                </div>

                <ul className="mt-5 space-y-3.5">
                  {home.hero.progressCard.steps.map((step, idx) => (
                    <li
                      key={idx}
                      className={cn(
                        "flex items-center gap-3 text-sm",
                        step.status === "done"
                          ? "font-semibold text-[#16325C]"
                          : step.status === "now"
                          ? "font-bold text-[#16325C]"
                          : "text-[#64748B] dark:text-slate-400"
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs",
                          step.status === "done"
                            ? "bg-[#16325C] text-white"
                            : step.status === "now"
                            ? "border-2 border-[#F59E0B] bg-amber-50 text-[#B45309] dark:text-[#F59E0B]"
                            : "border border-dashed border-slate-300 text-slate-400"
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

                <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-[#0B1120]">
                  <div className="h-full w-3/5 rounded-full bg-gradient-to-r from-[#D97706] to-amber-400" />
                </div>

                {/* Clean Bento Mini Metrics Inside Card */}
                {home.hero.chips.length > 0 && (
                  <div className="mt-6 grid grid-cols-3 gap-2.5 border-t border-slate-100 dark:border-[#1E293B] pt-5">
                    {home.hero.chips.map((ch, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-slate-100 dark:border-[#1E293B] bg-[#F8FAFC] p-3 text-center"
                      >
                        <div className="text-xl font-black text-[#16325C]">{ch.value}</div>
                        <div className="mt-0.5 text-xs font-medium text-[#64748B] dark:text-slate-400">
                          {ch.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Bento Stats & Experience Strip */}
      <section className="py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-6">
            {home.stripStats.map((stat, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-center rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111C33] p-5 text-center shadow-2xs"
              >
                <span className="text-2xl font-black text-[#16325C] sm:text-3xl">
                  {stat.value}
                </span>
                <span className="mt-1 text-xs font-medium text-[#64748B] dark:text-slate-400 sm:text-sm">
                  {stat.label}
                </span>
              </div>
            ))}
            {home.countupStats.map((cs, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-center rounded-2xl border border-[#16325C]/15 bg-[#16325C] p-5 text-center text-white shadow-sm"
              >
                <span className="text-2xl font-black text-amber-400 sm:text-3xl">
                  <CountUpStat to={cs.to} plus={cs.plus} display={cs.display} />
                </span>
                <span className="mt-1 text-xs font-medium text-slate-200 sm:text-sm">
                  {cs.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. How It Works (4 Steps) */}
      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="amber">{home.howItWorks.eyebrow}</Badge>
            <h2 className="mt-3 text-3xl font-extrabold text-[#16325C] sm:text-4xl">
              {home.howItWorks.title}
            </h2>
            <p className="mt-3 text-base text-[#334155] dark:text-[#CBD5E1]">{home.howItWorks.subtitle}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {home.howItWorks.steps.map((step, idx) => {
              const Icon = STEP_ICONS[idx % STEP_ICONS.length];
              return (
                <div
                  key={idx}
                  className="relative flex flex-col rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111C33] p-6 shadow-xs transition-all hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#16325C] text-amber-400">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-4xl font-black text-slate-100 select-none">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold text-[#16325C]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <Link
              href={home.howItWorks.moreLink.href}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#16325C] transition-colors hover:text-[#1E40AF]"
            >
              <span>{home.howItWorks.moreLink.label}</span>
              <Arrow className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Post-Arrival Service Packages */}
      {home.packages && <PackagesGrid data={home.packages} lang={lang} />}

      {/* 5. Study Destinations */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Badge variant="amber">{home.countriesSection.eyebrow}</Badge>
              <h2 className="mt-3 text-3xl font-extrabold text-[#16325C] sm:text-4xl">
                {home.countriesSection.title}
              </h2>
            </div>
            <Link
              href={home.countriesSection.moreLink.href}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#16325C] hover:text-[#1E40AF]"
            >
              <span>{home.countriesSection.moreLink.label}</span>
              <Arrow className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {home.countriesSection.items.map((c) => (
              <Link
                key={c.slug}
                href={buildLangPath(lang, `/countries/${c.slug}/`)}
                className="group flex flex-col rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111C33] p-6 shadow-xs transition-all hover:-translate-y-1 hover:border-slate-300 hover:shadow-md"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#16325C] text-sm font-extrabold tracking-wider text-amber-300">
                  {c.code}
                </span>
                <h3 className="mt-4 text-xl font-extrabold text-[#16325C] transition-colors group-hover:text-[#1E40AF]">
                  {c.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                  {c.description}
                </p>
                {c.meta.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {c.meta.map((m, mi) => (
                      <span
                        key={mi}
                        className="rounded-full bg-slate-100 dark:bg-[#0B1120] px-2.5 py-1 text-xs text-[#334155] dark:text-[#CBD5E1]"
                      >
                        <strong className="font-bold text-[#16325C]">{m.value}</strong>{" "}
                        {m.label}
                      </span>
                    ))}
                  </div>
                )}
                <div className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-[#16325C] group-hover:text-[#1E40AF]">
                  <span>{c.moreLabel}</span>
                  <Arrow className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Featured Universities */}
      <section className="border-y border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#0F172A]/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Badge variant="amber">{home.featuredUniversities.eyebrow}</Badge>
              <h2 className="mt-3 text-3xl font-extrabold text-[#16325C] sm:text-4xl">
                {home.featuredUniversities.title}
              </h2>
            </div>
            <Link
              href={home.featuredUniversities.moreLink.href}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#16325C] hover:text-[#1E40AF]"
            >
              <span>{home.featuredUniversities.moreLink.label}</span>
              <Arrow className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredUnis.map((u) => (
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

      {/* 7. Majors Branches */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="amber">{home.majorsSection.eyebrow}</Badge>
            <h2 className="mt-3 text-3xl font-extrabold text-[#16325C] sm:text-4xl">
              {home.majorsSection.title}
            </h2>
            <p className="mt-3 text-base text-[#334155] dark:text-[#CBD5E1]">{home.majorsSection.subtitle}</p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
            {home.majorsSection.branches.map((br, idx) => {
              const Icon = BRANCH_ICONS[idx % BRANCH_ICONS.length];
              return (
                <Link
                  key={idx}
                  href={buildLangPath(lang, "/majors/")}
                  className="group flex flex-col items-center rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111C33] p-5 text-center shadow-xs transition-all hover:-translate-y-1 hover:border-[#F59E0B]/50 hover:shadow-md"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 dark:bg-[#0B1120] text-[#16325C] transition-colors group-hover:bg-[#16325C] group-hover:text-amber-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="mt-3 text-sm font-bold text-[#16325C]">{br.name}</span>
                  <span className="mt-1 text-xs font-medium text-[#64748B] dark:text-slate-400">
                    {br.countText}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Why Edugate + Exams Card */}
      <section className="border-y border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#0F172A]/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Badge variant="amber">{home.whySection.eyebrow}</Badge>
              <h2 className="mt-3 text-3xl font-extrabold text-[#16325C]">
                {home.whySection.title}
              </h2>
              <ul className="mt-6 space-y-4">
                {home.whySection.items.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3.5 rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] p-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309] dark:text-[#F59E0B]" />
                    <div>
                      <h3 className="text-base font-bold text-[#16325C]">{item.title}</h3>
                      <p className="mt-1 text-sm text-[#334155] dark:text-[#CBD5E1]">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#16325C] text-amber-400">
                    <Building2 className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-xl font-extrabold text-[#16325C]">
                      {home.whySection.testsCard.title}
                    </h3>
                    <p className="text-sm text-[#64748B] dark:text-slate-400">
                      {home.whySection.testsCard.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-2">
                  {home.whySection.testsCard.pills.map((pill) => (
                    <Link
                      key={pill.slug}
                      href={buildLangPath(lang, `/tests/${pill.slug}/`)}
                      className="flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111C33] px-4 py-3 transition-all hover:border-[#F59E0B] hover:shadow-xs"
                    >
                      <span className="text-sm font-black text-[#16325C]">{pill.code}</span>
                      <span className="mt-0.5 truncate text-xs text-[#64748B] dark:text-slate-400">
                        {pill.name}
                      </span>
                    </Link>
                  ))}
                </div>

                <Link
                  href={home.whySection.testsCard.moreLink.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#16325C] hover:text-[#1E40AF]"
                >
                  <span>{home.whySection.testsCard.moreLink.label}</span>
                  <Arrow className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Latest Blog Articles */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Badge variant="amber">{home.blogSection.eyebrow}</Badge>
              <h2 className="mt-3 text-3xl font-extrabold text-[#16325C] sm:text-4xl">
                {home.blogSection.title}
              </h2>
            </div>
            <Link
              href={home.blogSection.moreLink.href}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#16325C] hover:text-[#1E40AF]"
            >
              <span>{home.blogSection.moreLink.label}</span>
              <Arrow className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredBlogs.map((art) => (
              <Link
                key={art.slug}
                href={buildLangPath(lang, `/blog/${art.slug}/`)}
                className="group flex flex-col rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111C33] p-6 shadow-xs transition-all hover:-translate-y-1 hover:border-slate-300 hover:shadow-md"
              >
                <Badge variant="amber" className="self-start">
                  {art.category}
                </Badge>
                <h3 className="mt-3 text-lg font-extrabold leading-snug text-[#16325C] group-hover:text-[#1E40AF]">
                  {art.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                  {art.excerpt}
                </p>
                {art.readTime && (
                  <div className="mt-4 flex items-center gap-1.5 border-t border-slate-100 dark:border-[#1E293B] pt-3 text-xs font-medium text-[#64748B] dark:text-slate-400">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    <span>{art.readTime}</span>
                  </div>
                )}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Quick FAQ */}
      <section className="border-t border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#0F172A]/60 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge variant="amber">{home.faqSection.eyebrow}</Badge>
            <h2 className="mt-3 text-3xl font-extrabold text-[#16325C]">
              {home.faqSection.title}
            </h2>
            <Link
              href={home.faqSection.moreLink.href}
              className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#B45309] dark:text-[#F59E0B] hover:text-[#1E40AF]"
            >
              <span>{home.faqSection.moreLink.label}</span>
              <Arrow className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 space-y-3">
            {home.faqSection.items.map((item, idx) => (
              <details
                key={idx}
                className="group rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] transition-colors open:bg-white dark:open:bg-[#111C33] dark:bg-[#111C33] open:shadow-xs"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-bold text-[#16325C] select-none [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <div
                  className="edugate-prose border-t border-slate-100 dark:border-[#1E293B] px-5 py-4 text-sm leading-7 text-[#334155] dark:text-[#CBD5E1]"
                  dangerouslySetInnerHTML={{ __html: item.answerHtml }}
                />
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Main CTA Banner */}
      <CtaBanner data={home.cta} />

      {/* 12. Agents & Partners Band */}
      {home.agentBand && (
        <section className="border-t border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#0F172A]/60 py-10">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-[#B45309] dark:text-[#F59E0B] border border-amber-200/80">
                <Handshake className="h-6 w-6" />
              </span>
              <div>
                <h2 className="text-xl font-extrabold text-[#16325C]">
                  {home.agentBand.title}
                </h2>
                <p className="mt-1 text-sm text-[#334155] dark:text-[#CBD5E1]">{home.agentBand.subtitle}</p>
              </div>
            </div>
            <Link
              href={home.agentBand.ctaHref}
              className={cn(buttonVariants({ variant: "navy", size: "md" }), "shrink-0")}
            >
              {home.agentBand.ctaLabel}
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
