import type { ReactNode } from "react";
import { getHomeData, getSiteData } from "@/lib/data";
import { LangCode } from "@/lib/i18n";
import { SITE_URL } from "@/lib/seo";
import { FloatingActions } from "./FloatingActions";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

interface SiteShellProps {
  lang: LangCode;
  children: ReactNode;
}

export function SiteShell({ lang, children }: SiteShellProps) {
  const site = getSiteData(lang);
  const home = getHomeData(lang);

  // Only real values already present in the extracted site data (WhatsApp number, Facebook page)
  const phone = site.whatsappFloat.href.match(/wa\.me\/(\d+)/)?.[1];
  const facebook = JSON.stringify(site).match(/https:\/\/www\.facebook\.com\/[^"\\]+/)?.[0];
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": ["Organization", "EducationalOrganization"],
    name: "Edugate Educational Services",
    url: SITE_URL,
    logo: `${SITE_URL}/assets/logo-full.png`,
    ...(facebook ? { sameAs: [facebook] } : {}),
    ...(phone
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            telephone: `+${phone}`,
            contactType: "customer service",
            availableLanguage: ["ar", "en", "fa", "ru", "tk", "uz"],
          },
        }
      : {}),
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#334155] dark:bg-[#0B1120] dark:text-[#CBD5E1]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <SiteHeader site={site} />
      <main className="flex-1 pb-24 sm:pb-0">{children}</main>
      <SiteFooter site={site} />
      <FloatingActions site={site} progressCard={home.hero.progressCard} />
    </div>
  );
}
