#!/usr/bin/env node
/**
 * Site audit. Run after `pnpm build`; reads the static export in out/.
 *
 * Fails (exit 1) on:
 *   - an internal link, image or asset that does not resolve to a built file
 *   - an in-page or cross-page #anchor with no matching id
 *   - a page missing <title>, meta description or canonical, or with a
 *     duplicate title/description, or without exactly one <h1>
 *   - a page in the sitemap that was not built, or a built page not in the sitemap
 *   - an indexable page that no other page links to (orphan)
 *
 * Reports (does not fail) every [NEEDS FACT] marker still on the site:
 * `--facts` makes those fail too, for the release gate.
 */
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "out");
const STRICT_FACTS = process.argv.includes("--facts");

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(full)));
    else out.push(full);
  }
  return out;
}
const exists = async (p) => { try { return (await stat(p)).isFile(); } catch { return false; } };

const files = await walk(OUT).catch(() => { console.error("out/ not found. Run `pnpm build` first."); process.exit(1); });
const htmlFiles = files.filter((f) => f.endsWith(".html"));
const urlOf = (f) => { const rel = "/" + path.relative(OUT, f).split(path.sep).join("/"); return rel.endsWith("/index.html") ? rel.slice(0, -"index.html".length) : rel === "/index.html" ? "/" : rel; };

const pages = new Map(); // url -> { html, ids }
for (const f of htmlFiles) {
  const html = await readFile(f, "utf8");
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  pages.set(urlOf(f), { html, ids, file: f });
}

const problems = [];
const inbound = new Map([...pages.keys()].map((u) => [u, new Set()]));
const facts = [];
const NOINDEX = new Set(["/404.html", "/404/", "/_not-found/"]);

async function resolves(target) {
  const clean = decodeURIComponent(target);
  if (pages.has(clean)) return true;
  if (!clean.endsWith("/") && pages.has(clean + "/")) return true;
  return exists(path.join(OUT, clean));
}

for (const [url, { html }] of pages) {
  if (NOINDEX.has(url)) continue;
  const body = html.replace(/<script[\s\S]*?<\/script>/g, "");
  const refs = [...body.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, "&"));
  for (const ref of refs) {
    if (/^(https?:|mailto:|tel:|data:|#$)/.test(ref) || ref.startsWith("//")) continue;
    const [rawPath, hash] = ref.split("#");
    const target = rawPath === "" ? url : rawPath.startsWith("/") ? rawPath.split("?")[0] : new URL(rawPath, "https://x" + url).pathname;
    if (!(await resolves(target))) { problems.push(`${url}: broken link -> ${ref}`); continue; }
    const key = pages.has(target) ? target : pages.has(target + "/") ? target + "/" : null;
    if (key && key !== url) inbound.get(key).add(url);
    if (hash && key && !pages.get(key).ids.has(decodeURIComponent(hash))) problems.push(`${url}: missing anchor -> ${ref}`);
  }
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  const canon = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  const h1 = (body.match(/<h1[\s>]/g) ?? []).length;
  if (!title) problems.push(`${url}: no <title>`);
  if (!desc) problems.push(`${url}: no meta description`);
  else if (desc.length < 50 || desc.length > 200) problems.push(`${url}: meta description is ${desc.length} chars (want 50-200)`);
  if (!canon) problems.push(`${url}: no canonical`);
  else if (new URL(canon).pathname !== url) problems.push(`${url}: canonical points at ${new URL(canon).pathname}`);
  if (h1 !== 1) problems.push(`${url}: ${h1} <h1> elements (want 1)`);
  pages.get(url).title = title; pages.get(url).desc = desc;
  for (const m of body.matchAll(/\[NEEDS FACT: (?:<!-- -->)?([^\]<]+)/g)) facts.push(`${url}: ${m[1]}`);
}

for (const field of ["title", "desc"]) {
  const seen = new Map();
  for (const [url, p] of pages) { if (NOINDEX.has(url) || !p[field]) continue; if (seen.has(p[field])) problems.push(`${url}: duplicate ${field} with ${seen.get(p[field])}`); else seen.set(p[field], url); }
}

const sitemap = await readFile(path.join(OUT, "sitemap.xml"), "utf8").catch(() => "");
const inSitemap = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname));
for (const u of inSitemap) if (!pages.has(u)) problems.push(`sitemap: ${u} is listed but was not built`);
for (const u of pages.keys()) {
  if (NOINDEX.has(u)) continue;
  if (!inSitemap.has(u)) problems.push(`${u}: built but missing from the sitemap`);
  if (u !== "/" && inbound.get(u).size === 0) problems.push(`${u}: orphan, no other page links to it`);
}
for (const f of ["robots.txt", "llms.txt", "og.png", "_redirects", "_headers", "changelog/feed.xml", "blog/feed.xml"]) if (!(await exists(path.join(OUT, f)))) problems.push(`missing file: /${f}`);

const indexable = [...pages.keys()].filter((u) => !NOINDEX.has(u));
console.log(`Pages: ${indexable.length}   Sitemap entries: ${inSitemap.size}`);
const least = indexable.filter((u) => u !== "/").map((u) => [inbound.get(u).size, u]).sort((a, b) => a[0] - b[0]).slice(0, 5);
console.log(`Fewest inbound internal links: ${least.map(([n, u]) => `${u} (${n})`).join(", ")}`);
if (facts.length) { console.log(`\nOpen facts (${facts.length}):`); for (const f of facts) console.log(`  - ${f}`); }
if (problems.length) { console.error(`\nProblems (${problems.length}):`); for (const p of problems) console.error(`  x ${p}`); }
else console.log("\nNo broken links, anchors, SEO gaps or orphans.");
process.exit(problems.length || (STRICT_FACTS && facts.length) ? 1 : 0);
