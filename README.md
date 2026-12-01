# 7absec.github.io

Personal portfolio: static HTML/CSS/JS, glassmorphism UI, bottom-up "thread" timelines.

## Edit content
Everything lives in `assets/js/data.js` (profile, links, experience, education,
certifications, publications, awards, volunteering). Dates use `YYYY-MM` or `YYYY-MM-DD`;
`null` means Present / no expiry. Certification status badges are computed automatically.

## Live security feed (right panel, desktop only)
All sources are US Government works (public domain):
- **Zero-days**: CISA Known Exploited Vulnerabilities, fetched live from `cisagov/kev-data`.
- **CVEs**: NIST NVD API, critical CVEs from the last 7 days, fetched live.
- **Leaks**: newest verified data breaches from Have I Been Pwned (CC BY 4.0, credited in
  the panel), fetched live. Raw dark-web/leak-site posts are deliberately not used (unverified,
  name victims, link to stolen data).
- **News**: CISA advisories + news. CISA blocks browser requests, so
  `.github/workflows/update-feeds.yml` runs `scripts/update-feeds.mjs` hourly and commits
  `assets/feeds/cisa.json`. Run it by hand with `node scripts/update-feeds.mjs`.

Visitors can hide the panel; the choice is remembered.

## Content protection
- `assets/js/protect.js` blocks text selection, copy/cut/drag, right-click and the
  view-source / save / print / devtools shortcuts (form fields still work). This is a
  deterrent only: static files can always be fetched directly.
- `robots.txt` blocks known AI/LLM crawlers (GPTBot, ClaudeBot, CCBot, PerplexityBot,
  Google-Extended, …) while allowing normal search engines; `ai.txt` and the
  `noai, noimageai` meta tag state the no-AI-training policy.

## Run locally
```
python -m http.server 5510
```
Open http://localhost:5510

## Deploy to GitHub Pages
1. Create a public repo named exactly **`7absec.github.io`**.
2. Push these files to the `main` branch (root of the repo).
3. Repo → Settings → Pages → Source: *Deploy from a branch* → `main` / `/ (root)`.
4. Live at https://7absec.github.io/ within a minute or two.

`.nojekyll` is included so GitHub serves the files as-is.
