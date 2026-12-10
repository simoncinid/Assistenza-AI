#!/usr/bin/env node
// IndexNow post-deploy ping (Bing, Yandex, Seznam, Naver...). Google does not use IndexNow.
// Usage (run AFTER the deploy is live):
//   node scripts/indexnow.mjs --all                      # every URL in public/sitemap.xml
//   node scripts/indexnow.mjs --since 2026-12-10         # URLs whose sitemap <lastmod> >= date
//   node scripts/indexnow.mjs <url> [<url> ...]          # explicit URLs (also deleted / 301 ones)
// The key is public by design: it lives in public/<key>.txt (32 hex chars, content = key).
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const HOST = "www.assistenza-ai.it";
const keyFile = readdirSync(join(root, "public")).find(
  (f) => /^[a-f0-9]{32}\.txt$/.test(f) && readFileSync(join(root, "public", f), "utf8").trim() === f.slice(0, -4),
);
if (!keyFile) throw new Error("IndexNow key file not found in public/");
const key = keyFile.slice(0, -4);

const xml = readFileSync(join(root, "public/sitemap.xml"), "utf8");
const entries = [...xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?/g)].map((m) => ({ loc: m[1], lastmod: m[2] }));

const args = process.argv.slice(2);
let urlList;
if (args[0] === "--all") urlList = entries.map((e) => e.loc);
else if (args[0] === "--since") urlList = entries.filter((e) => e.lastmod && e.lastmod >= args[1]).map((e) => e.loc);
else urlList = args.filter((a) => a.startsWith("https://"));
if (!urlList.length) { console.log("No URLs to submit."); process.exit(0); }

const body = { host: HOST, key, keyLocation: `https://${HOST}/${key}.txt`, urlList };
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(body),
});
console.log(`IndexNow: ${urlList.length} URLs -> HTTP ${res.status} ${res.statusText}`);
if (res.status >= 400) process.exitCode = 1; // 200/202 = received; do not retry in a loop
