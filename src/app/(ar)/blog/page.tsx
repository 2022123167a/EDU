import type { Metadata } from "next";
import { BlogIndexTemplate } from "@/components/templates/BlogIndexTemplate";
import { getBlogIndexMetadata } from "@/lib/page-metadata";

export function generateMetadata(): Metadata {
  return getBlogIndexMetadata("ar");
}

export default function Page() {
  return <BlogIndexTemplate lang="ar" />;
}
