// Checks every external link in the built site (out/). Usage: npm run build && node scripts/check-links.mjs
import fs from "node:fs";
import path from "node:path";

const OUT = path.join(process.cwd(), "out");
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const urls = new Set();
for (const f of walk(OUT).filter((f) => f.endsWith(".html"))) {
  for (const [, href] of fs.readFileSync(f, "utf8").matchAll(/<a[^>]*\shref="(https?:[^"]+)"/g)) urls.add(href.replace(/&amp;/g, "&"));
}

// LinkedIn answers bots with 999; treat it (and rate limits) as "unverified", not broken.
const SOFT = new Set([401, 403, 429, 999]);
let failed = 0;
for (const url of [...urls].sort()) {
  let status = 0;
  try {
    const res = await fetch(url, { method: "GET", redirect: "follow", headers: { "user-agent": "Mozilla/5.0 (link-check)" }, signal: AbortSignal.timeout(15000) });
    status = res.status;
  } catch {
    status = 0;
  }
  const ok = status >= 200 && status < 400;
  const soft = SOFT.has(status);
  if (!ok && !soft) failed++;
  console.log(`${ok ? "ok  " : soft ? "warn" : "FAIL"} ${status || "ERR"} ${url}`);
}
console.log(`\n${urls.size} external links, ${failed} broken`);
process.exit(failed ? 1 : 0);
