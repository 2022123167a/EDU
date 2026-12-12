import type { Metadata } from "next";
import { UniversitiesIndexTemplate } from "@/components/templates/UniversitiesIndexTemplate";
import { getUniversitiesIndexMetadata } from "@/lib/page-metadata";

export function generateMetadata(): Metadata {
  return getUniversitiesIndexMetadata("ar");
}

export default function Page() {
  return <UniversitiesIndexTemplate lang="ar" />;
}
