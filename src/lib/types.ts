import { LangCode } from "./i18n";

export interface PageMeta {
  title: string;
  description: string;
}

export interface Crumb {
  label: string;
  href: string | null;
}

export interface LinkItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface CtaData {
  title: string;
  subtitle: string;
  primaryCta: LinkItem | null;
  secondaryCta: LinkItem | null;
}

export type ArticleBlock =
  | { type: "subheading"; level: 3 | 4; text: string }
  | { type: "p"; html: string; isNote?: boolean; isLead?: boolean }
  | { type: "ul"; isTick?: boolean; items: string[] }
  | { type: "ol"; isSteps?: boolean; items: { number: string | null; html: string }[] }
  | { type: "qa"; items: { question: string; answerHtml: string }[] }
  | { type: "chips"; items: { label: string; count: string | null; href: string | null }[] }
  | { type: "table"; html: string }
  | { type: "html"; html: string };

export interface ArticleSection {
  heading: string | null;
  blocks: ArticleBlock[];
}

export interface SiteData {
  lang: LangCode;
  dir: "rtl" | "ltr";
  prefix: string;
  ogLocale: string;
  label: string;
  brandTagline: string;
  nav: { href: string; label: string; isAgent: boolean }[];
  headerCta: LinkItem;
  langSwitcherAria: string;
  menuAria: string;
  footer: {
    description: string;
    ctaLabel: string;
    ctaHref: string;
    columns: { title: string; links: LinkItem[] }[];
    copyright: string;
    disclaimer: string;
  };
  whatsappFloat: LinkItem;
  whatsappNumber: string;
  formFeedback: { confirm: string; copy: string };
}

export interface PackageItem {
  name: string;
  tagline: string;
  badge: string | null;
  featured: boolean;
  price: string;
  oldPrice: string | null;
  features: { textHtml: string; included: boolean }[];
  ctaLabel: string;
  ctaHref: string;
}

export interface PackagesData {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: PackageItem[];
  terms: string[];
}

export interface CountryCardItem {
  slug: string;
  code: string;
  name: string;
  description: string;
  meta: { value: string; label: string }[];
  moreLabel: string;
}

export interface UniversityCardItem {
  slug: string;
  name: string;
  searchName: string;
  countryKey: string;
  countryLabel: string;
  cityKey: string;
  cityLabel: string;
  type: string;
  typeBadge: string;
  isPublic: boolean;
  alias: string;
  med: boolean;
  eng: boolean;
  en: boolean;
  house: boolean;
  qs: string;
  qsChip: string | null;
  photoWebp: string | null;
  photoJpg: string | null;
  monoText: string | null;
  locationText: string;
  chips: string[];
}

export interface HomeData {
  meta: PageMeta;
  hero: {
    eyebrow: string;
    titleHtml: string;
    lead: string;
    searchPlaceholder: string;
    searchAllCountriesLabel: string;
    searchCountryAria: string;
    searchCountries: { value: string; label: string }[];
    searchButtonLabel: string;
    primaryCta: LinkItem;
    secondaryCta: LinkItem;
    badges: string[];
    progressCard: {
      title: string;
      subtitle: string;
      steps: { text: string; status: "done" | "now" | "pending" }[];
    };
    chips: { value: string; label: string }[];
  };
  stripStats: { value: string; label: string }[];
  countupStats: { to: number; plus: boolean; display: string; label: string }[];
  howItWorks: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: { number: string; title: string; description: string }[];
    moreLink: LinkItem;
  };
  packages: PackagesData | null;
  countriesSection: {
    eyebrow: string;
    title: string;
    moreLink: LinkItem;
    items: CountryCardItem[];
  };
  featuredUniversities: {
    eyebrow: string;
    title: string;
    moreLink: LinkItem;
    slugs: string[];
  };
  majorsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    branches: { name: string; countText: string }[];
  };
  whySection: {
    eyebrow: string;
    title: string;
    items: { title: string; description: string }[];
    testsCard: {
      title: string;
      subtitle: string;
      pills: { slug: string; code: string; name: string }[];
      moreLink: LinkItem;
    };
  };
  blogSection: {
    eyebrow: string;
    title: string;
    moreLink: LinkItem;
    slugs: string[];
  };
  faqSection: {
    eyebrow: string;
    title: string;
    moreLink: LinkItem;
    items: { question: string; answerHtml: string }[];
  };
  cta: CtaData | null;
  agentBand: {
    title: string;
    subtitle: string;
    ctaLabel: string;
    ctaHref: string;
  } | null;
}

