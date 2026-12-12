import type { Metadata } from "next";
import Link from "next/link";
import { cairo, ibmPlexArabic, plusJakarta } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 | Edugate",
  robots: { index: false, follow: true },
  icons: { icon: "/assets/favicon.png" },
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

const LINKS = [
  { href: "/", label: "الرئيسية", dir: "rtl" as const },
  { href: "/universities/", label: "دليل الجامعات", dir: "rtl" as const },
  { href: "/en/", label: "Home (English)", dir: "ltr" as const },
  { href: "/en/universities/", label: "Universities", dir: "ltr" as const },
];

export default function GlobalNotFound() {
  return (
    <html
      lang="ar"
      suppressHydrationWarning
      className={`${ibmPlexArabic.variable} ${cairo.variable} ${plusJakarta.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body
        style={{ fontFamily: "var(--font-arabic-body), var(--font-latin), system-ui, sans-serif" }}
        className="min-h-screen bg-[#F8FAFC] text-[#334155] dark:bg-[#0B1120] dark:text-[#CBD5E1]"
      >
        <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/logo-full.png" alt="Edugate" width={160} className="mb-8 h-auto w-40" />
          <span className="rounded-full bg-amber-50 px-4 py-1 text-sm font-bold text-[#B45309] dark:bg-amber-950/50 dark:text-[#FCD34D]">
            404
          </span>
          <h1 dir="rtl" className="mt-4 text-3xl font-extrabold text-[#16325C] dark:text-[#F8FAFC]">
            الصفحة غير موجودة
          </h1>
          <p dir="rtl" className="mt-2 text-base">
            الرابط الذي تبحث عنه غير متاح. يمكنك العودة للصفحة الرئيسية أو تصفح دليل الجامعات.
          </p>
          <p dir="ltr" className="mt-4 text-base">
            Page not found. The link may be broken or the page may have moved.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {LINKS.map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                dir={l.dir}
                className={
                  i === 0
                    ? "inline-flex h-11 items-center rounded-xl bg-[#F59E0B] px-5 text-sm font-semibold text-[#0F172A] shadow-sm hover:bg-[#D97706] hover:text-white"
                    : "inline-flex h-11 items-center rounded-xl border border-[#E2E8F0] bg-white px-5 text-sm font-semibold text-[#16325C] hover:border-[#1E40AF] dark:border-[#1E293B] dark:bg-[#111C33] dark:text-[#F8FAFC]"
                }
              >
                {l.label}
              </Link>
            ))}
          </div>
        </main>
      </body>
    </html>
  );
}
