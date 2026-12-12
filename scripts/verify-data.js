#!/usr/bin/env node
const fs = require("fs");
const path = require("path");

const DATA_ROOT = path.resolve(__dirname, "..", "data");
const LANGS = ["ar", "en", "fa", "ru", "tk", "uz"];

const issues = [];
let totalFiles = 0;
let totalBytes = 0;
let strayRel = 0;

for (const l of LANGS) {
  const dir = path.join(DATA_ROOT, l);
  const files = fs.readdirSync(dir);
  totalFiles += files.length;
  for (const f of files) {
    const full = path.join(dir, f);
    totalBytes += fs.statSync(full).size;
    const raw = fs.readFileSync(full, "utf8");
    const m = raw.match(/href=\\"(\.\.\/)/g);
    if (m) strayRel += m.length;
  }

  const read = (name) => JSON.parse(fs.readFileSync(path.join(dir, name), "utf8"));
  const site = read("site.json");
  const home = read("home.json");
  const uIdx = read("universities-index.json");
  const uDet = read("universities-details.json");
  const cmp = read("compare.json");
  const ctry = read("countries.json");
  const maj = read("majors.json");
  const deg = read("degrees.json");
  const tst = read("tests.json");
  const svc = read("services.json");
  const proc = read("process.json");
  const blog = read("blog.json");
  const faq = read("faq.json");
  const contact = read("contact.json");
  const agent = read("agent-join.json");

  if (!home.packages || home.packages.items.length !== 4) issues.push(`${l}: home packages != 4`);
  if (!svc.packages || svc.packages.items.length !== 4) issues.push(`${l}: svc packages != 4`);
  if (uIdx.items.length !== 251) issues.push(`${l}: uIdx != 251 (${uIdx.items.length})`);
  if (Object.keys(uDet).length !== 251) issues.push(`${l}: uDet != 251`);
  if (cmp.universities.length !== 251) issues.push(`${l}: cmp != 251`);
  if (ctry.index.items.length !== 13 || Object.keys(ctry.details).length !== 13)
    issues.push(`${l}: countries != 13`);
  if (maj.items.length !== 61) issues.push(`${l}: majors != 61`);
  if (deg.items.length !== 5) issues.push(`${l}: degrees != 5`);
  if (Object.keys(tst.details).length !== 14) issues.push(`${l}: tests != 14`);

  const faqCount = faq.groups.reduce((a, g) => a + g.items.length, 0);
  if (faqCount !== 24) issues.push(`${l}: faq != 24 (${faqCount})`);
  if (proc.steps.length !== 7) issues.push(`${l}: process steps != 7`);
  if (contact.form.fields.length < 5) issues.push(`${l}: contact fields < 5`);
  if (agent.form.fields.length < 5) issues.push(`${l}: agent fields < 5`);
  if (site.nav.length !== 9) issues.push(`${l}: nav != 9 (${site.nav.length})`);

  for (const [slug, u] of Object.entries(uDet)) {
    if (!u.name || !u.articleSections.length) issues.push(`${l}/uni/${slug}: empty`);
  }
  for (const [slug, b] of Object.entries(blog.articles)) {
    if (!b.title || !b.articleSections.length) issues.push(`${l}/blog/${slug}: empty`);
  }
  for (const [slug, c] of Object.entries(ctry.details)) {
    if (!c.title || !c.articleSections.length) issues.push(`${l}/country/${slug}: empty`);
  }
  for (const [slug, t] of Object.entries(tst.details)) {
    if (!t.title || !t.articleSections.length) issues.push(`${l}/test/${slug}: empty`);
  }
}

console.log(
  JSON.stringify(
    {
      totalJsonFiles: totalFiles + 1,
      totalSizeMB: +(totalBytes / 1024 / 1024).toFixed(2),
      strayRelativeLinks: strayRel,
      issueCount: issues.length,
      issues,
    },
    null,
    2
  )
);
if (issues.length > 0 || strayRel > 0) process.exit(1);
