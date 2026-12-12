import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SITE_URL } from "@/lib/seo";
import type { Crumb } from "@/lib/types";

interface BreadcrumbsProps {
  crumbs: Crumb[];
  isRtl: boolean;
  light?: boolean;
}

export function Breadcrumbs({ crumbs, isRtl, light = false }: BreadcrumbsProps) {
  if (!crumbs.length) return null;
  const Sep = isRtl ? ChevronLeft : ChevronRight;
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: c.label,
      ...(c.href ? { item: `${SITE_URL}${c.href}` } : {}),
    })),
  };
  return (
    <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
    />
    <nav
      aria-label="breadcrumb"
      className={`mb-4 flex flex-wrap items-center gap-1.5 text-sm ${
        light ? "text-slate-300" : "text-[#64748B] dark:text-slate-400"
      }`}
    >
      {crumbs.map((c, idx) => (
        <span key={`${c.label}-${idx}`} className="inline-flex items-center gap-1.5">
          {idx > 0 && <Sep className="h-3.5 w-3.5 opacity-60" />}
          {c.href ? (
            <Link
              href={c.href}
              className={`transition-colors ${
                light
                  ? "hover:text-white"
                  : "hover:text-[#1E40AF] dark:hover:text-[#F59E0B]"
              }`}
            >
              {c.label}
            </Link>
          ) : (
            <span
              className={`font-medium ${
                light ? "text-white" : "text-[#16325C] dark:text-[#F8FAFC]"
              }`}
            >
              {c.label}
            </span>
          )}
        </span>
      ))}
    </nav>
    </>
  );
}
