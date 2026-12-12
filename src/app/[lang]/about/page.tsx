import type { Metadata } from "next";
import { AboutTemplate } from "@/components/templates/AboutTemplate";
import { LangCode } from "@/lib/i18n";
import { getAboutMetadata } from "@/lib/page-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return getAboutMetadata(lang as LangCode);
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <AboutTemplate lang={lang as LangCode} />;
}
