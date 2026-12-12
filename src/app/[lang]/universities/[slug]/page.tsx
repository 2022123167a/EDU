import type { Metadata } from "next";
import { UniversityDetailTemplate } from "@/components/templates/UniversityDetailTemplate";
import { getUniversitySlugs } from "@/lib/data";
import { LangCode } from "@/lib/i18n";
import { getUniversityDetailMetadata } from "@/lib/page-metadata";

export const dynamicParams = false;

export async function generateStaticParams({
  params,
}: {
  params: { lang: string };
}) {
  return getUniversitySlugs(params.lang as LangCode).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  return getUniversityDetailMetadata(lang as LangCode, slug);
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  return <UniversityDetailTemplate lang={lang as LangCode} slug={slug} />;
}
