import Link from "next/link";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { RichSections } from "@/components/shared/RichSections";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { buttonVariants } from "@/components/ui/button";
import { getTestDetail } from "@/lib/data";
import { buildLangPath, isRtlLang, LangCode } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface TestDetailTemplateProps {
  lang: LangCode;
  slug: string;
}

export function TestDetailTemplate({ lang, slug }: TestDetailTemplateProps) {
  const detail = getTestDetail(lang, slug);
  if (!detail) return null;

  const rtl = isRtlLang(lang);
  const Arrow = rtl ? ArrowLeft : ArrowRight;

  return (
    <div>
      <section className="border-b border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#0F172A]/60">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <Breadcrumbs crumbs={detail.crumbs} isRtl={rtl} />
          <span className="inline-flex rounded-xl bg-[#16325C] px-3.5 py-1.5 text-sm font-black tracking-wide text-amber-300">
            {detail.code}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#16325C] sm:text-4xl">
            {detail.title}
          </h1>
          {detail.subtitleEn && (
            <p className="mt-2 text-base font-medium text-[#64748B] dark:text-slate-400" dir="auto">
              {detail.subtitleEn}
            </p>
          )}
        </div>
      </section>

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
                {detail.sidebar.whatsappCta && (
                  <a
                    href={detail.sidebar.whatsappCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "amber", size: "md" }),
                      "mt-5 w-full"
                    )}
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{detail.sidebar.whatsappCta.label}</span>
                  </a>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {detail.related.items.length > 0 && (
        <section className="border-t border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#0F172A]/60 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-2xl font-extrabold text-[#16325C]">
                {detail.related.title}
              </h2>
              {detail.related.moreLink && (
                <Link
                  href={detail.related.moreLink.href}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#16325C] hover:text-[#1E40AF]"
                >
                  <span>{detail.related.moreLink.label}</span>
                  <Arrow className="h-4 w-4" />
                </Link>
              )}
            </div>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {detail.related.items.map((item) => (
                <Link
                  key={item.slug}
                  href={buildLangPath(lang, `/tests/${item.slug}/`)}
                  className="group rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] p-5 transition-all hover:border-[#F59E0B] hover:bg-white dark:hover:bg-[#172542] dark:bg-[#111C33] hover:shadow-xs"
                >
                  <span className="text-xs font-black text-[#B45309] dark:text-[#F59E0B]">{item.code}</span>
                  <h3 className="mt-1.5 text-base font-bold text-[#16325C] group-hover:text-[#1E40AF]">
                    {item.title}
                  </h3>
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
