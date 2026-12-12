import type { Metadata } from "next";
import { BlogIndexTemplate } from "@/components/templates/BlogIndexTemplate";
import { LangCode } from "@/lib/i18n";
import { getBlogIndexMetadata } from "@/lib/page-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return getBlogIndexMetadata(lang as LangCode);
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <BlogIndexTemplate lang={lang as LangCode} />;
}
