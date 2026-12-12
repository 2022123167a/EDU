import type { Metadata } from "next";
import { FaqTemplate } from "@/components/templates/FaqTemplate";
import { LangCode } from "@/lib/i18n";
import { getFaqMetadata } from "@/lib/page-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return getFaqMetadata(lang as LangCode);
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <FaqTemplate lang={lang as LangCode} />;
}
