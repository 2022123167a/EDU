#!/usr/bin/env node
const fs = require("fs");
const path = require("path");

const APP_DIR = path.resolve(__dirname, "..", "src", "app");

function write(relPath, content) {
  const full = path.join(APP_DIR, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, "utf8");
}

const staticRoutes = [
  { seg: "", template: "HomeTemplate", metaFn: "getHomeMetadata" },
  { seg: "universities", template: "UniversitiesIndexTemplate", metaFn: "getUniversitiesIndexMetadata" },
  { seg: "compare", template: "CompareTemplate", metaFn: "getCompareMetadata" },
  { seg: "countries", template: "CountriesIndexTemplate", metaFn: "getCountriesIndexMetadata" },
  { seg: "majors", template: "MajorsTemplate", metaFn: "getMajorsMetadata" },
  { seg: "degrees", template: "DegreesTemplate", metaFn: "getDegreesMetadata" },
  { seg: "tests", template: "TestsIndexTemplate", metaFn: "getTestsIndexMetadata" },
  { seg: "services", template: "ServicesTemplate", metaFn: "getServicesMetadata" },
  { seg: "process", template: "ProcessTemplate", metaFn: "getProcessMetadata" },
  { seg: "blog", template: "BlogIndexTemplate", metaFn: "getBlogIndexMetadata" },
  { seg: "faq", template: "FaqTemplate", metaFn: "getFaqMetadata" },
  { seg: "about", template: "AboutTemplate", metaFn: "getAboutMetadata" },
  { seg: "contact", template: "ContactTemplate", metaFn: "getContactMetadata" },
  { seg: "agent-join", template: "AgentJoinTemplate", metaFn: "getAgentJoinMetadata" },
];

for (const r of staticRoutes) {
  const arPath = r.seg ? `(ar)/${r.seg}/page.tsx` : `(ar)/page.tsx`;
  write(
    arPath,
    `import type { Metadata } from "next";
import { ${r.template} } from "@/components/templates/${r.template}";
import { ${r.metaFn} } from "@/lib/page-metadata";

export function generateMetadata(): Metadata {
  return ${r.metaFn}("ar");
}

export default function Page() {
  return <${r.template} lang="ar" />;
}
`
  );

  const langPath = r.seg ? `[lang]/${r.seg}/page.tsx` : `[lang]/page.tsx`;
  write(
    langPath,
    `import type { Metadata } from "next";
import { ${r.template} } from "@/components/templates/${r.template}";
import { LangCode } from "@/lib/i18n";
import { ${r.metaFn} } from "@/lib/page-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return ${r.metaFn}(lang as LangCode);
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <${r.template} lang={lang as LangCode} />;
}
`
  );
}

const dynamicRoutes = [
  {
    seg: "universities/[slug]",
    template: "UniversityDetailTemplate",
    metaFn: "getUniversityDetailMetadata",
    slugsFn: "getUniversitySlugs",
  },
  {
    seg: "countries/[slug]",
    template: "CountryDetailTemplate",
    metaFn: "getCountryDetailMetadata",
    slugsFn: "getCountrySlugs",
  },
  {
    seg: "tests/[slug]",
    template: "TestDetailTemplate",
    metaFn: "getTestDetailMetadata",
    slugsFn: "getTestSlugs",
  },
  {
    seg: "blog/[slug]",
    template: "BlogArticleTemplate",
    metaFn: "getBlogArticleMetadata",
    slugsFn: "getBlogSlugs",
  },
];

for (const r of dynamicRoutes) {
  write(
    `(ar)/${r.seg}/page.tsx`,
    `import type { Metadata } from "next";
import { ${r.template} } from "@/components/templates/${r.template}";
import { ${r.slugsFn} } from "@/lib/data";
import { ${r.metaFn} } from "@/lib/page-metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return ${r.slugsFn}("ar").map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return ${r.metaFn}("ar", slug);
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <${r.template} lang="ar" slug={slug} />;
}
`
  );

  write(
    `[lang]/${r.seg}/page.tsx`,
    `import type { Metadata } from "next";
import { ${r.template} } from "@/components/templates/${r.template}";
import { ${r.slugsFn} } from "@/lib/data";
import { LangCode } from "@/lib/i18n";
import { ${r.metaFn} } from "@/lib/page-metadata";

export const dynamicParams = false;

export async function generateStaticParams({
  params,
}: {
  params: { lang: string };
}) {
  return ${r.slugsFn}(params.lang as LangCode).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  return ${r.metaFn}(lang as LangCode, slug);
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  return <${r.template} lang={lang as LangCode} slug={slug} />;
}
`
  );
}

console.log("Scaffolded all 36 App Router route files cleanly.");
