import type { Metadata } from "next";
import { ProcessTemplate } from "@/components/templates/ProcessTemplate";
import { getProcessMetadata } from "@/lib/page-metadata";

export function generateMetadata(): Metadata {
  return getProcessMetadata("ar");
}

export default function Page() {
  return <ProcessTemplate lang="ar" />;
}
