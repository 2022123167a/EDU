import type { Metadata } from "next";
import { UniversitiesIndexTemplate } from "@/components/templates/UniversitiesIndexTemplate";
import { LangCode } from "@/lib/i18n";
import { getUniversitiesIndexMetadata } from "@/lib/page-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return getUniversitiesIndexMetadata(lang as LangCode);
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <UniversitiesIndexTemplate lang={lang as LangCode} />;
}
