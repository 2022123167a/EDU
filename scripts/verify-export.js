#!/usr/bin/env node
const fs = require("fs");
const path = require("path");

const SOURCE_ROOT = path.resolve(__dirname, "..", "..");
const PROJECT_ROOT = path.resolve(__dirname, "..");
const OUT_ROOT = path.join(PROJECT_ROOT, "out");

function listHtmlRelative(root, base = root, out = []) {
  for (const e of fs.readdirSync(base, { withFileTypes: true })) {
    if (e.name === ".git" || e.name === "edugate-nextjs" || e.name === "node_modules") continue;
    const full = path.join(base, e.name);
    if (e.isDirectory()) {
      listHtmlRelative(root, full, out);
    } else if (e.isFile() && e.name.endsWith(".html")) {
      out.push(path.relative(root, full).replace(/\\/g, "/"));
    }
  }
  return out;
}

const sourcePages = listHtmlRelative(SOURCE_ROOT);
const missingPages = sourcePages.filter((rel) => !fs.existsSync(path.join(OUT_ROOT, rel)));

// Verify dir & lang on all 6 languages
const langChecks = {};
const expectedDirs = { ar: "rtl", en: "ltr", fa: "rtl", ru: "ltr", tk: "ltr", uz: "ltr" };
for (const [code, dir] of Object.entries(expectedDirs)) {
  const rel = code === "ar" ? "index.html" : `${code}/index.html`;
  const html = fs.readFileSync(path.join(OUT_ROOT, rel), "utf8");
  const okLang = html.includes(`lang="${code}"`);
  const okDir = html.includes(`dir="${dir}"`);
  const okRobots = html.includes('name="robots" content="index, follow"') && !html.includes("noindex");
  const okCanonical = html.includes(
    code === "ar"
      ? 'rel="canonical" href="https://edugatestudy.com/"'
      : `rel="canonical" href="https://edugatestudy.com/${code}/"`
  );
  const okHreflang = html.includes('hrefLang="x-default"') || html.includes('hreflang="x-default"');
  langChecks[code] = { okLang, okDir, okRobots, okCanonical, okHreflang };
}

// Verify nested detail page canonical + hreflang
const bilkentAr = fs.readFileSync(path.join(OUT_ROOT, "universities/bilkent/index.html"), "utf8");
const bilkentEn = fs.readFileSync(path.join(OUT_ROOT, "en/universities/bilkent/index.html"), "utf8");
const arOnlyBlog = fs.readFileSync(path.join(OUT_ROOT, "blog/study-turkey-for-egyptians/index.html"), "utf8");

const detailSeoChecks = {
  bilkentArCanonical: bilkentAr.includes('rel="canonical" href="https://edugatestudy.com/universities/bilkent/"'),
  bilkentEnCanonical: bilkentEn.includes('rel="canonical" href="https://edugatestudy.com/en/universities/bilkent/"'),
  bilkentHasAll6Hreflang: ["ar", "en", "fa", "ru", "tk", "uz"].every((c) =>
    bilkentAr.toLowerCase().includes(`hreflang="${c}"`)
  ),
  arOnlyBlogCanonical: arOnlyBlog.includes(
    'rel="canonical" href="https://edugatestudy.com/blog/study-turkey-for-egyptians/"'
  ),
  arOnlyBlogNoBrokenEnHreflang: !arOnlyBlog.toLowerCase().includes('hreflang="en"'),
};

// Verify required brand assets in out/assets/
const requiredAssets = [
  "assets/og.jpg",
  "assets/logo-full.png",
  "assets/icon-512.png",
  "assets/icon-192.png",
  "assets/favicon.png",
  "assets/mark.png",
  "assets/mark.webp",
  "assets/logo-full-white.png",
  "assets/logo-full-white.webp",
  "assets/manifest.webmanifest",
];
const missingAssets = requiredAssets.filter((a) => !fs.existsSync(path.join(OUT_ROOT, a)));

// Verify sensitive files NOT present anywhere in edugate-nextjs/
const safetyChecks = {
  noDocsInProject: !fs.existsSync(path.join(PROJECT_ROOT, "docs")),
  noDocsInPublic: !fs.existsSync(path.join(PROJECT_ROOT, "public", "docs")),
  noDocsInOut: !fs.existsSync(path.join(OUT_ROOT, "docs")),
  noSyncShInProject: !fs.existsSync(path.join(PROJECT_ROOT, "sync.sh")),
  noSyncShInOut: !fs.existsSync(path.join(OUT_ROOT, "sync.sh")),
};

const report = {
  sourcePagesCount: sourcePages.length,
  exportedMatchingPages: sourcePages.length - missingPages.length,
  missingPagesCount: missingPages.length,
  missingPages: missingPages.slice(0, 10),
  langChecks,
  detailSeoChecks,
  missingAssets,
  safetyChecks,
};

console.log(JSON.stringify(report, null, 2));

const allOk =
  missingPages.length === 0 &&
  missingAssets.length === 0 &&
  Object.values(langChecks).every((c) => Object.values(c).every(Boolean)) &&
  Object.values(detailSeoChecks).every(Boolean) &&
  Object.values(safetyChecks).every(Boolean);

if (!allOk) {
  console.error("VERIFICATION FAILED");
  process.exit(1);
}
console.log("\nALL CHECKS PASSED 100%!");
