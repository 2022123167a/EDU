import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { getProcessData } from "@/lib/data";
import { isRtlLang, LangCode } from "@/lib/i18n";
import { PageHeader } from "./PageHeader";

export function ProcessTemplate({ lang }: { lang: LangCode }) {
  const data = getProcessData(lang);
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
            {data.steps.map((step, idx) => (
              <div
                key={idx}
                className="flex flex-col rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111C33] p-6 shadow-xs"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16325C] text-sm font-black text-amber-400">
                  {step.number}
                </span>
                <h2 className="mt-4 text-lg font-extrabold text-[#16325C]">
                  {step.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111C33] p-6 shadow-xs sm:p-8">
            <h3 className="text-xl font-extrabold text-[#16325C]">
              {data.requirementsCard.title}
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {data.requirementsCard.items.map((req, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-2.5 rounded-xl border border-slate-100 dark:border-[#1E293B] bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#334155] dark:text-[#CBD5E1]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B45309] dark:text-[#F59E0B]" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
            {data.requirementsCard.note && (
              <p className="mt-5 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                {data.requirementsCard.note}
              </p>
            )}
            {data.requirementsCard.faqLink && (
              <Link
                href={data.requirementsCard.faqLink.href}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#B45309] dark:text-[#F59E0B] hover:text-[#1E40AF]"
              >
                <span>{data.requirementsCard.faqLink.label}</span>
                <Arrow className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>
      </section>

      <CtaBanner data={data.cta} />
    </div>
  );
}
