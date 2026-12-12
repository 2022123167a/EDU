import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { Badge } from "@/components/ui/badge";
import { getDegreesData } from "@/lib/data";
import { isRtlLang, LangCode } from "@/lib/i18n";
import { PageHeader } from "./PageHeader";

export function DegreesTemplate({ lang }: { lang: LangCode }) {
  const data = getDegreesData(lang);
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
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data.items.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111C33] p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <Badge variant="amber" className="self-start">
                  {item.badge}
                </Badge>
                <h2 className="mt-3 text-xl font-extrabold text-[#16325C]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                  {item.description}
                </p>

                <ul className="mt-4 flex-1 space-y-2 border-t border-slate-100 dark:border-[#1E293B] pt-4">
                  {item.requirements.map((req, ri) => (
                    <li
                      key={ri}
                      className="flex items-start gap-2 text-sm text-[#334155] dark:text-[#CBD5E1]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309] dark:text-[#F59E0B]" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>

                {item.durationNote && (
                  <p className="mt-4 rounded-xl bg-[#F8FAFC] px-3.5 py-2.5 text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
                    {item.durationNote}
                  </p>
                )}

                <a
                  href={item.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#16325C] hover:text-[#1E40AF]"
                >
                  <MessageCircle className="h-4 w-4 text-[#B45309] dark:text-[#F59E0B]" />
                  <span>{item.ctaLabel}</span>
                  <Arrow className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner data={data.cta} />
    </div>
  );
}
