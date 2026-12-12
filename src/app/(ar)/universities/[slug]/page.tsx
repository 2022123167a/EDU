import type { Metadata } from "next";
import { UniversityDetailTemplate } from "@/components/templates/UniversityDetailTemplate";
import { getUniversitySlugs } from "@/lib/data";
import { getUniversityDetailMetadata } from "@/lib/page-metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return getUniversitySlugs("ar").map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return getUniversityDetailMetadata("ar", slug);
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <UniversityDetailTemplate lang="ar" slug={slug} />;
}
