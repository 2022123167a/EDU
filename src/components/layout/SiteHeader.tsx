"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Globe, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { buttonVariants } from "@/components/ui/button";
import { buildLangPath, LANGUAGES, LangCode, stripLangPrefix } from "@/lib/i18n";
import { getUxStrings } from "@/lib/ux-strings";
import { cn } from "@/lib/utils";
import type { SiteData } from "@/lib/types";

const AR_ONLY_BLOG_SLUGS = ["study-in-malaysia", "study-turkey-for-egyptians"];

export function SiteHeader({ site }: { site: SiteData }) {
  const ux = getUxStrings(site.lang);
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setLangOpen(false);
  }, [pathname]);

  const homeHref = buildLangPath(site.lang, "/");
  const currentSubpath = stripLangPrefix(pathname);

  const getLangSwitchHref = (target: LangCode) => {
    if (
      target !== "ar" &&
      AR_ONLY_BLOG_SLUGS.some((slug) => currentSubpath.includes(`/blog/${slug}`))
    ) {
      return buildLangPath(target, "/blog/");
    }
    return buildLangPath(target, currentSubpath);
  };

  const isNavActive = (href: string) => {
    const normPath = pathname.endsWith("/") ? pathname : `${pathname}/`;
    const normHref = href.endsWith("/") ? href : `${href}/`;
    if (normHref === homeHref) return normPath === homeHref;
    return normPath.startsWith(normHref);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b transition-all duration-200 backdrop-blur-md",
        scrolled
          ? "border-[#E2E8F0] bg-white/92 shadow-xs dark:border-[#1E293B] dark:bg-[#0B1120]/92"
          : "border-[#E2E8F0]/70 bg-white/85 dark:border-[#1E293B]/70 dark:bg-[#0B1120]/85"
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href={homeHref}
          aria-label="Edugate"
          className="flex shrink-0 items-center gap-2.5"
        >
          <picture>
            <source type="image/webp" srcSet="/assets/mark.webp" />
            <img
              src="/assets/mark.png"
              alt="Edugate"
              width={40}
              height={38}
              className="h-9 w-auto"
            />
          </picture>
          <div className="flex flex-col leading-none">
            <span className="text-xl font-black tracking-tight text-[#F59E0B]" dir="ltr">
              <span className="text-[#16325C] dark:text-[#F8FAFC]">Edu</span>gate
            </span>
            {site.brandTagline && (
              <span className="mt-1 hidden text-[11px] font-medium text-[#64748B] dark:text-slate-400 sm:block">
                {site.brandTagline}
              </span>
            )}
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main navigation">
          {site.nav.map((item) => {
            const active = isNavActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-xl px-3 py-2 text-sm font-semibold whitespace-nowrap transition-colors",
                  active
                    ? "bg-[#EFF6FF] text-[#16325C] dark:bg-[#111C33] dark:text-[#F59E0B]"
                    : item.isAgent
                    ? "text-[#B45309] hover:bg-amber-50/70 dark:text-[#F59E0B] dark:hover:bg-[#111C33]"
                    : "text-[#334155] hover:bg-[#F8FAFC] hover:text-[#1E40AF] dark:text-[#CBD5E1] dark:hover:bg-[#111C33] dark:hover:text-white"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: Language Switcher + Sun/Moon Theme Toggle + CTA */}
        <div className="flex items-center gap-2">
          {/* Language Switcher */}
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLangOpen((o) => !o);
              }}
              aria-label={site.langSwitcherAria}
              aria-expanded={langOpen}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3 text-xs font-bold text-[#16325C] transition-colors hover:border-[#1E40AF]/40 hover:bg-[#F8FAFC] dark:border-[#1E293B] dark:bg-[#111C33] dark:text-[#F8FAFC] dark:hover:border-[#F59E0B]/50 cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-[#64748B] dark:text-slate-400" />
              <span>{site.lang.toUpperCase()}</span>
              <ChevronDown
                className={cn(
                  "h-3 w-3 text-slate-400 transition-transform",
                  langOpen && "rotate-180"
                )}
              />
            </button>
            {langOpen && (
              <div className="absolute end-0 top-full mt-2 w-40 rounded-2xl border border-[#E2E8F0] bg-white p-1.5 shadow-xl dark:border-[#1E293B] dark:bg-[#111C33]">
                {LANGUAGES.map((l) => {
                  const isCurrent = l.code === site.lang;
                  return (
                    <Link
                      key={l.code}
                      href={getLangSwitchHref(l.code)}
                      hrefLang={l.code}
                      lang={l.code}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                        isCurrent
                          ? "bg-[#EFF6FF] font-semibold text-[#16325C] dark:bg-[#0B1120] dark:text-[#F59E0B]"
                          : "text-[#334155] hover:bg-[#F8FAFC] hover:text-[#1E40AF] dark:text-[#CBD5E1] dark:hover:bg-[#0B1120] dark:hover:text-white"
                      )}
                    >
                      <span>{l.label}</span>
                      <span className="text-[11px] font-bold uppercase text-slate-400">
                        {l.shortLabel}
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Seamless Sun/Moon Dark Mode Toggle */}
          <ThemeToggle
            lightLabel={ux.themeToggleLight}
            darkLabel={ux.themeToggleDark}
          />

          {/* Primary Header CTA */}
          <Link
            href={site.headerCta.href}
            className={cn(
              buttonVariants({ variant: "amber", size: "sm" }),
              "hidden sm:inline-flex"
            )}
          >
            {site.headerCta.label}
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={site.menuAria}
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#16325C] transition-colors hover:bg-[#F8FAFC] dark:border-[#1E293B] dark:bg-[#111C33] dark:text-[#F8FAFC] xl:hidden cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-[#E2E8F0] bg-white/95 backdrop-blur-md dark:border-[#1E293B] dark:bg-[#0B1120]/95 xl:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
            {site.nav.map((item) => {
              const active = isNavActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors",
                    active
                      ? "bg-[#EFF6FF] text-[#16325C] dark:bg-[#111C33] dark:text-[#F59E0B]"
                      : item.isAgent
                      ? "text-[#B45309] hover:bg-amber-50/70 dark:text-[#F59E0B] dark:hover:bg-[#111C33]"
                      : "text-[#334155] hover:bg-[#F8FAFC] hover:text-[#1E40AF] dark:text-[#CBD5E1] dark:hover:bg-[#111C33] dark:hover:text-white"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href={site.headerCta.href}
              className={cn(buttonVariants({ variant: "amber", size: "md" }), "mt-2 w-full")}
            >
              {site.headerCta.label}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
