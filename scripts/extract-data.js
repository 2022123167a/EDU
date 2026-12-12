#!/usr/bin/env node
/**
 * Edugate Static HTML -> Structured JSON Extractor
 * Parses all 1,958 static HTML pages across 6 languages (ar, en, fa, ru, tk, uz)
 * with ZERO content loss and writes clean JSON into edugate-nextjs/data/[lang]/.
 */

const fs = require("fs");
const path = require("path");
const cheerio = require("cheerio");

const SOURCE_ROOT = path.resolve(__dirname, "..", "..");
const DATA_ROOT = path.resolve(__dirname, "..", "data");

const LANGS = [
  { code: "ar", dir: "rtl", prefix: "", ogLocale: "ar_AR", label: "العربية" },
  { code: "en", dir: "ltr", prefix: "/en", ogLocale: "en_US", label: "English" },
  { code: "fa", dir: "rtl", prefix: "/fa", ogLocale: "fa_IR", label: "فارسی" },
  { code: "ru", dir: "ltr", prefix: "/ru", ogLocale: "ru_RU", label: "Русский" },
  { code: "tk", dir: "ltr", prefix: "/tk", ogLocale: "tk_TM", label: "Türkmençe" },
  { code: "uz", dir: "ltr", prefix: "/uz", ogLocale: "uz_UZ", label: "O'zbek" },
];

const FORM_FEEDBACK = {
  ar: {
    confirm: "تم تجهيز رسالتك على واتساب — أرسلها من هناك لإكمال الطلب.",
    copy: "انسخ الرسالة",
  },
  en: {
    confirm: "Your message is ready in WhatsApp — send it there to complete the request.",
    copy: "Copy the message",
  },
  fa: {
    confirm: "پیام شما در واتساپ آماده شد — برای تکمیل درخواست، آن را از همان‌جا ارسال کنید.",
    copy: "کپی پیام",
  },
  ru: {
    confirm: "Сообщение готово в WhatsApp — отправьте его там, чтобы завершить заявку.",
    copy: "Скопировать сообщение",
  },
  tk: {
    confirm: "Hatyňyz WhatsApp-da taýyn — haýyşy tamamlamak üçin şol ýerden iberiň.",
    copy: "Haty göçüriň",
  },
  uz: {
    confirm: "Xabaringiz WhatsApp-da tayyor — arizani yakunlash uchun o‘sha yerdan yuboring.",
    copy: "Xabarni nusxalang",
  },
};

const visitedFiles = new Set();

function readHtml(absPath) {
  visitedFiles.add(path.normalize(absPath));
  const raw = fs.readFileSync(absPath, "utf8");
  return cheerio.load(raw);
}

function cleanText(str) {
  return (str || "").replace(/\s+/g, " ").trim();
}

function stripSvgText($, el) {
  const clone = $(el).clone();
  clone.find("svg").remove();
  return cleanText(clone.text());
}

function stripSvgHtml($, el) {
  const clone = $(el).clone();
  clone.find("svg").remove();
  return (clone.html() || "").trim();
}

/**
 * Resolves a relative href from a page's current URL path (e.g. "/en/universities/bilkent/")
 * into a clean root-relative URL (e.g. "/en/countries/turkey/").
 */
function resolveHref(rawHref, currentPageUrl) {
  if (rawHref === undefined || rawHref === null) return "";
  const href = rawHref.trim();
  if (!href) return currentPageUrl;
  if (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("#")
  ) {
    return href;
  }
  try {
    const base = new URL(currentPageUrl, "https://edugatestudy.com");
    const resolved = new URL(href, base);
    return resolved.pathname + resolved.search + resolved.hash;
  } catch {
    return href;
  }
}

function rewriteInlineHrefs($, container, currentPageUrl) {
  const clone = $(container).clone();
  clone.find("svg").remove();
  clone.find("a[href]").each((_, a) => {
    const raw = $(a).attr("href");
    if (raw) {
      $(a).attr("href", resolveHref(raw, currentPageUrl));
    }
  });
  return (clone.html() || "").trim();
}

function extractMeta($) {
  return {
    title: cleanText($("head title").text()),
    description: cleanText($('meta[name="description"]').attr("content") || ""),
  };
}

function extractCrumbs($, currentPageUrl) {
  const crumbs = [];
  $("nav.crumbs")
    .first()
    .children()
    .each((_, el) => {
      const tag = el.tagName ? el.tagName.toLowerCase() : "";
      if (tag === "a") {
        crumbs.push({
          label: cleanText($(el).text()),
          href: resolveHref($(el).attr("href") || "", currentPageUrl),
        });
      } else if (tag === "em") {
        crumbs.push({
          label: cleanText($(el).text()),
          href: null,
        });
      }
    });
  return crumbs;
}

function extractCta($, currentPageUrl) {
  const ctaEl = $("main section.cta").last();
  if (!ctaEl.length) return null;
  const links = ctaEl.find(".cta-act a");
  const primary = links.eq(0);
  const secondary = links.eq(1);
  return {
    title: cleanText(ctaEl.find("h2").text()),
    subtitle: cleanText(ctaEl.find(".cta-in > div > p").first().text()),
    primaryCta: primary.length
      ? {
          label: stripSvgText($, primary),
          href: resolveHref(primary.attr("href") || "", currentPageUrl),
        }
      : null,
    secondaryCta: secondary.length
      ? {
          label: stripSvgText($, secondary),
          href: resolveHref(secondary.attr("href") || "", currentPageUrl),
        }
      : null,
  };
}

/**
 * Parses <article class="prose"> into ordered sections with typed blocks,
 * preserving 100% of every paragraph, heading, list, Q&A, city chips, table, or fallback HTML.
 */
function extractArticleSections($, articleEl, currentPageUrl) {
  const sections = [];
  let current = { heading: null, blocks: [] };

  const pushQa = (question, answerHtml) => {
    const last = current.blocks[current.blocks.length - 1];
    if (last && last.type === "qa") {
      last.items.push({ question, answerHtml });
    } else {
      current.blocks.push({ type: "qa", items: [{ question, answerHtml }] });
    }
  };

  $(articleEl)
    .children()
    .each((_, el) => {
      const tag = (el.tagName || "").toLowerCase();
      const $el = $(el);

      if (tag === "h2") {
        if (current.heading !== null || current.blocks.length > 0) {
          sections.push(current);
        }
        current = { heading: cleanText($el.text()), blocks: [] };
        return;
      }

      if (tag === "h3" || tag === "h4") {
        current.blocks.push({
          type: "subheading",
          level: tag === "h3" ? 3 : 4,
          text: cleanText($el.text()),
        });
        return;
      }

      if (tag === "p") {
        current.blocks.push({
          type: "p",
          html: rewriteInlineHrefs($, $el, currentPageUrl),
          isNote: $el.hasClass("note"),
          isLead: $el.hasClass("lead"),
        });
        return;
      }

      if (tag === "ul") {
        const items = [];
        $el.children("li").each((_, li) => {
          items.push(rewriteInlineHrefs($, li, currentPageUrl));
        });
        current.blocks.push({
          type: "ul",
          isTick: $el.hasClass("tick"),
          items,
        });
        return;
      }

      if (tag === "ol") {
        const items = [];
        $el.children("li").each((_, li) => {
          const $li = $(li);
          const $num = $li.children("span.n");
          if ($num.length) {
            const p = $li.children("p").first();
            items.push({
              number: cleanText($num.text()),
              html: p.length
                ? rewriteInlineHrefs($, p, currentPageUrl)
                : rewriteInlineHrefs($, $li, currentPageUrl),
            });
          } else {
            items.push({
              number: null,
              html: rewriteInlineHrefs($, $li, currentPageUrl),
            });
          }
        });
        current.blocks.push({
          type: "ol",
          isSteps: $el.hasClass("steps") || $el.hasClass("steps-list"),
          items,
        });
        return;
      }

      if (tag === "details") {
        const question = cleanText($el.children("summary").text());
        const clone = $el.clone();
        clone.children("summary").remove();
        clone.find("svg").remove();
        clone.find("a[href]").each((_, a) => {
          const raw = $(a).attr("href");
          if (raw) $(a).attr("href", resolveHref(raw, currentPageUrl));
        });
        pushQa(question, (clone.html() || "").trim());
        return;
      }

      if (tag === "div" && $el.hasClass("chips")) {
        const chips = [];
        $el.find("a.chip, span.chip").each((_, ch) => {
          const $ch = $(ch);
          const count = cleanText($ch.find("small").text());
          const clone = $ch.clone();
          clone.find("small").remove();
          chips.push({
            label: cleanText(clone.text()),
            count: count || null,
            href: $ch.attr("href") ? resolveHref($ch.attr("href"), currentPageUrl) : null,
          });
        });
        current.blocks.push({ type: "chips", items: chips });
        return;
      }

      if (tag === "table") {
        current.blocks.push({
          type: "table",
          html: rewriteInlineHrefs($, $el, currentPageUrl),
        });
        return;
      }

      // Fallback for any other element so ZERO content is ever lost
      const wrapper = $("<div>").append($el.clone());
      current.blocks.push({
        type: "html",
        html: rewriteInlineHrefs($, wrapper, currentPageUrl),
      });
    });

  if (current.heading !== null || current.blocks.length > 0) {
    sections.push(current);
  }
  return sections;
}

