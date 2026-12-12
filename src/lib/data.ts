import fs from "fs";
import path from "path";
import { LangCode } from "./i18n";
import type {
  AboutData,
  AgentJoinData,
  BlogArticleData,
  BlogData,
  CompareData,
  ContactData,
  CountriesData,
  CountryDetailData,
  DegreesData,
  FaqData,
  HomeData,
  MajorsData,
  ProcessData,
  ServicesData,
  SiteData,
  TestDetailData,
  TestsData,
  UniversitiesIndexData,
  UniversityCardItem,
  UniversityDetailData,
} from "./types";

const DATA_ROOT = path.join(process.cwd(), "data");
const cache = new Map<string, unknown>();

function loadJson<T>(lang: LangCode, file: string): T {
  const key = `${lang}/${file}`;
  if (cache.has(key)) {
    return cache.get(key) as T;
  }
  const fullPath = path.join(DATA_ROOT, lang, file);
  const parsed = JSON.parse(fs.readFileSync(fullPath, "utf8")) as T;
  cache.set(key, parsed);
  return parsed;
}

export function getSiteData(lang: LangCode): SiteData {
  return loadJson<SiteData>(lang, "site.json");
}

export function getHomeData(lang: LangCode): HomeData {
  return loadJson<HomeData>(lang, "home.json");
}

export function getUniversitiesIndex(lang: LangCode): UniversitiesIndexData {
  return loadJson<UniversitiesIndexData>(lang, "universities-index.json");
}

export function getUniversityCardMap(lang: LangCode): Map<string, UniversityCardItem> {
  const key = `${lang}/__uniCardMap`;
  if (cache.has(key)) return cache.get(key) as Map<string, UniversityCardItem>;
  const idx = getUniversitiesIndex(lang);
  const map = new Map<string, UniversityCardItem>();
  for (const item of idx.items) map.set(item.slug, item);
  cache.set(key, map);
  return map;
}

export function getAllUniversityDetails(lang: LangCode): Record<string, UniversityDetailData> {
  return loadJson<Record<string, UniversityDetailData>>(lang, "universities-details.json");
}

export function getUniversitySlugs(lang: LangCode): string[] {
  return Object.keys(getAllUniversityDetails(lang));
}

export function getUniversityDetail(lang: LangCode, slug: string): UniversityDetailData | null {
  return getAllUniversityDetails(lang)[slug] || null;
}

export function getCompareData(lang: LangCode): CompareData {
  return loadJson<CompareData>(lang, "compare.json");
}

export function getCountriesData(lang: LangCode): CountriesData {
  return loadJson<CountriesData>(lang, "countries.json");
}

export function getCountrySlugs(lang: LangCode): string[] {
  return Object.keys(getCountriesData(lang).details);
}

export function getCountryDetail(lang: LangCode, slug: string): CountryDetailData | null {
  return getCountriesData(lang).details[slug] || null;
}

export function getMajorsData(lang: LangCode): MajorsData {
  return loadJson<MajorsData>(lang, "majors.json");
}

export function getDegreesData(lang: LangCode): DegreesData {
  return loadJson<DegreesData>(lang, "degrees.json");
}

export function getTestsData(lang: LangCode): TestsData {
  return loadJson<TestsData>(lang, "tests.json");
}

export function getTestSlugs(lang: LangCode): string[] {
  return Object.keys(getTestsData(lang).details);
}

export function getTestDetail(lang: LangCode, slug: string): TestDetailData | null {
  return getTestsData(lang).details[slug] || null;
}

export function getServicesData(lang: LangCode): ServicesData {
  return loadJson<ServicesData>(lang, "services.json");
}

export function getProcessData(lang: LangCode): ProcessData {
  return loadJson<ProcessData>(lang, "process.json");
}

export function getBlogData(lang: LangCode): BlogData {
  return loadJson<BlogData>(lang, "blog.json");
}

export function getBlogSlugs(lang: LangCode): string[] {
  return Object.keys(getBlogData(lang).articles);
}

export function getBlogArticle(lang: LangCode, slug: string): BlogArticleData | null {
  return getBlogData(lang).articles[slug] || null;
}

export function getFaqData(lang: LangCode): FaqData {
  return loadJson<FaqData>(lang, "faq.json");
}

export function getAboutData(lang: LangCode): AboutData {
  return loadJson<AboutData>(lang, "about.json");
}

export function getContactData(lang: LangCode): ContactData {
  return loadJson<ContactData>(lang, "contact.json");
}

export function getAgentJoinData(lang: LangCode): AgentJoinData {
  return loadJson<AgentJoinData>(lang, "agent-join.json");
}
