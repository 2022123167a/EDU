import type { Metadata } from "next";
import { AgentJoinTemplate } from "@/components/templates/AgentJoinTemplate";
import { LangCode } from "@/lib/i18n";
import { getAgentJoinMetadata } from "@/lib/page-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return getAgentJoinMetadata(lang as LangCode);
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <AgentJoinTemplate lang={lang as LangCode} />;
}