function extractPackages($, sectionEl, currentPageUrl) {
  if (!sectionEl || !sectionEl.length) return null;
  const items = [];
  sectionEl.find(".pkggrid .pkg").each((_, pkg) => {
    const $pkg = $(pkg);
    const features = [];
    $pkg.find("ul.tick li").each((_, li) => {
      const $li = $(li);
      const span = $li.children("span").first();
      features.push({
        textHtml: span.length ? (span.html() || "").trim() : stripSvgHtml($, $li),
        included: !$li.hasClass("off"),
      });
    });
    const cta = $pkg.find("a.btn").last();
    items.push({
      name: cleanText($pkg.find("h3").text()),
      tagline: cleanText($pkg.find(".pkg-tag").text()),
      badge: cleanText($pkg.find(".pkg-badge").text()) || null,
      featured: $pkg.hasClass("feat"),
      price: cleanText($pkg.find(".pkg-price b").text()),
      oldPrice: cleanText($pkg.find(".pkg-price del").text()) || null,
      features,
      ctaLabel: stripSvgText($, cta),
      ctaHref: resolveHref(cta.attr("href") || "", currentPageUrl),
    });
  });

  const terms = [];
  sectionEl.find(".pkg-terms p").each((_, p) => {
    terms.push(rewriteInlineHrefs($, p, currentPageUrl));
  });

  return {
    eyebrow: cleanText(sectionEl.find(".sec-h .eyebrow").text()),
    title: cleanText(sectionEl.find(".sec-h h2").text()),
    subtitle: cleanText(sectionEl.find(".sec-h p").text()),
    items,
    terms,
  };
}

function extractForm($, formEl) {
  const fields = [];
  formEl.find("label").each((_, lab) => {
    const $lab = $(lab);
    const control = $lab.find("input, select, textarea").first();
    if (!control.length) return;
    const tag = (control[0].tagName || "").toLowerCase();
    const labelClone = $lab.clone();
    labelClone.find("input, select, textarea").remove();
    const labelText = cleanText(labelClone.text());
    const field = {
      label: labelText,
      name: control.attr("name") || "",
      id: control.attr("id") || null,
      tag,
      type: tag === "input" ? control.attr("type") || "text" : tag,
      required: control.attr("required") !== undefined,
      placeholder: control.attr("placeholder") || "",
      rows: tag === "textarea" ? parseInt(control.attr("rows") || "3", 10) : null,
      inRow: $lab.parent().hasClass("row"),
    };
    if (tag === "select") {
      field.options = [];
      control.find("option").each((_, opt) => {
        const $opt = $(opt);
        field.options.push({
          value: $opt.attr("value") !== undefined ? $opt.attr("value") : cleanText($opt.text()),
          label: cleanText($opt.text()),
        });
      });
    }
    fields.push(field);
  });

  const submitBtn = formEl.find('button[type="submit"]').first();
  return {
    greet: formEl.attr("data-greet") || null,
    submitLabel: stripSvgText($, submitBtn),
    note: cleanText(formEl.find("p.mini").text()),
    fields,
  };
}

function extractSiteChrome($, langObj) {
  const homeUrl = langObj.prefix ? `${langObj.prefix}/` : "/";
  const nav = [];
  $("#nav a").each((_, a) => {
    const $a = $(a);
    if ($a.hasClass("m-only")) return;
    const href = resolveHref($a.attr("href") || "", homeUrl);
    nav.push({
      href,
      label: cleanText($a.text()),
      isAgent: $a.hasClass("nav-agent"),
    });
  });

  const headerCtaEl = $("header .hdr-cta").first();
  const ftrBrand = $("footer .ftr-brand");
  const ftrCta = ftrBrand.find("a.btn").first();
  const columns = [];
  $("footer .ftr-grid > div").each((idx, div) => {
    if (idx === 0) return; // brand col
    const $div = $(div);
    const links = [];
    $div.find("a").each((_, a) => {
      const $a = $(a);
      const href = resolveHref($a.attr("href") || "", homeUrl);
      links.push({
        href,
        label: cleanText($a.text()),
        external: href.startsWith("http"),
      });
    });
    columns.push({
      title: cleanText($div.find("h4").text()),
      links,
    });
  });

  const ftrBotSpans = $("footer .ftr-bot span");
  const waFloat = $("a.wa-float").first();

  return {
    lang: langObj.code,
    dir: langObj.dir,
    prefix: langObj.prefix,
    ogLocale: langObj.ogLocale,
    label: langObj.label,
    brandTagline: cleanText($("header .brand .bt small").text()),
    nav,
    headerCta: {
      href: resolveHref(headerCtaEl.attr("href") || "", homeUrl),
      label: cleanText(headerCtaEl.text()),
    },
    langSwitcherAria: $("header .langsw button").attr("aria-label") || "Language",
    menuAria: $("#burger").attr("aria-label") || "Menu",
    footer: {
      description: cleanText(ftrBrand.find("p").text()),
      ctaLabel: stripSvgText($, ftrCta),
      ctaHref: resolveHref(ftrCta.attr("href") || "", homeUrl),
      columns,
      copyright: cleanText(ftrBotSpans.eq(0).text()),
      disclaimer: cleanText(ftrBotSpans.eq(1).text()),
    },
    whatsappFloat: {
      href: resolveHref(waFloat.attr("href") || "", homeUrl),
      label: stripSvgText($, waFloat),
    },
    whatsappNumber: "905358693525",
    formFeedback: FORM_FEEDBACK[langObj.code] || FORM_FEEDBACK.en,
  };
}

