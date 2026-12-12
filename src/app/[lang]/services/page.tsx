import type { Metadata } from "next";
import { ServicesTemplate } from "@/components/templates/ServicesTemplate";
import { LangCode } from "@/lib/i18n";
import { getServicesMetadata } from "@/lib/page-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return getServicesMetadata(lang as LangCode);
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <ServicesTemplate lang={lang as LangCode} />;
}
