import type { Metadata } from "next";
import { CountriesIndexTemplate } from "@/components/templates/CountriesIndexTemplate";
import { LangCode } from "@/lib/i18n";
import { getCountriesIndexMetadata } from "@/lib/page-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return getCountriesIndexMetadata(lang as LangCode);
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <CountriesIndexTemplate lang={lang as LangCode} />;
}
