import { MajorsClient } from "@/components/interactive/MajorsClient";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { getMajorsData } from "@/lib/data";
import { isRtlLang, LangCode } from "@/lib/i18n";
import { PageHeader } from "./PageHeader";

export function MajorsTemplate({ lang }: { lang: LangCode }) {
  const data = getMajorsData(lang);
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
          <MajorsClient lang={lang} data={data} />
        </div>
      </section>
      <CtaBanner data={data.cta} />
    </div>
  );
}
