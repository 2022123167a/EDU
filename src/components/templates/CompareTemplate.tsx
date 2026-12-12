import { Suspense } from "react";
import { CompareClient } from "@/components/interactive/CompareClient";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { getCompareData } from "@/lib/data";
import { isRtlLang, LangCode } from "@/lib/i18n";
import { PageHeader } from "./PageHeader";

export function CompareTemplate({ lang }: { lang: LangCode }) {
  const data = getCompareData(lang);
  return (
    <div>
      <PageHeader
        crumbs={data.hero.crumbs}
        title={data.hero.title}
        subtitle={data.hero.subtitle}
        isRtl={isRtlLang(lang)}
      />
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense fallback={null}>
            <CompareClient lang={lang} data={data} />
          </Suspense>
        </div>
      </section>
      <CtaBanner data={data.cta} />
    </div>
  );
}
