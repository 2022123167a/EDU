import type { Metadata } from "next";
import { MajorsTemplate } from "@/components/templates/MajorsTemplate";
import { getMajorsMetadata } from "@/lib/page-metadata";

export function generateMetadata(): Metadata {
  return getMajorsMetadata("ar");
}

export default function Page() {
  return <MajorsTemplate lang="ar" />;
}
