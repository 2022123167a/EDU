import type { Metadata } from "next";
import { DegreesTemplate } from "@/components/templates/DegreesTemplate";
import { LangCode } from "@/lib/i18n";
import { getDegreesMetadata } from "@/lib/page-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return getDegreesMetadata(lang as LangCode);
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <DegreesTemplate lang={lang as LangCode} />;
}
