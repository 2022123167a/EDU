import type { Metadata } from "next";
import { BlogArticleTemplate } from "@/components/templates/BlogArticleTemplate";
import { getBlogSlugs } from "@/lib/data";
import { LangCode } from "@/lib/i18n";
import { getBlogArticleMetadata } from "@/lib/page-metadata";

export const dynamicParams = false;

export async function generateStaticParams({
  params,
}: {
  params: { lang: string };
}) {
  return getBlogSlugs(params.lang as LangCode).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  return getBlogArticleMetadata(lang as LangCode, slug);
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  return <BlogArticleTemplate lang={lang as LangCode} slug={slug} />;
}
