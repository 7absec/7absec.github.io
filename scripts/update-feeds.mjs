// Builds assets/feeds/cisa.json from CISA's public RSS feeds.
// CISA content is a US Government work (public domain). Their server does not
// allow cross-origin browser requests, so a GitHub Action runs this hourly.
// Run locally: node scripts/update-feeds.mjs   (Node 18+, no dependencies)
import { writeFile, mkdir } from "node:fs/promises";

const FEEDS = [
  { kind: "advisory", url: "https://www.cisa.gov/cybersecurity-advisories/all.xml", take: 20 },
  { kind: "news", url: "https://www.cisa.gov/news.xml", take: 10 }
];
const OUT = new URL("../assets/feeds/cisa.json", import.meta.url);

const decode = (s = "") => s
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
  .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
  .replace(/&#0?39;|&apos;/g, "'").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");
const text = (html) => decode(html)
  .replace(/<a[^>]*>\s*<strong>\s*View CSAF\s*<\/strong>\s*<\/a>/gi, "")
  .replace(/<h\d[^>]*>[\s\S]*?<\/h\d>/gi, " ")
  .replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const tag = (block, name) => (block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`)) || [])[1] || "";

async function read({ kind, url, take }) {
  const res = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 (portfolio feed builder)" } });
  if (!res.ok) throw new Error(`${url} → HTTP ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, take).map(([, b]) => {
    const summary = text(tag(b, "description"));
    const d = new Date(tag(b, "pubDate"));
    return {
      kind,
      title: text(tag(b, "title")),
      url: decode(tag(b, "link")).trim(),
      date: isNaN(d) ? null : d.toISOString(),
      summary: summary.length > 220 ? summary.slice(0, 217).replace(/\s\S*$/, "") + "…" : summary
    };
  });
}

const results = await Promise.allSettled(FEEDS.map(read));
const items = results.flatMap((r) => (r.status === "fulfilled" ? r.value : []));
results.forEach((r, i) => r.status === "rejected" && console.error("feed failed:", FEEDS[i].url, r.reason.message));
if (!items.length) { console.error("No items fetched; keeping previous file."); process.exit(1); }

items.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
await mkdir(new URL(".", OUT), { recursive: true });
await writeFile(OUT, JSON.stringify({ source: "CISA (public domain)", updated: new Date().toISOString(), items }, null, 2) + "\n");
console.log(`wrote ${items.length} items → assets/feeds/cisa.json`);
