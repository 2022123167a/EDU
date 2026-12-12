import type { Metadata } from "next";
import { TestDetailTemplate } from "@/components/templates/TestDetailTemplate";
import { getTestSlugs } from "@/lib/data";
import { getTestDetailMetadata } from "@/lib/page-metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return getTestSlugs("ar").map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return getTestDetailMetadata("ar", slug);
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <TestDetailTemplate lang="ar" slug={slug} />;
}
