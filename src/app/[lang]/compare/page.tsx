import type { Metadata } from "next";
import { CompareTemplate } from "@/components/templates/CompareTemplate";
import { LangCode } from "@/lib/i18n";
import { getCompareMetadata } from "@/lib/page-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return getCompareMetadata(lang as LangCode);
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <CompareTemplate lang={lang as LangCode} />;
}
