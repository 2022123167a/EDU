import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileText,
  GraduationCap,
  Plane,
  Send,
} from "lucide-react";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { RichSections } from "@/components/shared/RichSections";
import { getAboutData } from "@/lib/data";
import { isRtlLang, LangCode } from "@/lib/i18n";
import { PageHeader } from "./PageHeader";

const ICONS = [GraduationCap, FileText, Send, Plane];

export function AboutTemplate({ lang }: { lang: LangCode }) {
  const data = getAboutData(lang);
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
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111C33] p-6 shadow-xs sm:p-8 lg:col-span-7">
              <RichSections sections={data.articleSections} />
            </div>

            <div className="space-y-4 lg:col-span-5">
              {data.values.map((val, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4 rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111C33] p-6 shadow-xs"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-[#B45309] dark:text-[#F59E0B] border border-amber-200/80">
                    <CheckCircle2 className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold text-[#16325C]">{val.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                      {val.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#0F172A]/60 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-2xl font-extrabold text-[#16325C] sm:text-3xl">
              {data.servicesSection.title}
            </h2>
            {data.servicesSection.moreLink && (
              <Link
                href={data.servicesSection.moreLink.href}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#16325C] hover:text-[#1E40AF]"
              >
                <span>{data.servicesSection.moreLink.label}</span>
                <Arrow className="h-4 w-4" />
              </Link>
            )}
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {data.servicesSection.items.map((svc, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] p-6"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#16325C] text-amber-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold text-[#16325C]">
                    {svc.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                    {svc.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner data={data.cta} />
    </div>
  );
}
