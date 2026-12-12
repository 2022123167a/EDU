import type { Metadata } from "next";
import { CountryDetailTemplate } from "@/components/templates/CountryDetailTemplate";
import { getCountrySlugs } from "@/lib/data";
import { LangCode } from "@/lib/i18n";
import { getCountryDetailMetadata } from "@/lib/page-metadata";

export const dynamicParams = false;

export async function generateStaticParams({
  params,
}: {
  params: { lang: string };
}) {
  return getCountrySlugs(params.lang as LangCode).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  return getCountryDetailMetadata(lang as LangCode, slug);
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  return <CountryDetailTemplate lang={lang as LangCode} slug={slug} />;
}
