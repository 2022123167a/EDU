import type { Metadata } from "next";
import { CountryDetailTemplate } from "@/components/templates/CountryDetailTemplate";
import { getCountrySlugs } from "@/lib/data";
import { getCountryDetailMetadata } from "@/lib/page-metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return getCountrySlugs("ar").map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return getCountryDetailMetadata("ar", slug);
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <CountryDetailTemplate lang="ar" slug={slug} />;
}
