import type { Metadata } from "next";
import { DegreesTemplate } from "@/components/templates/DegreesTemplate";
import { getDegreesMetadata } from "@/lib/page-metadata";

export function generateMetadata(): Metadata {
  return getDegreesMetadata("ar");
}

export default function Page() {
  return <DegreesTemplate lang="ar" />;
}
