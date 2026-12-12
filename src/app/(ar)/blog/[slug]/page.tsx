import type { Metadata } from "next";
import { BlogArticleTemplate } from "@/components/templates/BlogArticleTemplate";
import { getBlogSlugs } from "@/lib/data";
import { getBlogArticleMetadata } from "@/lib/page-metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return getBlogSlugs("ar").map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return getBlogArticleMetadata("ar", slug);
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <BlogArticleTemplate lang="ar" slug={slug} />;
}
