import type { Metadata } from "next";
import { TestDetailTemplate } from "@/components/templates/TestDetailTemplate";
import { getTestSlugs } from "@/lib/data";
import { LangCode } from "@/lib/i18n";
import { getTestDetailMetadata } from "@/lib/page-metadata";

export const dynamicParams = false;

export async function generateStaticParams({
  params,
}: {
  params: { lang: string };
}) {
  return getTestSlugs(params.lang as LangCode).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  return getTestDetailMetadata(lang as LangCode, slug);
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  return <TestDetailTemplate lang={lang as LangCode} slug={slug} />;
}
