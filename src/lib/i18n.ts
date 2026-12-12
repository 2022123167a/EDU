export type LangCode = "ar" | "en" | "fa" | "ru" | "tk" | "uz";
export type NonDefaultLang = Exclude<LangCode, "ar">;

export interface LangMeta {
  code: LangCode;
  dir: "rtl" | "ltr";
  prefix: string;
  label: string;
  shortLabel: string;
  ogLocale: string;
}

export const LANGUAGES: LangMeta[] = [
  { code: "ar", dir: "rtl", prefix: "", label: "العربية", shortLabel: "AR", ogLocale: "ar_AR" },
  { code: "en", dir: "ltr", prefix: "/en", label: "English", shortLabel: "EN", ogLocale: "en_US" },
  { code: "fa", dir: "rtl", prefix: "/fa", label: "فارسی", shortLabel: "FA", ogLocale: "fa_IR" },
  { code: "tk", dir: "ltr", prefix: "/tk", label: "Türkmençe", shortLabel: "TK", ogLocale: "tk_TM" },
  { code: "uz", dir: "ltr", prefix: "/uz", label: "O'zbek", shortLabel: "UZ", ogLocale: "uz_UZ" },
  { code: "ru", dir: "ltr", prefix: "/ru", label: "Русский", shortLabel: "RU", ogLocale: "ru_RU" },
];

export const ALL_LANGS: LangCode[] = ["ar", "en", "fa", "ru", "tk", "uz"];
export const NON_DEFAULT_LANGS: NonDefaultLang[] = ["en", "fa", "ru", "tk", "uz"];

export function isValidLang(val: string): val is LangCode {
  return ALL_LANGS.includes(val as LangCode);
}

export function getLangMeta(lang: LangCode): LangMeta {
  return LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];
}

export function isRtlLang(lang: LangCode): boolean {
  return lang === "ar" || lang === "fa";
}

/**
 * Builds an internal path with trailing slash for a given language.
 * e.g. buildLangPath("ar", "/universities/") -> "/universities/"
 *      buildLangPath("en", "/universities/") -> "/en/universities/"
 *      buildLangPath("ar", "/") -> "/"
 *      buildLangPath("en", "/") -> "/en/"
 */
export function buildLangPath(lang: LangCode, subpath: string): string {
  const clean = subpath.startsWith("/") ? subpath : `/${subpath}`;
  const withSlash = clean.endsWith("/") || clean.includes("?") || clean.includes("#")
    ? clean
    : `${clean}/`;
  if (lang === "ar") return withSlash;
  if (withSlash === "/") return `/${lang}/`;
  return `/${lang}${withSlash}`;
}

/**
 * Strips any leading language prefix (/en, /fa, /ru, /tk, /uz) from a pathname
 * so language switching maps smoothly between equivalent routes.
 */
export function stripLangPrefix(pathname: string): string {
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  for (const code of NON_DEFAULT_LANGS) {
    if (normalized === `/${code}` || normalized === `/${code}/`) return "/";
    if (normalized.startsWith(`/${code}/`)) {
      return normalized.slice(code.length + 1);
    }
  }
  return normalized || "/";
}
