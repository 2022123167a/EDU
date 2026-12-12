import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { getTestsData } from "@/lib/data";
import { buildLangPath, isRtlLang, LangCode } from "@/lib/i18n";
import { PageHeader } from "./PageHeader";

export function TestsIndexTemplate({ lang }: { lang: LangCode }) {
  const { index: data } = getTestsData(lang);
  const rtl = isRtlLang(lang);
  const Arrow = rtl ? ArrowLeft : ArrowRight;

  return (
    <div>
      <PageHeader
        crumbs={data.hero.crumbs}
        title={data.hero.title}
        subtitle={data.hero.subtitle}
        isRtl={rtl}
      />
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {data.groups.map((grp, gi) => (
            <div key={gi}>
              <h2 className="mb-5 border-b border-[#E2E8F0] dark:border-[#1E293B] pb-2.5 text-xl font-extrabold text-[#16325C]">
                {grp.title}
              </h2>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {grp.items.map((t) => (
                  <Link
                    key={t.slug}
                    href={buildLangPath(lang, `/tests/${t.slug}/`)}
                    className="group flex flex-col rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111C33] p-6 shadow-xs transition-all hover:-translate-y-1 hover:border-slate-300 hover:shadow-md"
                  >
                    <span className="inline-flex self-start rounded-xl bg-[#16325C] px-3 py-1.5 text-xs font-black tracking-wide text-amber-300">
                      {t.code}
                    </span>
                    <h3 className="mt-3.5 text-lg font-extrabold text-[#16325C] group-hover:text-[#1E40AF]">
                      {t.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                      {t.summary}
                    </p>
                    <div className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-[#16325C] group-hover:text-[#1E40AF]">
                      <span>{t.moreLabel}</span>
                      <Arrow className="h-4 w-4" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <CtaBanner data={data.cta} />
    </div>
  );
}
