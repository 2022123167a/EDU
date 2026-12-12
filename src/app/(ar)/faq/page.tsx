import type { Metadata } from "next";
import { FaqTemplate } from "@/components/templates/FaqTemplate";
import { getFaqMetadata } from "@/lib/page-metadata";

export function generateMetadata(): Metadata {
  return getFaqMetadata("ar");
}

export default function Page() {
  return <FaqTemplate lang="ar" />;
}
