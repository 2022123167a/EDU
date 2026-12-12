import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { getCountriesData } from "@/lib/data";
import { buildLangPath, isRtlLang, LangCode } from "@/lib/i18n";
import { PageHeader } from "./PageHeader";

export function CountriesIndexTemplate({ lang }: { lang: LangCode }) {
  const { index: data } = getCountriesData(lang);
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
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((c) => (
              <Link
                key={c.slug}
                href={buildLangPath(lang, `/countries/${c.slug}/`)}
                className="group flex flex-col rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111C33] p-6 shadow-xs transition-all hover:-translate-y-1 hover:border-slate-300 hover:shadow-md"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#16325C] text-sm font-extrabold tracking-wider text-amber-300">
                  {c.code}
                </span>
                <h2 className="mt-4 text-xl font-extrabold text-[#16325C] group-hover:text-[#1E40AF]">
                  {c.name}
                </h2>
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
      <CtaBanner data={data.cta} />
    </div>
  );
}
