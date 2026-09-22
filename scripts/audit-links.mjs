#!/usr/bin/env node
/**
 * Link audit — walks every .tsx/.ts source file under app/, components/, lib/
 * and confirms every internal href has a matching built page. Run after
 * `pnpm build`.
 *
 *   node scripts/audit-links.mjs
 *
 * Exits non-zero if any internal link fails to resolve, listing each
 * broken link grouped by the page it lives on.
 */

import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const APP_DIR = path.join(ROOT, "app");

async function walk(dir, predicate) {
  const out = [];
  const stack = [dir];
  while (stack.length) {
    const d = stack.pop();
    let entries;
    try {
      entries = await readdir(d, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of entries) {
      const full = path.join(d, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === "node_modules" || entry.name === "Archive" || entry.name.startsWith(".")) continue;
        stack.push(full);
      } else if (entry.isFile() && predicate(full)) {
        out.push(full);
      }
    }
  }
  return out;
}

async function collectStaticRoutes() {
  const routes = new Set();
  const stack = [APP_DIR];
  while (stack.length) {
    const dir = stack.pop();
    let entries;
    try {
      entries = await readdir(dir, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name.startsWith("_") || entry.name.startsWith(".")) continue;
        // Dynamic segments: handled separately
        if (entry.name.startsWith("[") && entry.name.endsWith("]")) continue;
        stack.push(full);
      } else if (entry.isFile() && entry.name === "page.tsx") {
        const rel = path.relative(APP_DIR, dir);
        let route = rel === "" ? "/" : "/" + rel.split(path.sep).join("/");
        if (route !== "/" && !route.endsWith("/")) route += "/";
        routes.add(route);
      }
    }
  }
  return routes;
}

async function readContentList(rel, pattern) {
  const full = path.join(ROOT, rel);
  let txt = "";
  try {
    txt = await readFile(full, "utf8");
  } catch {
    return [];
  }
  const re = new RegExp(pattern, "g");
  const out = [];
  let m;
  while (true) {
    m = re.exec(txt);
    if (m === null) break;
    out.push(m[1]);
  }
  return out;
}

async function collectDynamicRoutes(routes) {
  // STACKS — entries shaped { slug: "...", ... }
  const stackSlugs = await readContentList(
    "lib/content/stacks.ts",
    'slug:\\s*"([^"]+)"',
  );
  // MIGRATIONS — same shape
  const migrationSlugs = await readContentList(
    "lib/content/migrations.ts",
    'slug:\\s*"([^"]+)"',
  );
  // COMPARES — same shape
  const compareSlugs = await readContentList(
    "lib/content/compares.ts",
    'slug:\\s*"([^"]+)"',
  );
  // BLOG POSTS
  const blogSlugs = await readContentList("lib/blog.ts", 'slug:\\s*"([^"]+)"');

  for (const s of stackSlugs) routes.add(`/solutions/${s}/`);
  for (const s of migrationSlugs) routes.add(`/solutions/migrate-from-${s}/`);
  for (const s of compareSlugs) routes.add(`/compare/optivian-vs-${s}/`);
  for (const s of blogSlugs) routes.add(`/blog/${s}/`);

  routes.add("/llms.txt");
  routes.add("/robots.txt");
  routes.add("/sitemap.xml");
  routes.add("/blog/rss.xml");
  routes.add("/opengraph-image");
}

async function collectReferencedHrefs() {
  const sources = await walk(ROOT, (f) => /\.(tsx?|mjs)$/.test(f) && !f.includes("node_modules") && !f.includes(".next"));
  const refs = new Map();
  for (const file of sources) {
    const text = await readFile(file, "utf8");
    const re = /(?:href|to)=\{?["'`](\/[^"'`?#\s]*)["'`]\}?/g;
    let m;
    while (true) {
      m = re.exec(text);
      if (m === null) break;
      const href = m[1];
      // Skip template-literal expressions — those resolve dynamically at
      // render time. We enumerate the dynamic data sources separately.
      if (href.includes("${")) continue;
      const clean = href.split("#")[0].split("?")[0];
      if (!clean.startsWith("/")) continue;
      if (!refs.has(clean)) refs.set(clean, new Set());
      refs.get(clean).add(path.relative(ROOT, file));
    }
  }
  return refs;
}

function normalise(href) {
  if (href === "") return "/";
  if (href === "/") return "/";
  if (/\.[a-z0-9]+$/i.test(href)) return href;
  if (!href.endsWith("/")) return href + "/";
  return href;
}

async function main() {
  const routes = await collectStaticRoutes();
  await collectDynamicRoutes(routes);
  const refs = await collectReferencedHrefs();

  const known = new Set(routes);
  // Static files that ship in /public
  known.add("/favicon.svg");
  known.add("/favicon.ico");
  known.add("/site.webmanifest");
  known.add("/.well-known/security.txt");
  // Apple touch icon — referenced by metadata but optional
  known.add("/apple-touch-icon.png");

  const broken = [];
  for (const [href, sourceSet] of refs) {
    const normal = normalise(href);
    if (normal.startsWith("/_next/")) continue;
    if (normal.startsWith("/api/")) continue;
    if (!known.has(normal)) {
      broken.push({ href, normal, sources: [...sourceSet] });
    }
  }

  console.log(`Routes discovered: ${routes.size}`);
  console.log(`Internal hrefs found: ${refs.size}`);
  if (broken.length === 0) {
    console.log("PASS — no broken internal links.");
    process.exit(0);
  }

  console.error(`FAIL — ${broken.length} broken internal links:`);
  for (const b of broken) {
    console.error(`  ${b.href}  →  ${b.normal}`);
    for (const s of b.sources) console.error(`    in ${s}`);
  }
  process.exit(1);
}

main().catch((e) => {
  console.error(e);
  process.exit(2);
});
