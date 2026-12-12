import type { Metadata } from "next";
import { ALL_LANGS, buildLangPath, getLangMeta, LangCode } from "./i18n";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://edugatestudy.com").replace(/\/$/, "");
export const ALLOW_INDEX = process.env.NEXT_PUBLIC_ALLOW_INDEX !== "false";

interface BuildSeoOptions {
  lang: LangCode;
  subpath: string; // e.g. "/", "/universities/", "/blog/what-is-yos/"
  title: string;
  description: string;
  availableLangs?: LangCode[];
  ogType?: "website" | "article";
  imagePath?: string;
}

export function buildPageMetadata({
  lang,
  subpath,
  title,
  description,
  availableLangs = ALL_LANGS,
  ogType = "website",
  imagePath = "/assets/og.jpg",
}: BuildSeoOptions): Metadata {
  const meta = getLangMeta(lang);
  const canonicalPath = buildLangPath(lang, subpath);
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;

  const languages: Record<string, string> = {};
  for (const code of availableLangs) {
    languages[code] = `${SITE_URL}${buildLangPath(code, subpath)}`;
  }
  if (availableLangs.includes("ar")) {
    languages["x-default"] = `${SITE_URL}${buildLangPath("ar", subpath)}`;
  }

  const imageUrl = imagePath.startsWith("http") ? imagePath : `${SITE_URL}${imagePath}`;

  return {
    title,
    description,
    robots: ALLOW_INDEX
      ? { index: true, follow: true }
      : { index: false, follow: false },
    alternates: {
      canonical: canonicalUrl,
      languages,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Edugate Educational Services",
      locale: meta.ogLocale,
      type: ogType,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    icons: {
      icon: "/assets/favicon.png",
      apple: "/assets/icon-192.png",
    },
    manifest: "/assets/manifest.webmanifest",
  };
}
