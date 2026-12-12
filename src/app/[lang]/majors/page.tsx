import type { Metadata } from "next";
import { MajorsTemplate } from "@/components/templates/MajorsTemplate";
import { LangCode } from "@/lib/i18n";
import { getMajorsMetadata } from "@/lib/page-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return getMajorsMetadata(lang as LangCode);
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <MajorsTemplate lang={lang as LangCode} />;
}
