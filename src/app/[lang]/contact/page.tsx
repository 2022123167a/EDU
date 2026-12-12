import type { Metadata } from "next";
import { ContactTemplate } from "@/components/templates/ContactTemplate";
import { LangCode } from "@/lib/i18n";
import { getContactMetadata } from "@/lib/page-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return getContactMetadata(lang as LangCode);
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <ContactTemplate lang={lang as LangCode} />;
}
