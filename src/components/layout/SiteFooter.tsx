import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { SiteData } from "@/lib/types";

export function SiteFooter({ site }: { site: SiteData }) {
  return (
    <footer className="border-t border-transparent bg-[#16325C] text-slate-300 pt-14 pb-24 dark:border-[#1E293B] dark:bg-[#080D1A] sm:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <picture>
              <source type="image/webp" srcSet="/assets/logo-full-white.webp" />
              <img
                src="/assets/logo-full-white.png"
                alt="Edugate Educational Services"
                width={150}
                height={119}
                className="h-24 w-auto"
              />
            </picture>
            <p className="max-w-xs text-sm leading-relaxed text-slate-300/90">
              {site.footer.description}
            </p>
            <a
              href={site.footer.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "amber", size: "sm" }))}
            >
              <MessageCircle className="h-4 w-4" />
              <span>{site.footer.ctaLabel}</span>
            </a>
          </div>

          {/* Link Columns */}
          {site.footer.columns.map((col, idx) => (
            <div key={idx}>
              <h4 className="mb-4 text-sm font-bold tracking-wide text-white">
                {col.title}
              </h4>
              <ul className="space-y-2.5 text-sm">
                {col.links.map((link, li) => (
                  <li key={li}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-300/85 transition-colors hover:text-amber-300"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-slate-300/85 transition-colors hover:text-amber-300"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <span>{site.footer.copyright}</span>
          <span className="max-w-xl sm:text-end">{site.footer.disclaimer}</span>
        </div>
      </div>
    </footer>
  );
}
