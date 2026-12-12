import type { Metadata } from "next";
import { CompareTemplate } from "@/components/templates/CompareTemplate";
import { getCompareMetadata } from "@/lib/page-metadata";

export function generateMetadata(): Metadata {
  return getCompareMetadata("ar");
}

export default function Page() {
  return <CompareTemplate lang="ar" />;
}