export interface UniversitiesIndexData {
  meta: PageMeta;
  hero: { crumbs: Crumb[]; title: string; subtitle: string };
  filters: {
    searchPlaceholder: string;
    countryAria: string;
    allCountriesLabel: string;
    countries: { value: string; label: string }[];
    cityAria: string;
    allCitiesLabel: string;
    cities: { value: string; label: string }[];
    sortAria: string;
    sortOptions: { value: string; label: string }[];
    typeOptions: { value: string; label: string }[];
    toggles: { key: string; label: string }[];
    resetLabel: string;
    unitLabel: string;
    loadMoreLabel: string;
    emptyText: string;
    moreLabel: string;
  };
  items: UniversityCardItem[];
  cta: CtaData | null;
}

export interface UniversityDetailData {
  slug: string;
  meta: PageMeta;
  crumbs: Crumb[];
  photo: { webp: string; jpg: string; alt: string; captionHtml: string | null } | null;
  monoText: string | null;
  typeBadge: string;
  isPublic: boolean;
  locationText: string;
  name: string;
  subtitleEn: string | null;
  articleSections: ArticleSection[];
  sidebar: {
    title: string;
    facts: { label: string; value: string }[];
    whatsappCta: LinkItem | null;
    applyCta: LinkItem | null;
    countryGuideHtml: string | null;
    countrySlug: string | null;
  };
  related: {
    title: string;
    moreLink: LinkItem | null;
    slugs: string[];
  };
  cta: CtaData | null;
}

export interface CompareUniversityRow {
  n: string;
  c: string;
  ci: string;
  t: string;
  f: number | string;
  fc: number;
  en: boolean;
  tr: boolean;
  ho: boolean;
  me: boolean;
  de: boolean;
  eg: boolean;
  s: string;
}

export interface CompareData {
  meta: PageMeta;
  hero: { crumbs: Crumb[]; title: string; subtitle: string };
  selectAriaLabels: string[];
  hint: string;
  labels: {
    pick: string;
    hint: string;
    yes: string;
    rows: string[];
    note: string;
    lang: string;
  };
  universities: CompareUniversityRow[];
  cta: CtaData | null;
}

export interface CountryDetailData {
  slug: string;
  meta: PageMeta;
  crumbs: Crumb[];
  code: string;
  title: string;
  subtitle: string;
  stats: { value: string; label: string }[];
  articleSections: ArticleSection[];
  sidebar: {
    title: string;
    description: string;
    whatsappCta: LinkItem | null;
    applyCta: LinkItem | null;
  };
  universitiesSection: {
    title: string;
    moreLink: LinkItem | null;
    slugs: string[];
  } | null;
  blogSection: {
    title: string;
    moreLink: LinkItem | null;
    slugs: string[];
  } | null;
  cta: CtaData | null;
}

export interface CountriesData {
  index: {
    meta: PageMeta;
    hero: { crumbs: Crumb[]; title: string; subtitle: string };
    items: CountryCardItem[];
    cta: CtaData | null;
  };
  details: Record<string, CountryDetailData>;
}

export interface MajorsData {
  meta: PageMeta;
  hero: { crumbs: Crumb[]; title: string; subtitle: string };
  searchPlaceholder: string;
  unitLabel: string;
  degreesLink: LinkItem | null;
  tabs: { value: string; label: string; count: number | null }[];
  items: {
    branch: string;
    name: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  }[];
  cta: CtaData | null;
}

