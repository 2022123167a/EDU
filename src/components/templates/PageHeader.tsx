import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import type { Crumb } from "@/lib/types";

interface PageHeaderProps {
  crumbs: Crumb[];
  title: string;
  subtitle?: string;
  badge?: string;
  isRtl: boolean;
}

export function PageHeader({ crumbs, title, subtitle, badge, isRtl }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white dark:border-[#1E293B] dark:bg-[#0F172A]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(720px_320px_at_50%_0%,rgba(29,78,216,0.04),transparent_70%)] dark:bg-[radial-gradient(720px_320px_at_50%_0%,rgba(245,158,11,0.06),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <Breadcrumbs crumbs={crumbs} isRtl={isRtl} />
        {badge && (
          <span className="mb-3 inline-flex rounded-full border border-amber-300/80 bg-amber-50 px-3 py-1 text-xs font-bold text-[#16325C] dark:border-amber-800/60 dark:bg-amber-950/50 dark:text-amber-300">
            {badge}
          </span>
        )}
        <h1 className="text-3xl font-extrabold tracking-tight text-[#16325C] dark:text-[#F8FAFC] sm:text-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#64748B] dark:text-[#CBD5E1] sm:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
