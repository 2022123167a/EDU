import type { Metadata } from "next";
import { TestsIndexTemplate } from "@/components/templates/TestsIndexTemplate";
import { getTestsIndexMetadata } from "@/lib/page-metadata";

export function generateMetadata(): Metadata {
  return getTestsIndexMetadata("ar");
}

export default function Page() {
  return <TestsIndexTemplate lang="ar" />;
}