function extractHome($, langObj) {
  const homeUrl = langObj.prefix ? `${langObj.prefix}/` : "/";
  const hero = $("main section.hero");
  const searchForm = hero.find("form.hsearch");
  const searchCountries = [];
  searchForm.find("select option").each((i, opt) => {
    if (i === 0) return;
    const $opt = $(opt);
    searchCountries.push({
      value: $opt.attr("value") !== undefined ? $opt.attr("value") : cleanText($opt.text()),
      label: cleanText($opt.text()),
    });
  });
  const heroLinks = hero.find(".hero-links a");
  const badges = [];
  hero.find(".hbadges .hbadge").each((_, b) => badges.push(stripSvgText($, b)));

  const progressSteps = [];
  hero.find(".vcard.main .vlist li").each((_, li) => {
    const $li = $(li);
    progressSteps.push({
      text: stripSvgText($, $li),
      status: $li.hasClass("done") ? "done" : $li.hasClass("now") ? "now" : "pending",
    });
  });

  const chips = [];
  hero.find(".vchip").each((_, c) => {
    chips.push({
      value: cleanText($(c).find("b").text()),
      label: cleanText($(c).find("span").text()),
    });
  });

  const stripStats = [];
  $("main section.strip .strip-in > div").each((_, d) => {
    stripStats.push({
      value: cleanText($(d).find("b").text()),
      label: cleanText($(d).find("span").text()),
    });
  });

  const countupStats = [];
  $("main section.cstats .cstat").each((_, d) => {
    const b = $(d).find("b.countup");
    countupStats.push({
      to: parseInt(b.attr("data-to") || "0", 10),
      plus: b.attr("data-plus") === "1",
      display: cleanText(b.text()),
      label: cleanText($(d).find("span").text()),
    });
  });

  // How it works section
  const howSec = $("main .hsteps").closest("section");
  const howSteps = [];
  howSec.find(".hstep").each((_, s) => {
    howSteps.push({
      number: cleanText($(s).find(".hn").text()),
      title: cleanText($(s).find("h3").text()),
      description: cleanText($(s).find("p").text()),
    });
  });
  const howMore = howSec.find("a.more").last();

  // Packages section
  const pkgSec = $("main section#packages");
  const packages = extractPackages($, pkgSec, homeUrl);

  // Countries section
  const countriesSec = $("main .cgrid").closest("section");
  const countryItems = [];
  countriesSec.find("a.ccard").each((_, c) => {
    const $c = $(c);
    const href = resolveHref($c.attr("href") || "", homeUrl);
    const slugMatch = href.match(/\/countries\/([^/]+)\//);
    const meta = [];
    $c.find(".cmeta span").each((_, sp) => {
      const b = cleanText($(sp).find("b").text());
      const clone = $(sp).clone();
      clone.find("b").remove();
      meta.push({ value: b, label: cleanText(clone.text()) });
    });
    countryItems.push({
      slug: slugMatch ? slugMatch[1] : "",
      code: cleanText($c.find(".ccode").text()),
      name: cleanText($c.find("h3").text()),
      description: cleanText($c.find("p").text()),
      meta,
      moreLabel: stripSvgText($, $c.find(".more")),
    });
  });

  // Featured universities section
  const unisSec = $("main .ugrid").closest("section");
  const featuredUniSlugs = [];
  unisSec.find("a.ucard").each((_, u) => {
    const href = resolveHref($(u).attr("href") || "", homeUrl);
    const m = href.match(/\/universities\/([^/]+)\//);
    if (m) featuredUniSlugs.push(m[1]);
  });

  // Majors section
  const majorsSec = $("main .btiles").closest("section");
  const majorBranches = [];
  majorsSec.find("a.btile").each((_, t) => {
    majorBranches.push({
      name: cleanText($(t).find("b").text()),
      countText: cleanText($(t).find("span").last().text()),
    });
  });

  // Why + Tests section
  const whySec = $("main .why").closest("section");
  const whyItems = [];
  whySec.find("ul.tick li").each((_, li) => {
    whyItems.push({
      title: cleanText($(li).find("b").text()),
      description: cleanText($(li).find("span").text()),
    });
  });
  const testsCard = whySec.find(".tests-card");
  const testPills = [];
  testsCard.find("a.tpill").each((_, p) => {
    const href = resolveHref($(p).attr("href") || "", homeUrl);
    const m = href.match(/\/tests\/([^/]+)\//);
    testPills.push({
      slug: m ? m[1] : "",
      code: cleanText($(p).find("b").text()),
      name: cleanText($(p).find("span").text()),
    });
  });

  // Blog section
  const blogSec = $("main .agrid").closest("section");
  const blogSlugs = [];
  blogSec.find("a.acard").each((_, a) => {
    const href = resolveHref($(a).attr("href") || "", homeUrl);
    const m = href.match(/\/blog\/([^/]+)\//);
    if (m) blogSlugs.push(m[1]);
  });

  // FAQ section
  const faqSec = $("main .faq").closest("section");
  const faqItems = [];
  faqSec.find("details").each((_, d) => {
    const $d = $(d);
    const q = cleanText($d.find("summary").text());
    const clone = $d.clone();
    clone.find("summary").remove();
    faqItems.push({ question: q, answerHtml: rewriteInlineHrefs($, clone, homeUrl) });
  });

  // Agent band (note: outside <main> in original HTML!)
  const agentBand = $("section.agent-band");

  return {
    meta: extractMeta($),
    hero: {
      eyebrow: cleanText(hero.find(".eyebrow").text()),
      titleHtml: (hero.find("h1").html() || "").trim(),
      lead: cleanText(hero.find("p.lead").text()),
      searchPlaceholder: searchForm.find('input[name="q"]').attr("placeholder") || "",
      searchAllCountriesLabel: cleanText(searchForm.find("select option").first().text()),
      searchCountryAria: searchForm.find("select").attr("aria-label") || "",
      searchCountries,
      searchButtonLabel: cleanText(searchForm.find('button[type="submit"]').text()),
      primaryCta: {
        label: stripSvgText($, heroLinks.eq(0)),
        href: resolveHref(heroLinks.eq(0).attr("href") || "", homeUrl),
      },
      secondaryCta: {
        label: stripSvgText($, heroLinks.eq(1)),
        href: resolveHref(heroLinks.eq(1).attr("href") || "", homeUrl),
      },
      badges,
      progressCard: {
        title: cleanText(hero.find(".vcard.main .vh b").text()),
        subtitle: cleanText(hero.find(".vcard.main .vh small").text()),
        steps: progressSteps,
      },
      chips,
    },
    stripStats,
    countupStats,
    howItWorks: {
      eyebrow: cleanText(howSec.find(".sec-h .eyebrow").text()),
      title: cleanText(howSec.find(".sec-h h2").text()),
      subtitle: cleanText(howSec.find(".sec-h p").text()),
      steps: howSteps,
      moreLink: {
        label: stripSvgText($, howMore),
        href: resolveHref(howMore.attr("href") || "", homeUrl),
      },
    },
    packages,
    countriesSection: {
      eyebrow: cleanText(countriesSec.find(".sec-h .eyebrow").text()),
      title: cleanText(countriesSec.find(".sec-h h2").text()),
      moreLink: {
        label: stripSvgText($, countriesSec.find(".sec-h a.link")),
        href: resolveHref(countriesSec.find(".sec-h a.link").attr("href") || "", homeUrl),
      },
      items: countryItems,
    },
    featuredUniversities: {
      eyebrow: cleanText(unisSec.find(".sec-h .eyebrow").text()),
      title: cleanText(unisSec.find(".sec-h h2").text()),
      moreLink: {
        label: stripSvgText($, unisSec.find(".sec-h a.link")),
        href: resolveHref(unisSec.find(".sec-h a.link").attr("href") || "", homeUrl),
      },
      slugs: featuredUniSlugs,
    },
    majorsSection: {
      eyebrow: cleanText(majorsSec.find(".sec-h .eyebrow").text()),
      title: cleanText(majorsSec.find(".sec-h h2").text()),
      subtitle: cleanText(majorsSec.find(".sec-h p").text()),
      branches: majorBranches,
    },
    whySection: {
      eyebrow: cleanText(whySec.find(".eyebrow").first().text()),
      title: cleanText(whySec.find("h2").first().text()),
      items: whyItems,
      testsCard: {
        title: cleanText(testsCard.find("h3").text()),
        subtitle: cleanText(testsCard.find("p").text()),
        pills: testPills,
        moreLink: {
          label: stripSvgText($, testsCard.find("a.link")),
          href: resolveHref(testsCard.find("a.link").attr("href") || "", homeUrl),
        },
      },
    },
    blogSection: {
      eyebrow: cleanText(blogSec.find(".sec-h .eyebrow").text()),
      title: cleanText(blogSec.find(".sec-h h2").text()),
      moreLink: {
        label: stripSvgText($, blogSec.find(".sec-h a.link")),
        href: resolveHref(blogSec.find(".sec-h a.link").attr("href") || "", homeUrl),
      },
      slugs: blogSlugs,
    },
    faqSection: {
      eyebrow: cleanText(faqSec.find(".sec-h .eyebrow").text()),
      title: cleanText(faqSec.find(".sec-h h2").text()),
      moreLink: {
        label: stripSvgText($, faqSec.find(".sec-h a.link")),
        href: resolveHref(faqSec.find(".sec-h a.link").attr("href") || "", homeUrl),
      },
      items: faqItems,
    },
    cta: extractCta($, homeUrl),
    agentBand: agentBand.length
      ? {
          title: cleanText(agentBand.find("h2").text()),
          subtitle: cleanText(agentBand.find("p").text()),
          ctaLabel: stripSvgText($, agentBand.find("a.btn")),
          ctaHref: resolveHref(agentBand.find("a.btn").attr("href") || "", homeUrl),
        }
      : null,
  };
}

function extractUniversitiesIndex($, langObj) {
  const pageUrl = `${langObj.prefix}/universities/`;
  const grid = $("#ugrid");

  const countries = [];
  $("#fcountry option").each((i, opt) => {
    if (i === 0) return;
    const $opt = $(opt);
    countries.push({ value: $opt.attr("value") || "", label: cleanText($opt.text()) });
  });

  const cities = [];
  $("#fcity option").each((i, opt) => {
    if (i === 0) return;
    const $opt = $(opt);
    cities.push({ value: $opt.attr("value") || "", label: cleanText($opt.text()) });
  });

  const sortOptions = [];
  $("#fsort option").each((_, opt) => {
    const $opt = $(opt);
    sortOptions.push({ value: $opt.attr("value") || "", label: cleanText($opt.text()) });
  });

  const typeOptions = [];
  $("#ftype button").each((_, btn) => {
    const $btn = $(btn);
    typeOptions.push({ value: $btn.attr("data-v") || "", label: cleanText($btn.text()) });
  });

  const toggles = [];
  $(".toggles button.tg").each((_, btn) => {
    const $btn = $(btn);
    toggles.push({ key: $btn.attr("data-k") || "", label: cleanText($btn.text()) });
  });

  const items = [];
  grid.find("a.ucard").each((_, card) => {
    const $c = $(card);
    const href = resolveHref($c.attr("href") || "", pageUrl);
    const slugMatch = href.match(/\/universities\/([^/]+)\//);
    const img = $c.find("img.uph");
    const webp = $c.find('source[type="image/webp"]');
    const badge = $c.find(".badge");
    const mono = $c.find(".mono");
    const chips = [];
    let qsChip = null;
    $c.find(".chips .chip").each((_, ch) => {
      const text = cleanText($(ch).text());
      if ($(ch).hasClass("qs")) {
        qsChip = text;
      } else {
        chips.push(text);
      }
    });

    items.push({
      slug: slugMatch ? slugMatch[1] : "",
      name: cleanText($c.find("h3").text()),
      searchName: cleanText($c.attr("data-name") || ""),
      countryKey: $c.attr("data-country") || "",
      countryLabel: $c.attr("data-countryl") || $c.attr("data-country") || "",
      cityKey: $c.attr("data-city") || "",
      cityLabel: $c.attr("data-cityl") || $c.attr("data-city") || "",
      type: $c.attr("data-type") || "",
      typeBadge: cleanText(badge.text()),
      isPublic: badge.hasClass("hk"),
      alias: $c.attr("data-alias") || "",
      med: $c.attr("data-med") === "1",
      eng: $c.attr("data-eng") === "1",
      en: $c.attr("data-en") === "1",
      house: $c.attr("data-house") === "1",
      qs: $c.attr("data-qs") || "9999",
      qsChip,
      photoWebp: webp.length ? resolveHref(webp.attr("srcset") || "", pageUrl) : null,
      photoJpg: img.length ? resolveHref(img.attr("src") || "", pageUrl) : null,
      monoText: mono.length ? cleanText(mono.text()) : null,
      locationText: stripSvgText($, $c.find("p.loc")),
      chips,
    });
  });

  const firstCardMore = stripSvgText($, grid.find("a.ucard .more").first());

  return {
    meta: extractMeta($),
    hero: {
      crumbs: extractCrumbs($, pageUrl),
      title: cleanText($("section.phead h1").text()),
      subtitle: cleanText($("section.phead p").text()),
    },
    filters: {
      searchPlaceholder: $("#q").attr("placeholder") || "",
      countryAria: $("#fcountry").attr("aria-label") || "",
      allCountriesLabel: cleanText($("#fcountry option").first().text()),
      countries,
      cityAria: $("#fcity").attr("aria-label") || "",
      allCitiesLabel: grid.attr("data-allcities") || cleanText($("#fcity option").first().text()),
      cities,
      sortAria: $("#fsort").attr("aria-label") || "",
      sortOptions,
      typeOptions,
      toggles,
      resetLabel: cleanText($("#reset").text()),
      unitLabel: grid.attr("data-unit") || "جامعة",
      loadMoreLabel: cleanText($("#loadmore").text()),
      emptyText: cleanText($("#empty").text()),
      moreLabel: firstCardMore,
    },
    items,
    cta: extractCta($, pageUrl),
  };
}

function extractUniversityDetail($, langObj, slug) {
  const pageUrl = `${langObj.prefix}/universities/${slug}/`;
  const uhero = $("main section.uhero");
  const fig = uhero.find("figure.uimg");
  const photo = fig.length
    ? {
        webp: resolveHref(fig.find('source[type="image/webp"]').attr("srcset") || "", pageUrl),
        jpg: resolveHref(fig.find("img").attr("src") || "", pageUrl),
        alt: fig.find("img").attr("alt") || "",
        captionHtml: fig.find("figcaption").length
          ? rewriteInlineHrefs($, fig.find("figcaption"), pageUrl)
          : null,
      }
    : null;

  const mono = uhero.find(".mono").first();
  const tags = uhero.find(".tags .badge");
  const typeBadgeEl = tags.eq(0);
  const locBadgeEl = tags.eq(1);

  const sideCard = $("aside.side .card").first();
  const facts = [];
  sideCard.find(".facts .fact").each((_, f) => {
    facts.push({
      label: cleanText($(f).find("span").text()),
      value: cleanText($(f).find("b").text()),
    });
  });

  const sideLinks = sideCard.find("a.btn");
  const miniLink = sideCard.find("p.mini a").first();
  const miniHref = miniLink.length ? resolveHref(miniLink.attr("href") || "", pageUrl) : null;
  const countrySlugMatch = miniHref ? miniHref.match(/\/countries\/([^/]+)\//) : null;

  const relatedSec = $("main section.sec.alt").first();
  const relatedSlugs = [];
  relatedSec.find(".ugrid a.ucard").each((_, u) => {
    const href = resolveHref($(u).attr("href") || "", pageUrl);
    const m = href.match(/\/universities\/([^/]+)\//);
    if (m) relatedSlugs.push(m[1]);
  });

  return {
    slug,
    meta: extractMeta($),
    crumbs: extractCrumbs($, pageUrl),
    photo,
    monoText: mono.length ? cleanText(mono.text()) : null,
    typeBadge: cleanText(typeBadgeEl.text()),
    isPublic: typeBadgeEl.hasClass("hk"),
    locationText: stripSvgText($, locBadgeEl),
    name: cleanText(uhero.find("h1").text()),
    subtitleEn: cleanText(uhero.find("p.en").text()) || null,
    articleSections: extractArticleSections($, $("article.prose").first(), pageUrl),
    sidebar: {
      title: cleanText(sideCard.find("h3").text()),
      facts,
      whatsappCta: sideLinks.eq(0).length
        ? {
            label: stripSvgText($, sideLinks.eq(0)),
            href: resolveHref(sideLinks.eq(0).attr("href") || "", pageUrl),
          }
        : null,
      applyCta: sideLinks.eq(1).length
        ? {
            label: stripSvgText($, sideLinks.eq(1)),
            href: resolveHref(sideLinks.eq(1).attr("href") || "", pageUrl),
          }
        : null,
      countryGuideHtml: sideCard.find("p.mini").length
        ? rewriteInlineHrefs($, sideCard.find("p.mini"), pageUrl)
        : null,
      countrySlug: countrySlugMatch ? countrySlugMatch[1] : null,
    },
    related: {
      title: cleanText(relatedSec.find(".sec-h h2").text()),
      moreLink: relatedSec.find(".sec-h a.link").length
        ? {
            label: stripSvgText($, relatedSec.find(".sec-h a.link")),
            href: resolveHref(relatedSec.find(".sec-h a.link").attr("href") || "", pageUrl),
          }
        : null,
      slugs: relatedSlugs,
    },
    cta: extractCta($, pageUrl),
  };
}

function extractCompare($, langObj) {
  const pageUrl = `${langObj.prefix}/compare/`;
  let universities = [];
  let labels = {
    pick: "اختر جامعة…",
    hint: "اختر جامعتين أو ثلاثًا لتظهر المقارنة هنا.",
    yes: "نعم",
    rows: [
      "النوع",
      "الدولة",
      "المدينة",
      "سنة التأسيس",
      "عدد الكليات",
      "الدراسة بالإنجليزية",
      "الدراسة بالتركية",
      "سكن طلابي",
      "طب بشري",
      "طب أسنان",
      "هندسة",
    ],
    note: "الرسوم والخصومات تتغير كل عام. اسألنا عن الأرقام الحالية لهذه الجامعات قبل أن تقرر.",
    lang: langObj.code,
  };

  $("script").each((_, s) => {
    const txt = $(s).html() || "";
    const m1 = txt.match(/window\.UNIS_COMPARE\s*=\s*(\[[\s\S]*?\]);/);
    if (m1) {
      universities = JSON.parse(m1[1]);
    }
    const m2 = txt.match(/window\.CMP_L\s*=\s*(\{[\s\S]*?\});/);
    if (m2) {
      labels = JSON.parse(m2[1]);
    }
  });

  const selectAriaLabels = [];
  $(".cmp-sel").each((_, sel) => {
    selectAriaLabels.push($(sel).attr("aria-label") || "");
  });

  return {
    meta: extractMeta($),
    hero: {
      crumbs: extractCrumbs($, pageUrl),
      title: cleanText($("section.phead h1").text()),
      subtitle: cleanText($("section.phead p").text()),
    },
    selectAriaLabels,
    hint: cleanText($(".cmp-hint").text()) || labels.hint,
    labels,
    universities,
    cta: extractCta($, pageUrl),
  };
}

function extractCountriesIndex($, langObj) {
  const pageUrl = `${langObj.prefix}/countries/`;
  const items = [];
  $("main .cgrid a.ccard").each((_, c) => {
    const $c = $(c);
    const href = resolveHref($c.attr("href") || "", pageUrl);
    const m = href.match(/\/countries\/([^/]+)\//);
    const meta = [];
    $c.find(".cmeta span").each((_, sp) => {
      const b = cleanText($(sp).find("b").text());
      const clone = $(sp).clone();
      clone.find("b").remove();
      meta.push({ value: b, label: cleanText(clone.text()) });
    });
    items.push({
      slug: m ? m[1] : "",
      code: cleanText($c.find(".ccode").text()),
      name: cleanText($c.find("h3").text()),
      description: cleanText($c.find("p").text()),
      meta,
      moreLabel: stripSvgText($, $c.find(".more")),
    });
  });

  return {
    meta: extractMeta($),
    hero: {
      crumbs: extractCrumbs($, pageUrl),
      title: cleanText($("section.phead h1").text()),
      subtitle: cleanText($("section.phead p").text()),
    },
    items,
    cta: extractCta($, pageUrl),
  };
}

function extractCountryDetail($, langObj, slug) {
  const pageUrl = `${langObj.prefix}/countries/${slug}/`;
  const chero = $("main section.chero");
  const stats = [];
  chero.find(".stats-row > div").each((_, d) => {
    stats.push({
      value: cleanText($(d).find("b").text()),
      label: cleanText($(d).find("span").text()),
    });
  });

  const sideCard = $("aside.side .card").first();
  const sideLinks = sideCard.find("a.btn");

  const unisSec = $("main .ugrid").closest("section");
  let universitiesSection = null;
  if (unisSec.length) {
    const slugs = [];
    unisSec.find("a.ucard").each((_, u) => {
      const href = resolveHref($(u).attr("href") || "", pageUrl);
      const m = href.match(/\/universities\/([^/]+)\//);
      if (m) slugs.push(m[1]);
    });
    universitiesSection = {
      title: cleanText(unisSec.find(".sec-h h2").text()),
      moreLink: unisSec.find(".sec-h a.link").length
        ? {
            label: stripSvgText($, unisSec.find(".sec-h a.link")),
            href: resolveHref(unisSec.find(".sec-h a.link").attr("href") || "", pageUrl),
          }
        : null,
      slugs,
    };
  }

  const blogSec = $("main .agrid").closest("section");
  let blogSection = null;
  if (blogSec.length) {
    const slugs = [];
    blogSec.find("a.acard").each((_, a) => {
      const href = resolveHref($(a).attr("href") || "", pageUrl);
      const m = href.match(/\/blog\/([^/]+)\//);
      if (m) slugs.push(m[1]);
    });
    blogSection = {
      title: cleanText(blogSec.find(".sec-h h2").text()),
      moreLink: blogSec.find(".sec-h a.link").length
        ? {
            label: stripSvgText($, blogSec.find(".sec-h a.link")),
            href: resolveHref(blogSec.find(".sec-h a.link").attr("href") || "", pageUrl),
          }
        : null,
      slugs,
    };
  }

  return {
    slug,
    meta: extractMeta($),
    crumbs: extractCrumbs($, pageUrl),
    code: cleanText(chero.find(".ccode").text()),
    title: cleanText(chero.find("h1").text()),
    subtitle: cleanText(chero.find(".chero-in p").text()),
    stats,
    articleSections: extractArticleSections($, $("article.prose").first(), pageUrl),
    sidebar: {
      title: cleanText(sideCard.find("h3").text()),
      description: cleanText(sideCard.find("p").first().text()),
      whatsappCta: sideLinks.eq(0).length
        ? {
            label: stripSvgText($, sideLinks.eq(0)),
            href: resolveHref(sideLinks.eq(0).attr("href") || "", pageUrl),
          }
        : null,
      applyCta: sideLinks.eq(1).length
        ? {
            label: stripSvgText($, sideLinks.eq(1)),
            href: resolveHref(sideLinks.eq(1).attr("href") || "", pageUrl),
          }
        : null,
    },
    universitiesSection,
    blogSection,
    cta: extractCta($, pageUrl),
  };
}

function extractMajors($, langObj) {
  const pageUrl = `${langObj.prefix}/majors/`;
  const tabs = [];
  $("#mtabs button").each((_, btn) => {
    const $b = $(btn);
    const count = cleanText($b.find("small").text());
    const clone = $b.clone();
    clone.find("small").remove();
    tabs.push({
      value: $b.attr("data-v") || "",
      label: cleanText(clone.text()),
      count: count ? parseInt(count, 10) : null,
    });
  });

  const items = [];
  $("#mgrid .mcard").each((_, c) => {
    const $c = $(c);
    const cta = $c.find("a.more").first();
    items.push({
      branch: $c.attr("data-branch") || cleanText($c.find(".mb").text()),
      name: cleanText($c.find("h3").text()),
      description: cleanText($c.find("p").text()),
      ctaLabel: stripSvgText($, cta),
      ctaHref: resolveHref(cta.attr("href") || "", pageUrl),
    });
  });

  const degLink = $(".count-row a.more").first();

  return {
    meta: extractMeta($),
    hero: {
      crumbs: extractCrumbs($, pageUrl),
      title: cleanText($("section.phead h1").text()),
      subtitle: cleanText($("section.phead p").text()),
    },
    searchPlaceholder: $("#mq").attr("placeholder") || "",
    unitLabel: $("#mgrid").attr("data-unit") || "تخصص",
    degreesLink: degLink.length
      ? {
          label: stripSvgText($, degLink),
          href: resolveHref(degLink.attr("href") || "", pageUrl),
        }
      : null,
    tabs,
    items,
    cta: extractCta($, pageUrl),
  };
}

function extractDegrees($, langObj) {
  const pageUrl = `${langObj.prefix}/degrees/`;
  const items = [];
  $("main .mgrid .mcard").each((_, c) => {
    const $c = $(c);
    const reqs = [];
    $c.find("ul li").each((_, li) => reqs.push(cleanText($(li).text())));
    const cta = $c.find("a.more").first();
    const ps = $c.children("p");
    items.push({
      badge: cleanText($c.find(".mb").text()),
      title: cleanText($c.find("h3").text()),
      description: cleanText(ps.eq(0).text()),
      requirements: reqs,
      durationNote: cleanText($c.find("small").text()),
      ctaLabel: stripSvgText($, cta),
      ctaHref: resolveHref(cta.attr("href") || "", pageUrl),
    });
  });

  return {
    meta: extractMeta($),
    hero: {
      crumbs: extractCrumbs($, pageUrl),
      title: cleanText($("section.phead h1").text()),
      subtitle: cleanText($("section.phead p").text()),
    },
    items,
    cta: extractCta($, pageUrl),
  };
}

function extractTestsIndex($, langObj) {
  const pageUrl = `${langObj.prefix}/tests/`;
  const groups = [];
  $("main section.sec .wrap h2.gh").each((_, h2) => {
    const $h2 = $(h2);
    const tgrid = $h2.next(".tgrid");
    const items = [];
    tgrid.find("a.tcard").each((_, c) => {
      const $c = $(c);
      const href = resolveHref($c.attr("href") || "", pageUrl);
      const m = href.match(/\/tests\/([^/]+)\//);
      items.push({
        slug: m ? m[1] : "",
        code: cleanText($c.find(".tn").text()),
        title: cleanText($c.find("h3").text()),
        summary: cleanText($c.find("p").text()),
        moreLabel: stripSvgText($, $c.find(".more")),
      });
    });
    groups.push({ title: cleanText($h2.text()), items });
  });

  return {
    meta: extractMeta($),
    hero: {
      crumbs: extractCrumbs($, pageUrl),
      title: cleanText($("section.phead h1").text()),
      subtitle: cleanText($("section.phead p").text()),
    },
    groups,
    cta: extractCta($, pageUrl),
  };
}

function extractTestDetail($, langObj, slug) {
  const pageUrl = `${langObj.prefix}/tests/${slug}/`;
  const phead = $("main section.phead");
  const sideCard = $("aside.side .card").first();
  const sideCta = sideCard.find("a.btn").first();
  const relSec = $("main section.sec.alt").first();
  const relItems = [];
  relSec.find("a.tcard").each((_, c) => {
    const $c = $(c);
    const href = resolveHref($c.attr("href") || "", pageUrl);
    const m = href.match(/\/tests\/([^/]+)\//);
    relItems.push({
      slug: m ? m[1] : "",
      code: cleanText($c.find(".tn").text()),
      title: cleanText($c.find("h3").text()),
    });
  });

  return {
    slug,
    meta: extractMeta($),
    crumbs: extractCrumbs($, pageUrl),
    code: cleanText(phead.find(".tn").text()),
    title: cleanText(phead.find("h1").text()),
    subtitleEn: cleanText(phead.find("p.en2").text()) || null,
    articleSections: extractArticleSections($, $("article.prose").first(), pageUrl),
    sidebar: {
      title: cleanText(sideCard.find("h3").text()),
      description: cleanText(sideCard.find("p").text()),
      whatsappCta: sideCta.length
        ? {
            label: stripSvgText($, sideCta),
            href: resolveHref(sideCta.attr("href") || "", pageUrl),
          }
        : null,
    },
    related: {
      title: cleanText(relSec.find(".sec-h h2").text()),
      moreLink: relSec.find(".sec-h a.link").length
        ? {
            label: stripSvgText($, relSec.find(".sec-h a.link")),
            href: resolveHref(relSec.find(".sec-h a.link").attr("href") || "", pageUrl),
          }
        : null,
      items: relItems,
    },
    cta: extractCta($, pageUrl),
  };
}

function extractServices($, langObj) {
  const pageUrl = `${langObj.prefix}/services/`;
  const groups = [];
  $("main section.sec")
    .first()
    .find("h2.gh")
    .each((_, h2) => {
      const $h2 = $(h2);
      const grid = $h2.next(".svcgrid");
      const items = [];
      grid.find(".svc").each((_, s) => {
        items.push({
          title: cleanText($(s).find("h3").text()),
          description: cleanText($(s).find("p").text()),
        });
      });
      groups.push({ title: cleanText($h2.text()), items });
    });

  return {
    meta: extractMeta($),
    hero: {
      crumbs: extractCrumbs($, pageUrl),
      title: cleanText($("section.phead h1").text()),
      subtitle: cleanText($("section.phead p").text()),
    },
    groups,
    packages: extractPackages($, $("section#packages"), pageUrl),
    cta: extractCta($, pageUrl),
  };
}

function extractProcess($, langObj) {
  const pageUrl = `${langObj.prefix}/process/`;
  const steps = [];
  $("main .mgrid .mcard").each((_, c) => {
    steps.push({
      number: cleanText($(c).find(".mb").text()),
      title: cleanText($(c).find("h3").text()),
      description: cleanText($(c).find("p").text()),
    });
  });

  const reqCard = $("main section.sec .wrap > .mcard").last();
  const reqItems = [];
  reqCard.find("ul li").each((_, li) => reqItems.push(cleanText($(li).text())));
  const faqLink = reqCard.find("a.more").first();

  return {
    meta: extractMeta($),
    hero: {
      crumbs: extractCrumbs($, pageUrl),
      title: cleanText($("section.phead h1").text()),
      subtitle: cleanText($("section.phead p").text()),
    },
    steps,
    requirementsCard: {
      title: cleanText(reqCard.find("h3").text()),
      items: reqItems,
      note: cleanText(reqCard.find("small").text()),
      faqLink: faqLink.length
        ? {
            label: stripSvgText($, faqLink),
            href: resolveHref(faqLink.attr("href") || "", pageUrl),
          }
        : null,
    },
    cta: extractCta($, pageUrl),
  };
}

function extractBlogIndex($, langObj) {
  const pageUrl = `${langObj.prefix}/blog/`;
  const categories = [];
  $("#btabs button").each((_, btn) => {
    categories.push({
      value: $(btn).attr("data-v") || "",
      label: cleanText($(btn).text()),
    });
  });

  const items = [];
  $("#bloggrid a.acard").each((_, c) => {
    const $c = $(c);
    const href = resolveHref($c.attr("href") || "", pageUrl);
    const m = href.match(/\/blog\/([^/]+)\//);
    items.push({
      slug: m ? m[1] : "",
      category: $c.attr("data-cat") || cleanText($c.find(".mb").text()),
      title: cleanText($c.find("h3").text()),
      excerpt: cleanText($c.find("p").text()),
      readTime: cleanText($c.find(".meta").text()),
    });
  });

  return {
    meta: extractMeta($),
    hero: {
      crumbs: extractCrumbs($, pageUrl),
      title: cleanText($("section.phead h1").text()),
      subtitle: cleanText($("section.phead p").text()),
    },
    categories,
    items,
    cta: extractCta($, pageUrl),
  };
}

function extractBlogArticle($, langObj, slug) {
  const pageUrl = `${langObj.prefix}/blog/${slug}/`;
  const phead = $("main section.phead");
  const sideCard = $("aside.side .card").first();
  const sideCta = sideCard.find("a.btn").first();
  const relSec = $("main section.sec.alt").first();
  const relItems = [];
  relSec.find("a.acard").each((_, c) => {
    const $c = $(c);
    const href = resolveHref($c.attr("href") || "", pageUrl);
    const m = href.match(/\/blog\/([^/]+)\//);
    relItems.push({
      slug: m ? m[1] : "",
      category: cleanText($c.find(".mb").text()),
      title: cleanText($c.find("h3").text()),
    });
  });

  return {
    slug,
    meta: extractMeta($),
    crumbs: extractCrumbs($, pageUrl),
    category: cleanText(phead.find(".mb").text()),
    title: cleanText(phead.find("h1").text()),
    readTime: cleanText(phead.find("p").text()),
    articleSections: extractArticleSections($, $("article.prose").first(), pageUrl),
    sidebar: {
      title: cleanText(sideCard.find("h3").text()),
      description: cleanText(sideCard.find("p").text()),
      whatsappCta: sideCta.length
        ? {
            label: stripSvgText($, sideCta),
            href: resolveHref(sideCta.attr("href") || "", pageUrl),
          }
        : null,
    },
    related: {
      title: cleanText(relSec.find(".sec-h h2").text()),
      items: relItems,
    },
    cta: extractCta($, pageUrl),
  };
}

function extractFaq($, langObj) {
  const pageUrl = `${langObj.prefix}/faq/`;
  const groups = [];
  $("main section.sec h2.gh").each((_, h2) => {
    const $h2 = $(h2);
    const faqDiv = $h2.next(".faq");
    const items = [];
    faqDiv.find("details").each((_, d) => {
      const $d = $(d);
      const q = cleanText($d.find("summary").text());
      const clone = $d.clone();
      clone.find("summary").remove();
      items.push({
        question: q,
        answerHtml: rewriteInlineHrefs($, clone, pageUrl),
      });
    });
    groups.push({ title: cleanText($h2.text()), items });
  });

  return {
    meta: extractMeta($),
    hero: {
      crumbs: extractCrumbs($, pageUrl),
      title: cleanText($("section.phead h1").text()),
      subtitle: cleanText($("section.phead p").text()),
    },
    groups,
    cta: extractCta($, pageUrl),
  };
}

function extractAbout($, langObj) {
  const pageUrl = `${langObj.prefix}/about/`;
  const values = [];
  $("main .values > div").each((_, d) => {
    values.push({
      title: cleanText($(d).find("b").text()),
      description: cleanText($(d).find("span").text()),
    });
  });

  const svcSec = $("main .svcgrid").closest("section");
  const svcItems = [];
  svcSec.find(".svc").each((_, s) => {
    svcItems.push({
      title: cleanText($(s).find("h3").text()),
      description: cleanText($(s).find("p").text()),
    });
  });

  return {
    meta: extractMeta($),
    hero: {
      crumbs: extractCrumbs($, pageUrl),
      title: cleanText($("section.phead h1").text()),
      subtitle: cleanText($("section.phead p").text()),
    },
    articleSections: extractArticleSections($, $("main .prose").first(), pageUrl),
    values,
    servicesSection: {
      title: cleanText(svcSec.find(".sec-h h2").text()),
      moreLink: svcSec.find(".sec-h a.link").length
        ? {
            label: stripSvgText($, svcSec.find(".sec-h a.link")),
            href: resolveHref(svcSec.find(".sec-h a.link").attr("href") || "", pageUrl),
          }
        : null,
      items: svcItems,
    },
    cta: extractCta($, pageUrl),
  };
}

function extractSidebarCards($) {
  const cards = [];
  $(".side-info .card").each((_, c) => {
    const $c = $(c);
    const ol = $c.find("ol.steps");
    const ul = $c.find("ul.tick");
    if (ol.length) {
      const items = [];
      ol.find("li").each((_, li) => {
        items.push({
          number: cleanText($(li).find("span.n").text()),
          text: cleanText($(li).find("p").text()),
        });
      });
      cards.push({ title: cleanText($c.find("h3").text()), type: "steps", items });
    } else if (ul.length) {
      const items = [];
      ul.find("li").each((_, li) => items.push(stripSvgText($, li)));
      cards.push({ title: cleanText($c.find("h3").text()), type: "tick", items });
    }
  });
  return cards;
}

function extractContact($, langObj) {
  const pageUrl = `${langObj.prefix}/contact/`;
  const directBtn = $(".side-info > a.btn").first();
  return {
    meta: extractMeta($),
    hero: {
      crumbs: extractCrumbs($, pageUrl),
      title: cleanText($("section.phead h1").text()),
      subtitle: cleanText($("section.phead p").text()),
    },
    form: extractForm($, $("form#applyform")),
    sidebarCards: extractSidebarCards($),
    directWhatsappCta: directBtn.length
      ? {
          label: stripSvgText($, directBtn),
          href: resolveHref(directBtn.attr("href") || "", pageUrl),
        }
      : null,
  };
}

function extractAgentJoin($, langObj) {
  const pageUrl = `${langObj.prefix}/agent-join/`;
  return {
    meta: extractMeta($),
    hero: {
      crumbs: extractCrumbs($, pageUrl),
      title: cleanText($("section.phead h1").text()),
      subtitle: cleanText($("section.phead p").text()),
    },
    form: extractForm($, $("form#applyform")),
    sidebarCards: extractSidebarCards($),
  };
}

function getSubdirs(dirPath) {
  if (!fs.existsSync(dirPath)) return [];
  return fs
    .readdirSync(dirPath, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(dirPath, d.name, "index.html")))
    .map((d) => d.name)
    .sort();
}

function writeJson(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
}

function listAllSourceHtmlFiles(dir, result = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    if (e.name === ".git" || e.name === "edugate-nextjs" || e.name === "node_modules") continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      listAllSourceHtmlFiles(full, result);
    } else if (e.isFile() && e.name.endsWith(".html")) {
      result.push(path.normalize(full));
    }
  }
  return result;
}

function main() {
  const startedAt = Date.now();
  const manifest = {
    extractedAt: new Date().toISOString(),
    languages: {},
    totals: {
      htmlFilesDiscovered: 0,
      htmlFilesParsed: 0,
      unparsedFiles: [],
      universitiesPerLang: {},
      countriesPerLang: {},
      testsPerLang: {},
      blogArticlesPerLang: {},
      majorsPerLang: {},
    },
  };

  for (const langObj of LANGS) {
    const langBase = langObj.code === "ar" ? SOURCE_ROOT : path.join(SOURCE_ROOT, langObj.code);
    const outDir = path.join(DATA_ROOT, langObj.code);
    fs.mkdirSync(outDir, { recursive: true });

    // 1. Home + Site Chrome
    const $home = readHtml(path.join(langBase, "index.html"));
    writeJson(path.join(outDir, "site.json"), extractSiteChrome($home, langObj));
    writeJson(path.join(outDir, "home.json"), extractHome($home, langObj));

    // 2. Universities index + all 251 university detail pages
    const $unisIndex = readHtml(path.join(langBase, "universities", "index.html"));
    const unisIndexData = extractUniversitiesIndex($unisIndex, langObj);
    writeJson(path.join(outDir, "universities-index.json"), unisIndexData);

    const uniSlugs = getSubdirs(path.join(langBase, "universities"));
    const uniDetails = {};
    for (const slug of uniSlugs) {
      const $u = readHtml(path.join(langBase, "universities", slug, "index.html"));
      uniDetails[slug] = extractUniversityDetail($u, langObj, slug);
    }
    writeJson(path.join(outDir, "universities-details.json"), uniDetails);

    // 3. Compare
    const $compare = readHtml(path.join(langBase, "compare", "index.html"));
    writeJson(path.join(outDir, "compare.json"), extractCompare($compare, langObj));

    // 4. Countries index + all 13 country detail pages
    const $countriesIndex = readHtml(path.join(langBase, "countries", "index.html"));
    const countrySlugs = getSubdirs(path.join(langBase, "countries"));
    const countryDetails = {};
    for (const slug of countrySlugs) {
      const $c = readHtml(path.join(langBase, "countries", slug, "index.html"));
      countryDetails[slug] = extractCountryDetail($c, langObj, slug);
    }
    writeJson(path.join(outDir, "countries.json"), {
      index: extractCountriesIndex($countriesIndex, langObj),
      details: countryDetails,
    });

    // 5. Majors
    const $majors = readHtml(path.join(langBase, "majors", "index.html"));
    const majorsData = extractMajors($majors, langObj);
    writeJson(path.join(outDir, "majors.json"), majorsData);

    // 6. Degrees
    const $degrees = readHtml(path.join(langBase, "degrees", "index.html"));
    writeJson(path.join(outDir, "degrees.json"), extractDegrees($degrees, langObj));

    // 7. Tests index + all 14 test detail pages
    const $testsIndex = readHtml(path.join(langBase, "tests", "index.html"));
    const testSlugs = getSubdirs(path.join(langBase, "tests"));
    const testDetails = {};
    for (const slug of testSlugs) {
      const $t = readHtml(path.join(langBase, "tests", slug, "index.html"));
      testDetails[slug] = extractTestDetail($t, langObj, slug);
    }
    writeJson(path.join(outDir, "tests.json"), {
      index: extractTestsIndex($testsIndex, langObj),
      details: testDetails,
    });

    // 8. Services
    const $services = readHtml(path.join(langBase, "services", "index.html"));
    writeJson(path.join(outDir, "services.json"), extractServices($services, langObj));

    // 9. Process
    const $process = readHtml(path.join(langBase, "process", "index.html"));
    writeJson(path.join(outDir, "process.json"), extractProcess($process, langObj));

    // 10. Blog index + all blog articles
    const $blogIndex = readHtml(path.join(langBase, "blog", "index.html"));
    const blogSlugs = getSubdirs(path.join(langBase, "blog"));
    const blogArticles = {};
    for (const slug of blogSlugs) {
      const $b = readHtml(path.join(langBase, "blog", slug, "index.html"));
      blogArticles[slug] = extractBlogArticle($b, langObj, slug);
    }
    writeJson(path.join(outDir, "blog.json"), {
      index: extractBlogIndex($blogIndex, langObj),
      articles: blogArticles,
    });

    // 11. FAQ
    const $faq = readHtml(path.join(langBase, "faq", "index.html"));
    writeJson(path.join(outDir, "faq.json"), extractFaq($faq, langObj));

    // 12. About
    const $about = readHtml(path.join(langBase, "about", "index.html"));
    writeJson(path.join(outDir, "about.json"), extractAbout($about, langObj));

    // 13. Contact
    const $contact = readHtml(path.join(langBase, "contact", "index.html"));
    writeJson(path.join(outDir, "contact.json"), extractContact($contact, langObj));

    // 14. Agent Join
    const $agentJoin = readHtml(path.join(langBase, "agent-join", "index.html"));
    writeJson(path.join(outDir, "agent-join.json"), extractAgentJoin($agentJoin, langObj));

    const langPageCount =
      1 + // home
      1 + uniSlugs.length + // universities
      1 + // compare
      1 + countrySlugs.length + // countries
      1 + // majors
      1 + // degrees
      1 + testSlugs.length + // tests
      1 + // services
      1 + // process
      1 + blogSlugs.length + // blog
      1 + // faq
      1 + // about
      1 + // contact
      1; // agent-join

    manifest.languages[langObj.code] = {
      dir: langObj.dir,
      prefix: langObj.prefix || "/",
      totalPages: langPageCount,
      universities: uniSlugs.length,
      countries: countrySlugs.length,
      tests: testSlugs.length,
      blogArticles: blogSlugs.length,
      majors: majorsData.items.length,
      staticPages: 14, // top-level section pages (home + 13 sections)
    };
    manifest.totals.universitiesPerLang[langObj.code] = uniSlugs.length;
    manifest.totals.countriesPerLang[langObj.code] = countrySlugs.length;
    manifest.totals.testsPerLang[langObj.code] = testSlugs.length;
    manifest.totals.blogArticlesPerLang[langObj.code] = blogSlugs.length;
    manifest.totals.majorsPerLang[langObj.code] = majorsData.items.length;
  }

  const allSourceHtml = listAllSourceHtmlFiles(SOURCE_ROOT);
  const unparsed = allSourceHtml.filter((f) => !visitedFiles.has(f));

  manifest.totals.htmlFilesDiscovered = allSourceHtml.length;
  manifest.totals.htmlFilesParsed = visitedFiles.size;
  manifest.totals.unparsedFiles = unparsed.map((f) => path.relative(SOURCE_ROOT, f));

  writeJson(path.join(DATA_ROOT, "manifest.json"), manifest);

  const elapsed = ((Date.now() - startedAt) / 1000).toFixed(2);
  console.log(`\n=== Extraction Complete in ${elapsed}s ===`);
  console.log(`Discovered HTML files : ${allSourceHtml.length}`);
  console.log(`Parsed HTML files     : ${visitedFiles.size}`);
  console.log(`Unparsed HTML files   : ${unparsed.length}`);
  if (unparsed.length > 0) {
    console.error("UNPARSED:", unparsed);
    process.exitCode = 1;
  }
  console.table(manifest.languages);
}

main();
