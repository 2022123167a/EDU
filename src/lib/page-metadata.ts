import type { Metadata } from "next";
import {
  getAboutData,
  getAgentJoinData,
  getBlogArticle,
  getBlogData,
  getCompareData,
  getContactData,
  getCountriesData,
  getCountryDetail,
  getDegreesData,
  getFaqData,
  getHomeData,
  getMajorsData,
  getProcessData,
  getServicesData,
  getTestDetail,
  getTestsData,
  getUniversitiesIndex,
  getUniversityDetail,
} from "./data";
import { ALL_LANGS, LangCode } from "./i18n";
import { buildPageMetadata } from "./seo";

export function getHomeMetadata(lang: LangCode): Metadata {
  const { meta } = getHomeData(lang);
  return buildPageMetadata({ lang, subpath: "/", ...meta });
}

export function getUniversitiesIndexMetadata(lang: LangCode): Metadata {
  const { meta } = getUniversitiesIndex(lang);
  return buildPageMetadata({ lang, subpath: "/universities/", ...meta });
}

export function getUniversityDetailMetadata(lang: LangCode, slug: string): Metadata {
  const detail = getUniversityDetail(lang, slug);
  if (!detail) return {};
  return buildPageMetadata({
    lang,
    subpath: `/universities/${slug}/`,
    title: detail.meta.title,
    description: detail.meta.description,
    imagePath: detail.photo?.jpg || "/assets/og.jpg",
  });
}

export function getCompareMetadata(lang: LangCode): Metadata {
  const { meta } = getCompareData(lang);
  return buildPageMetadata({ lang, subpath: "/compare/", ...meta });
}

export function getCountriesIndexMetadata(lang: LangCode): Metadata {
  const { meta } = getCountriesData(lang).index;
  return buildPageMetadata({ lang, subpath: "/countries/", ...meta });
}

export function getCountryDetailMetadata(lang: LangCode, slug: string): Metadata {
  const detail = getCountryDetail(lang, slug);
  if (!detail) return {};
  return buildPageMetadata({
    lang,
    subpath: `/countries/${slug}/`,
    ...detail.meta,
  });
}

export function getMajorsMetadata(lang: LangCode): Metadata {
  const { meta } = getMajorsData(lang);
  return buildPageMetadata({ lang, subpath: "/majors/", ...meta });
}

export function getDegreesMetadata(lang: LangCode): Metadata {
  const { meta } = getDegreesData(lang);
  return buildPageMetadata({ lang, subpath: "/degrees/", ...meta });
}

export function getTestsIndexMetadata(lang: LangCode): Metadata {
  const { meta } = getTestsData(lang).index;
  return buildPageMetadata({ lang, subpath: "/tests/", ...meta });
}

export function getTestDetailMetadata(lang: LangCode, slug: string): Metadata {
  const detail = getTestDetail(lang, slug);
  if (!detail) return {};
  return buildPageMetadata({
    lang,
    subpath: `/tests/${slug}/`,
    ...detail.meta,
  });
}

export function getServicesMetadata(lang: LangCode): Metadata {
  const { meta } = getServicesData(lang);
  return buildPageMetadata({ lang, subpath: "/services/", ...meta });
}

export function getProcessMetadata(lang: LangCode): Metadata {
  const { meta } = getProcessData(lang);
  return buildPageMetadata({ lang, subpath: "/process/", ...meta });
}

export function getBlogIndexMetadata(lang: LangCode): Metadata {
  const { meta } = getBlogData(lang).index;
  return buildPageMetadata({ lang, subpath: "/blog/", ...meta });
}

export function getBlogArticleMetadata(lang: LangCode, slug: string): Metadata {
  const art = getBlogArticle(lang, slug);
  if (!art) return {};
  const availableLangs = ALL_LANGS.filter((l) => Boolean(getBlogArticle(l, slug)));
  return buildPageMetadata({
    lang,
    subpath: `/blog/${slug}/`,
    ...art.meta,
    ogType: "article",
    availableLangs,
  });
}

export function getFaqMetadata(lang: LangCode): Metadata {
  const { meta } = getFaqData(lang);
  return buildPageMetadata({ lang, subpath: "/faq/", ...meta });
}

export function getAboutMetadata(lang: LangCode): Metadata {
  const { meta } = getAboutData(lang);
  return buildPageMetadata({ lang, subpath: "/about/", ...meta });
}

export function getContactMetadata(lang: LangCode): Metadata {
  const { meta } = getContactData(lang);
  return buildPageMetadata({ lang, subpath: "/contact/", ...meta });
}

export function getAgentJoinMetadata(lang: LangCode): Metadata {
  const { meta } = getAgentJoinData(lang);
  return buildPageMetadata({ lang, subpath: "/agent-join/", ...meta });
}
