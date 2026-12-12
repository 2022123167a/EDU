import type { Metadata } from "next";
import { AgentJoinTemplate } from "@/components/templates/AgentJoinTemplate";
import { getAgentJoinMetadata } from "@/lib/page-metadata";

export function generateMetadata(): Metadata {
  return getAgentJoinMetadata("ar");
}

export default function Page() {
  return <AgentJoinTemplate lang="ar" />;
}
