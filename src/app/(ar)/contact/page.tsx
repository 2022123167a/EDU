import type { Metadata } from "next";
import { ContactTemplate } from "@/components/templates/ContactTemplate";
import { getContactMetadata } from "@/lib/page-metadata";

export function generateMetadata(): Metadata {
  return getContactMetadata("ar");
}

export default function Page() {
  return <ContactTemplate lang="ar" />;
}
