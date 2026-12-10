// Smoke tests over the static export in out/. Run `npm run build` first (npm run check does both).
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

const OUT = path.join(process.cwd(), "out");
const SLUGS = ["ai-operations-platform", "radar-graphrag", "ez-lab", "consult-ai", "paathshaala"];

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    return d.isDirectory() ? walk(p) : [p];
  });
}

const htmlFiles = walk(OUT).filter((f) => f.endsWith(".html"));
const pages = htmlFiles.filter((f) => !f.endsWith("404.html") && !f.includes(`${path.sep}_not-found`));
const read = (f) => fs.readFileSync(f, "utf8");
const rel = (f) => "/" + path.relative(OUT, f).replace(/index\.html$/, "");

/** Resolve a site path to the file the static host would serve. */
function resolveFile(urlPath) {
  const clean = decodeURIComponent(urlPath.split("#")[0].split("?")[0]);
  const candidates = [path.join(OUT, clean), path.join(OUT, clean, "index.html"), path.join(OUT, `${clean}.html`)];
  return candidates.find((c) => fs.existsSync(c) && fs.statSync(c).isFile());
}

test("build output exists", () => {
  assert.ok(fs.existsSync(OUT), "out/ missing: run `npm run build` first");
});

test("all expected routes and assets are emitted", () => {
  for (const p of ["/", "/notes/", ...SLUGS.map((s) => `/projects/${s}/`), "/404.html", "/sitemap.xml", "/robots.txt", "/og.png", "/icon.svg", "/manifest.webmanifest"]) {
    assert.ok(resolveFile(p), `missing ${p}`);
  }
});

test("every page has one h1, a title, description, canonical and Open Graph tags", () => {
  for (const f of pages) {
    const html = read(f);
    const where = rel(f);
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${where}: expected exactly one <h1>`);
    assert.match(html, /<html[^>]*lang="en"/, `${where}: lang`);
    assert.match(html, /<title>[^<]{10,}<\/title>/, `${where}: title`);
    assert.match(html, /<meta name="description" content="[^"]{50,}"/, `${where}: description`);
    assert.match(html, /<link rel="canonical" href="https:\/\/vijay5158\.netlify\.app\//, `${where}: canonical`);
    assert.match(html, /<meta property="og:title"/, `${where}: og:title`);
    assert.match(html, /<meta property="og:image" content="https:\/\/vijay5158\.netlify\.app\/og\.png"/, `${where}: og:image`);
  }
});

test("internal links and in-page anchors resolve", () => {
  const ids = new Map();
  const idsFor = (file) => {
    if (!ids.has(file)) ids.set(file, new Set([...read(file).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
    return ids.get(file);
  };
  const broken = [];
  for (const f of htmlFiles) {
    for (const [, href] of read(f).matchAll(/<a[^>]*\shref="([^"]+)"/g)) {
      if (/^(https?:|mailto:)/.test(href)) continue;
      const [p, hash] = href.split("#");
      const target = p ? resolveFile(p) : f;
      if (!target) {
        broken.push(`${rel(f)} -> ${href}`);
        continue;
      }
      if (hash && !idsFor(target).has(hash)) broken.push(`${rel(f)} -> ${href} (no #${hash})`);
    }
  }
  assert.deepEqual(broken, []);
});

test("external links opening new tabs use rel=noopener", () => {
  for (const f of htmlFiles) {
    for (const [tag] of read(f).matchAll(/<a[^>]*target="_blank"[^>]*>/g)) {
      assert.match(tag, /rel="noopener noreferrer"/, `${rel(f)}: ${tag}`);
    }
  }
});

test("drafts and the static-export placeholder never ship", () => {
  assert.ok(!fs.existsSync(path.join(OUT, "notes", "__no-notes__")), "placeholder page shipped");
  const sitemap = read(path.join(OUT, "sitemap.xml"));
  assert.ok(!sitemap.includes("__no-notes__"), "placeholder in sitemap");
  for (const f of fs.readdirSync(path.join(process.cwd(), "src/content/notes"))) {
    const src = read(path.join(process.cwd(), "src/content/notes", f));
    if (/status:\s*"draft"/.test(src)) {
      const slug = f.replace(/\.mdx$/, "");
      assert.ok(!fs.existsSync(path.join(OUT, "notes", slug)), `draft ${slug} was built`);
      assert.ok(!sitemap.includes(`/notes/${slug}/`), `draft ${slug} in sitemap`);
    }
  }
});

test("sitemap URLs map to real pages", () => {
  const urls = [...read(path.join(OUT, "sitemap.xml")).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.ok(urls.length >= 7);
  for (const u of urls) assert.ok(resolveFile(new URL(u).pathname), `sitemap -> missing ${u}`);
});

test("no rendering leaks in visible text", () => {
  for (const f of pages) {
    const text = read(f).replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ");
    for (const bad of [/\bundefined\b/, /\bNaN\b/, /\[object Object\]/, /\bTODO\b/, /lorem ipsum/i]) {
      assert.doesNotMatch(text, bad, `${rel(f)} contains ${bad}`);
    }
  }
});
