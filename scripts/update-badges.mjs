// Builds assets/js/badges.js from the public Credly profile, including the
// "Other" (external) badges. Microsoft badges in that section link to
// Microsoft Learn, so their official title, badge image and credential page
// are taken from Microsoft Learn itself.
// Credly blocks cross-origin browser requests, so a GitHub Action runs this daily.
// Run locally: node scripts/update-badges.mjs   (Node 18+, no dependencies)
import { writeFile, mkdir } from "node:fs/promises";

const USER = "7absec";
const CREDLY_USER_ID = "061cb105-46ed-4fbf-9da3-6efb3c7e2010"; // used by Credly's external-badges API
const OUT = new URL("../assets/js/badges.js", import.meta.url);
const HEADERS = { Accept: "application/json", "User-Agent": "Mozilla/5.0 (portfolio badge sync)" };

async function getJSON(url) {
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) throw new Error(`${url} → HTTP ${res.status}`);
  return res.json();
}
// Microsoft badge SVGs are saved into the site itself (served from our own origin),
// so privacy blockers that stop third-party images can't hide them.
// Scripts / event handlers are stripped as a precaution before saving.
const BADGE_DIR = new URL("../assets/img/badges/", import.meta.url);
async function selfHostSvg(remoteUrl, slug) {
  const res = await fetch(remoteUrl, { headers: { "User-Agent": HEADERS["User-Agent"] }, redirect: "follow" });
  if (!res.ok) throw new Error(`${remoteUrl} → HTTP ${res.status}`);
  const svg = (await res.text())
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*')/gi, "")
    .replace(/(href\s*=\s*["'])\s*javascript:[^"']*/gi, "$1#");
  if (!/^\s*(<\?xml[^>]*>\s*)?<svg[\s>]/i.test(svg)) throw new Error(`${remoteUrl} is not an SVG`);
  await mkdir(BADGE_DIR, { recursive: true });
  await writeFile(new URL(`${slug}.svg`, BADGE_DIR), svg);
  return `assets/img/badges/${slug}.svg`;
}

async function paged(urlFor) {
  const out = [];
  for (let page = 1; page <= 10; page++) {
    const j = await getJSON(urlFor(page));
    out.push(...(j.data || []));
    if (!j.metadata?.next_page_url) break;
  }
  return out;
}

// 1) Credly-issued badges
let credly;
try {
  credly = await paged((p) => `https://www.credly.com/users/${USER}/badges.json?page=${p}&page_size=48`);
} catch (e) { console.error(`${e.message}; keeping previous file.`); process.exit(1); }
if (!credly.length) { console.error("No badges returned; keeping previous file."); process.exit(1); }

const badges = credly
  .filter((b) => b.public !== false && b.state === "accepted")
  .map((b) => {
    const t = b.badge_template || {};
    const issuer = (t.issuer?.entities || []).find((e) => e.primary)?.entity?.name
      || t.issuer?.entities?.[0]?.entity?.name || b.issuer?.entities?.[0]?.entity?.name || "";
    return {
      id: b.id,
      name: t.name,
      issuer,
      issued: b.issued_at_date || null,
      expires: b.expires_at_date || null,
      image: (b.image_url || t.image_url || "").replace("/images/", "/size/220x220/images/"),
      url: `https://www.credly.com/badges/${b.id}/public_url`,
      verifiedBy: "Credly",
      skills: (t.skills || []).slice(0, 4).map((s) => s.name)
    };
  });

// 2) Credly "Other" section (external badges); Microsoft ones resolved via Microsoft Learn
let external = [];
try {
  external = await paged((p) => `https://www.credly.com/api/v1/users/${CREDLY_USER_ID}/external_badges/open_badges/public?page=${p}&page_size=48`);
} catch (e) { console.error(`External badges skipped: ${e.message}`); }

for (const x of external.filter((x) => x.public !== false)) {
  const e = x.external_badge || {};
  const ms = /learn\.microsoft\.com\/api\/credentials\/share\/[^/]+\/([^/]+)\/([0-9A-F]+)/i.exec(e.badge_url || "");
  if (ms) {
    const [, learnUser, credId] = ms;
    try {
      const c = await getJSON(`https://learn.microsoft.com/api/credentials/${credId.toLowerCase()}?locale=en-us`);
      // /media/... redirects to /en-us/media/...; save a local copy of the official badge
      const remote = c.iconUrl ? new URL(c.iconUrl.replace(/^\/media\//, "/en-us/media/"), "https://learn.microsoft.com").href : null;
      let image = remote || e.image_url;
      if (remote) {
        try { image = await selfHostSvg(remote, `ms-${credId.toLowerCase()}`); }
        catch (err) { console.error(`Could not self-host ${remote}: ${err.message}; linking remotely.`); }
      }
      badges.push({
        id: `ms-${credId}`,
        name: c.title || e.badge_name,
        issuer: "Microsoft",
        issued: (c.awardedOn || e.issued_at_date || "").slice(0, 10) || null,
        expires: (c.expiresOn || e.expires_at_date || "").slice(0, 10) || null,
        image,
        url: `https://learn.microsoft.com/en-us/users/${learnUser}/credentials/${credId.toLowerCase()}`,
        verifiedBy: "Microsoft Learn",
        status: c.credentialStatus || null,
        skills: (c.skills || []).slice(0, 4)
      });
      continue;
    } catch (err) { console.error(`Microsoft Learn lookup failed for ${credId}: ${err.message}; using Credly copy.`); }
  }
  badges.push({
    id: `ext-${x.id}`,
    name: e.badge_name,
    issuer: e.issuer_name || "",
    issued: e.issued_at_date || null,
    expires: e.expires_at_date || null,
    image: e.image_url,
    url: `https://www.credly.com/users/${USER}/badges/other`,
    verifiedBy: "Credly (external)",
    skills: (e.skills || []).slice(0, 4).map((s) => s.name || s)
  });
}

badges.sort((a, b) => (b.issued || "").localeCompare(a.issued || ""));

const body = `/* Auto-generated by scripts/update-badges.mjs from https://www.credly.com/users/${USER}
   (Microsoft badges resolved via Microsoft Learn). Do not edit by hand;
   the "Update Credly badges" workflow refreshes it daily. */
window.BADGES = ${JSON.stringify({ profile: `https://www.credly.com/users/${USER}`, updated: new Date().toISOString(), items: badges }, null, 2)};
`;
await writeFile(OUT, body);
const n = (v) => badges.filter((b) => b.verifiedBy === v).length;
console.log(`wrote ${badges.length} badges (Credly ${n("Credly")}, Microsoft Learn ${n("Microsoft Learn")}, other ${n("Credly (external)")}) → assets/js/badges.js`);
