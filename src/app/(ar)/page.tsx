import type { Metadata } from "next";
import { HomeTemplate } from "@/components/templates/HomeTemplate";
import { getHomeMetadata } from "@/lib/page-metadata";

export function generateMetadata(): Metadata {
  return getHomeMetadata("ar");
}

export default function Page() {
  return <HomeTemplate lang="ar" />;
}
