import type { Metadata } from "next";
import { AboutTemplate } from "@/components/templates/AboutTemplate";
import { getAboutMetadata } from "@/lib/page-metadata";

export function generateMetadata(): Metadata {
  return getAboutMetadata("ar");
}

export default function Page() {
  return <AboutTemplate lang="ar" />;
}
