import type { ReactNode } from "react";
import type { Viewport } from "next";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { cairo, ibmPlexArabic, plusJakarta } from "@/lib/fonts";
import { getLangMeta, isValidLang, NON_DEFAULT_LANGS } from "@/lib/i18n";
import "../globals.css";

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

export const dynamicParams = false;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#16325C" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1120" },
  ],
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return NON_DEFAULT_LANGS.map((lang) => ({ lang }));
}

export default async function LangRootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLang(lang) || lang === "ar") {
    notFound();
  }
  const meta = getLangMeta(lang);

  return (
    <html
      lang={meta.code}
      dir={meta.dir}
      suppressHydrationWarning
      className={`${ibmPlexArabic.variable} ${cairo.variable} ${plusJakarta.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        <SiteShell lang={meta.code}>{children}</SiteShell>
      </body>
    </html>
  );
}
