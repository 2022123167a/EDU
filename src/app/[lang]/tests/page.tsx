import type { Metadata } from "next";
import { TestsIndexTemplate } from "@/components/templates/TestsIndexTemplate";
import { LangCode } from "@/lib/i18n";
import { getTestsIndexMetadata } from "@/lib/page-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return getTestsIndexMetadata(lang as LangCode);
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <TestsIndexTemplate lang={lang as LangCode} />;
}