export interface DegreesData {
  meta: PageMeta;
  hero: { crumbs: Crumb[]; title: string; subtitle: string };
  items: {
    badge: string;
    title: string;
    description: string;
    requirements: string[];
    durationNote: string;
    ctaLabel: string;
    ctaHref: string;
  }[];
  cta: CtaData | null;
}

export interface TestDetailData {
  slug: string;
  meta: PageMeta;
  crumbs: Crumb[];
  code: string;
  title: string;
  subtitleEn: string | null;
  articleSections: ArticleSection[];
  sidebar: {
    title: string;
    description: string;
    whatsappCta: LinkItem | null;
  };
  related: {
    title: string;
    moreLink: LinkItem | null;
    items: { slug: string; code: string; title: string }[];
  };
  cta: CtaData | null;
}

export interface TestsData {
  index: {
    meta: PageMeta;
    hero: { crumbs: Crumb[]; title: string; subtitle: string };
    groups: {
      title: string;
      items: { slug: string; code: string; title: string; summary: string; moreLabel: string }[];
    }[];
    cta: CtaData | null;
  };
  details: Record<string, TestDetailData>;
}

export interface ServicesData {
  meta: PageMeta;
  hero: { crumbs: Crumb[]; title: string; subtitle: string };
  groups: { title: string; items: { title: string; description: string }[] }[];
  packages: PackagesData | null;
  cta: CtaData | null;
}

export interface ProcessData {
  meta: PageMeta;
  hero: { crumbs: Crumb[]; title: string; subtitle: string };
  steps: { number: string; title: string; description: string }[];
  requirementsCard: {
    title: string;
    items: string[];
    note: string;
    faqLink: LinkItem | null;
  };
  cta: CtaData | null;
}

export interface BlogCardItem {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
}

export interface BlogArticleData {
  slug: string;
  meta: PageMeta;
  crumbs: Crumb[];
  category: string;
  title: string;
  readTime: string;
  articleSections: ArticleSection[];
  sidebar: {
    title: string;
    description: string;
    whatsappCta: LinkItem | null;
  };
  related: {
    title: string;
    items: { slug: string; category: string; title: string }[];
  };
  cta: CtaData | null;
}

export interface BlogData {
  index: {
    meta: PageMeta;
    hero: { crumbs: Crumb[]; title: string; subtitle: string };
    categories: { value: string; label: string }[];
    items: BlogCardItem[];
    cta: CtaData | null;
  };
  articles: Record<string, BlogArticleData>;
}

export interface FaqData {
  meta: PageMeta;
  hero: { crumbs: Crumb[]; title: string; subtitle: string };
  groups: { title: string; items: { question: string; answerHtml: string }[] }[];
  cta: CtaData | null;
}

export interface AboutData {
  meta: PageMeta;
  hero: { crumbs: Crumb[]; title: string; subtitle: string };
  articleSections: ArticleSection[];
  values: { title: string; description: string }[];
  servicesSection: {
    title: string;
    moreLink: LinkItem | null;
    items: { title: string; description: string }[];
  };
  cta: CtaData | null;
}

export interface FormFieldDef {
  label: string;
  name: string;
  id: string | null;
  tag: "input" | "select" | "textarea";
  type: string;
  required: boolean;
  placeholder: string;
  rows: number | null;
  inRow: boolean;
  options?: { value: string; label: string }[];
}

export interface FormDef {
  greet: string | null;
  submitLabel: string;
  note: string;
  fields: FormFieldDef[];
}

export interface SidebarInfoCard {
  title: string;
  type: "steps" | "tick";
  items: { number: string; text: string }[] | string[];
}

export interface ContactData {
  meta: PageMeta;
  hero: { crumbs: Crumb[]; title: string; subtitle: string };
  form: FormDef;
  sidebarCards: SidebarInfoCard[];
  directWhatsappCta: LinkItem | null;
}

export interface AgentJoinData {
  meta: PageMeta;
  hero: { crumbs: Crumb[]; title: string; subtitle: string };
  form: FormDef;
  sidebarCards: SidebarInfoCard[];
}
