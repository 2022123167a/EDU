import type { Metadata } from "next";
import { ServicesTemplate } from "@/components/templates/ServicesTemplate";
import { getServicesMetadata } from "@/lib/page-metadata";

export function generateMetadata(): Metadata {
  return getServicesMetadata("ar");
}

export default function Page() {
  return <ServicesTemplate lang="ar" />;
}
