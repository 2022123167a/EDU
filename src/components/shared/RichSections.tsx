import Link from "next/link";
import { CheckCircle2, ChevronDown, Info } from "lucide-react";
import type { ArticleBlock, ArticleSection } from "@/lib/types";

function renderBlock(block: ArticleBlock, idx: number) {
  switch (block.type) {
    case "subheading":
      return block.level === 3 ? (
        <h3
          key={idx}
          className="mt-6 mb-2 text-lg font-bold text-[#16325C] dark:text-[#F8FAFC]"
        >
          {block.text}
        </h3>
      ) : (
        <h4
          key={idx}
          className="mt-5 mb-2 text-base font-bold text-[#16325C] dark:text-[#F8FAFC]"
        >
          {block.text}
        </h4>
      );

    case "p":
      if (block.isNote) {
        return (
          <div
            key={idx}
            className="edugate-prose my-5 flex items-start gap-3 rounded-xl border border-amber-200/80 bg-amber-50/70 p-4 text-sm leading-relaxed text-[#334155] dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-[#CBD5E1]"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
            <div dangerouslySetInnerHTML={{ __html: block.html }} />
          </div>
        );
      }
      return (
        <p
          key={idx}
          className={`edugate-prose my-4 leading-8 text-[#334155] dark:text-[#CBD5E1] ${
            block.isLead
              ? "text-lg font-medium text-[#16325C] dark:text-[#F8FAFC]"
              : "text-[16px]"
          }`}
          dangerouslySetInnerHTML={{ __html: block.html }}
        />
      );

    case "ul":
      return (
        <ul
          key={idx}
          className={`my-4 grid gap-2.5 ${
            block.isTick ? "list-none sm:grid-cols-2" : "list-disc ps-5 space-y-1.5"
          }`}
        >
          {block.items.map((itemHtml, i) =>
            block.isTick ? (
              <li
                key={i}
                className="edugate-prose flex items-start gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm leading-relaxed text-[#334155] dark:border-[#1E293B] dark:bg-[#0B1120]/70 dark:text-[#CBD5E1]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                <span dangerouslySetInnerHTML={{ __html: itemHtml }} />
              </li>
            ) : (
              <li
                key={i}
                className="edugate-prose text-[15.5px] leading-relaxed text-[#334155] dark:text-[#CBD5E1]"
                dangerouslySetInnerHTML={{ __html: itemHtml }}
              />
            )
          )}
        </ul>
      );

    case "ol":
      return (
        <ol key={idx} className="my-5 space-y-3">
          {block.items.map((item, i) => (
            <li
              key={i}
              className="edugate-prose flex items-start gap-3.5 rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_1px_2px_rgba(22,50,92,0.05)] dark:border-[#1E293B] dark:bg-[#0B1120]/70 dark:shadow-none"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#16325C] text-xs font-bold text-white dark:bg-[#F59E0B] dark:text-[#0F172A]">
                {item.number || i + 1}
              </span>
              <div
                className="text-[15.5px] leading-relaxed text-[#334155] dark:text-[#CBD5E1]"
                dangerouslySetInnerHTML={{ __html: item.html }}
              />
            </li>
          ))}
        </ol>
      );

    case "qa":
      return (
        <div key={idx} className="my-4 space-y-2.5">
          {block.items.map((qa, i) => (
            <details
              key={i}
              className="group rounded-xl border border-[#E2E8F0] bg-white transition-colors open:border-slate-300 dark:border-[#1E293B] dark:bg-[#0B1120]/70 dark:open:border-[#F59E0B]/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold text-[#16325C] select-none dark:text-[#F8FAFC] [&::-webkit-details-marker]:hidden">
                <span>{qa.question}</span>
                <ChevronDown className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <div
                className="edugate-prose border-t border-slate-100 px-5 py-4 text-sm leading-7 text-[#64748B] dark:border-[#1E293B] dark:text-[#CBD5E1]"
                dangerouslySetInnerHTML={{ __html: qa.answerHtml }}
              />
            </details>
          ))}
        </div>
      );

    case "chips":
      return (
        <div key={idx} className="my-4 flex flex-wrap gap-2">
          {block.items.map((ch, i) =>
            ch.href ? (
              <Link
                key={i}
                href={ch.href}
                className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-sm font-medium text-[#16325C] shadow-xs transition-all hover:border-[#F59E0B] hover:bg-amber-50/50 dark:border-[#1E293B] dark:bg-[#0B1120] dark:text-[#F8FAFC] dark:hover:border-[#F59E0B]"
              >
                <span>{ch.label}</span>
                {ch.count && (
                  <span className="rounded-full bg-[#F8FAFC] px-2 py-0.5 text-xs font-semibold text-[#64748B] dark:bg-[#111C33] dark:text-slate-300">
                    {ch.count}
                  </span>
                )}
              </Link>
            ) : (
              <span
                key={i}
                className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-1.5 text-sm text-[#334155] dark:border-[#1E293B] dark:bg-[#0B1120] dark:text-[#CBD5E1]"
              >
                {ch.label}
              </span>
            )
          )}
        </div>
      );

    case "table":
      return (
        <div
          key={idx}
          className="my-6 overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white dark:border-[#1E293B] dark:bg-[#0B1120]"
        >
          <table
            className="w-full border-collapse text-sm"
            dangerouslySetInnerHTML={{ __html: block.html }}
          />
        </div>
      );

    case "html":
      return (
        <div
          key={idx}
          className="edugate-prose my-4 text-[#334155] dark:text-[#CBD5E1]"
          dangerouslySetInnerHTML={{ __html: block.html }}
        />
      );
  }
}

interface RichSectionsProps {
  sections: ArticleSection[];
  sectionIds?: (string | undefined)[];
}

export function RichSections({ sections, sectionIds }: RichSectionsProps) {
  return (
    <div className="space-y-8">
      {sections.map((sec, idx) => (
        <section
          key={idx}
          id={sectionIds?.[idx]}
          className="scroll-mt-36"
        >
          {sec.heading && (
            <h2 className="mb-3 border-b border-[#E2E8F0] pb-2.5 text-xl font-extrabold text-[#16325C] dark:border-[#1E293B] dark:text-[#F8FAFC] sm:text-2xl">
              {sec.heading}
            </h2>
          )}
          <div>{sec.blocks.map((b, bi) => renderBlock(b, bi))}</div>
        </section>
      ))}
    </div>
  );
}
