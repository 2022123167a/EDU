import type { Metadata } from "next";
import { CountriesIndexTemplate } from "@/components/templates/CountriesIndexTemplate";
import { getCountriesIndexMetadata } from "@/lib/page-metadata";

export function generateMetadata(): Metadata {
  return getCountriesIndexMetadata("ar");
}

export default function Page() {
  return <CountriesIndexTemplate lang="ar" />;
}
