import {
  Award,
  Building2,
  FileCheck2,
  GraduationCap,
  HeartPulse,
  Home,
  MessageCircle,
  Plane,
  Search,
  Send,
  ShieldCheck,
} from "lucide-react";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { PackagesGrid } from "@/components/shared/PackagesGrid";
import { getServicesData } from "@/lib/data";
import { isRtlLang, LangCode } from "@/lib/i18n";
import { PageHeader } from "./PageHeader";

const SERVICE_ICONS = [
  GraduationCap,
  Search,
  FileCheck2,
  Send,
  Award,
  Plane,
  Home,
  Building2,
  HeartPulse,
  ShieldCheck,
  MessageCircle,
];

export function ServicesTemplate({ lang }: { lang: LangCode }) {
  const data = getServicesData(lang);
  let iconIdx = 0;

  return (
    <div>
      <PageHeader
        crumbs={data.hero.crumbs}
        title={data.hero.title}
        subtitle={data.hero.subtitle}
        isRtl={isRtlLang(lang)}
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
          {data.groups.map((grp, gi) => (
            <div key={gi}>
              <h2 className="mb-6 border-b border-[#E2E8F0] dark:border-[#1E293B] pb-2.5 text-2xl font-extrabold text-[#16325C]">
                {grp.title}
              </h2>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {grp.items.map((svc, si) => {
                  const Icon = SERVICE_ICONS[iconIdx++ % SERVICE_ICONS.length];
                  return (
                    <div
                      key={si}
                      className="rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111C33] p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#16325C] text-amber-400">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="mt-4 text-lg font-extrabold text-[#16325C]">
                        {svc.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                        {svc.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {data.packages && <PackagesGrid data={data.packages} lang={lang} />}
      <CtaBanner data={data.cta} />
    </div>
  );
}
