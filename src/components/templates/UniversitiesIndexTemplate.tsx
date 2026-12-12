import { Suspense } from "react";
import { UniversitiesCatalogClient } from "@/components/interactive/UniversitiesCatalogClient";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { getAllUniversityDetails, getUniversitiesIndex } from "@/lib/data";
import { isRtlLang, LangCode } from "@/lib/i18n";
import { parseUsdFromString } from "@/lib/ux-strings";
import { PageHeader } from "./PageHeader";

export function UniversitiesIndexTemplate({ lang }: { lang: LangCode }) {
  const data = getUniversitiesIndex(lang);
  const allDetails = getAllUniversityDetails(lang);
  const rtl = isRtlLang(lang);

  const tuitionBySlug: Record<string, { usd: number; raw: string }> = {};
  for (const [slug, det] of Object.entries(allDetails)) {
    const feeFact = det.sidebar.facts.find((f) => parseUsdFromString(f.value) !== null);
    if (feeFact) {
      const usd = parseUsdFromString(feeFact.value);
      if (usd !== null) {
        tuitionBySlug[slug] = { usd, raw: feeFact.value };
      }
    }
  }

  return (
    <div>
      <PageHeader
        crumbs={data.hero.crumbs}
        title={data.hero.title}
        subtitle={data.hero.subtitle}
        isRtl={rtl}
      />
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense fallback={null}>
            <UniversitiesCatalogClient
              lang={lang}
              data={data}
              tuitionBySlug={tuitionBySlug}
            />
          </Suspense>
        </div>
      </section>
      <CtaBanner data={data.cta} />
    </div>
  );
}
