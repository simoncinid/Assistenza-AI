#!/usr/bin/env node
// Keeps the page index of llms.txt / llms-full.txt aligned with public/sitemap.xml (same source).
// Run after `npm run build` (reads <title> from out/), then rebuild so public/ is copied again.
//   node scripts/sync-llms.mjs [--date YYYY-MM-DD]
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const di = process.argv.indexOf("--date");
const date = di > -1 ? process.argv[di + 1] : new Date().toISOString().slice(0, 10);
const [y, m, d] = date.split("-");
const xml = readFileSync(join(root, "public/sitemap.xml"), "utf8");
const entries = [...xml.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map((x) => ({ loc: x[1], lastmod: x[2] }));
const unesc = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");

function titleOf(loc) {
  const p = new URL(loc).pathname.replace(/\/$/, "") || "/index";
  const f = join(root, "out", p === "/index" ? "index.html" : `${p}.html`);
  if (!existsSync(f)) return loc;
  const t = readFileSync(f, "utf8").match(/<title>([^<]*)<\/title>/);
  return t ? unesc(t[1]) : loc;
}

const START = "<!-- sitemap-index:start -->";
const END = "<!-- sitemap-index:end -->";
const block = [
  START,
  `## Indice completo delle pagine (aggiornato il ${d}/${m}/${y}, stessa fonte di sitemap.xml)`,
  ...entries.map((e) => `- [${titleOf(e.loc)}](${e.loc}) (aggiornata il ${e.lastmod.split("-").reverse().join("/")})`),
  END,
].join("\n");

for (const file of ["public/llms.txt", "public/llms-full.txt"]) {
  const path = join(root, file);
  let t = readFileSync(path, "utf8");
  t = t.replace(/\n?<!-- sitemap-index:start -->[\s\S]*?<!-- sitemap-index:end -->\n?/, "\n");
  t = t.replace(/\n+$/, "\n") + "\n" + block + "\n";
  t = t.replace(/^(.*\n)(?!Ultimo aggiornamento)/, (h) => h); // keep first line
  t = t.replace(/^Ultimo aggiornamento:.*\n\n?/m, "");
  const stamp = `Ultimo aggiornamento: ${d}/${m}/${y}\n`;
  if (/^> .*$/m.test(t)) t = t.replace(/^(> .*\n)/m, `$1\n${stamp}`);
  else t = t.replace(/^(# .*\n)/, `$1\n${stamp}`);
  writeFileSync(path, t);
}
console.log(`llms index synced: ${entries.length} URLs`);
