import type { Metadata } from "next";
import { ProcessTemplate } from "@/components/templates/ProcessTemplate";
import { LangCode } from "@/lib/i18n";
import { getProcessMetadata } from "@/lib/page-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return getProcessMetadata(lang as LangCode);
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <ProcessTemplate lang={lang as LangCode} />;
}
