import Link from "next/link";
import { Clock, MessageCircle } from "lucide-react";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { RichSections } from "@/components/shared/RichSections";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { buttonVariants } from "@/components/ui/button";
import { getBlogArticle } from "@/lib/data";
import { buildLangPath, isRtlLang, LangCode } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface BlogArticleTemplateProps {
  lang: LangCode;
  slug: string;
}

export function BlogArticleTemplate({ lang, slug }: BlogArticleTemplateProps) {
  const art = getBlogArticle(lang, slug);
  if (!art) return null;

  const rtl = isRtlLang(lang);

  return (
    <div>
      <section className="border-b border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#0F172A]/60">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <Breadcrumbs crumbs={art.crumbs} isRtl={rtl} />
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="amber">{art.category}</Badge>
            {art.readTime && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] dark:text-slate-400">
                <Clock className="h-3.5 w-3.5" />
                {art.readTime}
              </span>
            )}
          </div>
          <h1 className="mt-3 max-w-4xl text-3xl font-extrabold leading-tight tracking-tight text-[#16325C] sm:text-4xl">
            {art.title}
          </h1>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <article className="rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111C33] p-6 shadow-xs sm:p-10 lg:col-span-8">
              <RichSections sections={art.articleSections} />
            </article>

            <aside className="lg:sticky lg:top-24 lg:col-span-4">
              <div className="rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111C33] p-6 shadow-xs">
                <h3 className="text-lg font-extrabold text-[#16325C]">
                  {art.sidebar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                  {art.sidebar.description}
                </p>
                {art.sidebar.whatsappCta && (
                  <a
                    href={art.sidebar.whatsappCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "amber", size: "md" }),
                      "mt-5 w-full"
                    )}
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{art.sidebar.whatsappCta.label}</span>
                  </a>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {art.related.items.length > 0 && (
        <section className="border-t border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#0F172A]/60 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-extrabold text-[#16325C]">
              {art.related.title}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {art.related.items.map((item) => (
                <Link
                  key={item.slug}
                  href={buildLangPath(lang, `/blog/${item.slug}/`)}
                  className="group rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] p-5 transition-all hover:border-[#F59E0B] hover:bg-white dark:hover:bg-[#172542] dark:bg-[#111C33] hover:shadow-xs"
                >
                  <Badge variant="amber">{item.category}</Badge>
                  <h3 className="mt-3 text-base font-extrabold leading-snug text-[#16325C] group-hover:text-[#1E40AF]">
                    {item.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner data={art.cta} />
    </div>
  );
}
