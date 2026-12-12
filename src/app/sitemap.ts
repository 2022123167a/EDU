import type { MetadataRoute } from "next";
import {
  getBlogSlugs,
  getCountrySlugs,
  getTestSlugs,
  getUniversitySlugs,
} from "@/lib/data";
import { ALL_LANGS, buildLangPath, LangCode } from "@/lib/i18n";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

const STATIC_SUBPATHS = [
  "/",
  "/universities/",
  "/compare/",
  "/countries/",
  "/majors/",
  "/degrees/",
  "/tests/",
  "/services/",
  "/process/",
  "/blog/",
  "/faq/",
  "/about/",
  "/contact/",
  "/agent-join/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  // subpath -> languages in which that page really exists
  const pages = new Map<string, LangCode[]>();
  const add = (subpath: string, lang: LangCode) => {
    const list = pages.get(subpath) ?? [];
    list.push(lang);
    pages.set(subpath, list);
  };

  for (const lang of ALL_LANGS) {
    for (const sp of STATIC_SUBPATHS) add(sp, lang);
    for (const s of getUniversitySlugs(lang)) add(`/universities/${s}/`, lang);
    for (const s of getCountrySlugs(lang)) add(`/countries/${s}/`, lang);
    for (const s of getTestSlugs(lang)) add(`/tests/${s}/`, lang);
    for (const s of getBlogSlugs(lang)) add(`/blog/${s}/`, lang);
  }

  const entries: MetadataRoute.Sitemap = [];
  for (const [subpath, langs] of pages) {
    const languages: Record<string, string> = {};
    for (const l of langs) languages[l] = `${SITE_URL}${buildLangPath(l, subpath)}`;
    if (langs.includes("ar")) {
      languages["x-default"] = `${SITE_URL}${buildLangPath("ar", subpath)}`;
    }
    for (const l of langs) {
      entries.push({
        url: `${SITE_URL}${buildLangPath(l, subpath)}`,
        changeFrequency: subpath === "/" ? "weekly" : "monthly",
        priority: subpath === "/" ? 1 : subpath.split("/").length <= 3 ? 0.8 : 0.6,
        alternates: { languages },
      });
    }
  }
  return entries;
}
