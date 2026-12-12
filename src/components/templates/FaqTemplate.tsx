import { ChevronDown } from "lucide-react";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { getFaqData } from "@/lib/data";
import { isRtlLang, LangCode } from "@/lib/i18n";
import { PageHeader } from "./PageHeader";

export function FaqTemplate({ lang }: { lang: LangCode }) {
  const data = getFaqData(lang);
  return (
    <div>
      <PageHeader
        crumbs={data.hero.crumbs}
        title={data.hero.title}
        subtitle={data.hero.subtitle}
        isRtl={isRtlLang(lang)}
      />
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl space-y-12 px-4 sm:px-6 lg:px-8">
          {data.groups.map((grp, gi) => (
            <div key={gi}>
              <h2 className="mb-4 text-xl font-extrabold text-[#16325C]">
                {grp.title}
              </h2>
              <div className="space-y-2.5">
                {grp.items.map((item, qi) => (
                  <details
                    key={qi}
                    className="group rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111C33] transition-colors open:border-slate-300 open:shadow-xs"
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
          ))}
        </div>
      </section>
      <CtaBanner data={data.cta} />
    </div>
  );
}
