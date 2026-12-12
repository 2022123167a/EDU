import type { Metadata } from "next";
import { HomeTemplate } from "@/components/templates/HomeTemplate";
import { LangCode } from "@/lib/i18n";
import { getHomeMetadata } from "@/lib/page-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return getHomeMetadata(lang as LangCode);
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <HomeTemplate lang={lang as LangCode} />;
}
