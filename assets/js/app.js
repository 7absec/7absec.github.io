/* =========================================================================
   7absec Portfolio — renderer
   Reads window.PORTFOLIO (data.js) and builds every section.
   ========================================================================= */
(() => {
  "use strict";
  const D = window.PORTFOLIO;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const NOW = new Date();
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- helpers ---------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const parse = (s) => {
    if (!s) return null;
    const [y, m = 1, d = 1] = s.split("-").map(Number);
    return new Date(y, m - 1, d);
  };
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const fmtMonth = (s) => { const d = parse(s); return d ? `${MON[d.getMonth()]} ${d.getFullYear()}` : "Present"; };
  const fmtDate = (s) => {
    const d = parse(s); if (!d) return "";
    return s.split("-").length === 3 ? `${MON[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}` : fmtMonth(s);
  };
  const monthsBetween = (a, b) => {
    const s = parse(a), e = b ? parse(b) : NOW;
    return (e.getFullYear() - s.getFullYear()) * 12 + (e.getMonth() - s.getMonth()) + 1;
  };
  const fmtDur = (m) => {
    const y = Math.floor(m / 12), r = m % 12, out = [];
    if (y) out.push(`${y} yr${y > 1 ? "s" : ""}`);
    if (r) out.push(`${r} mo${r > 1 ? "s" : ""}`);
    return out.join(" ") || "1 mo";
  };
  const initials = (s) => s.replace(/[^A-Za-z ]/g, "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

  /* ---------- icons (stroke, 24x24) ---------- */
  const P = {
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><path d="M2 13h20"/>',
    cap: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2.5 9 2.5 12 0v-5"/><path d="M22 10v6"/>',
    badge: '<circle cx="12" cy="9" r="6"/><path d="m8.5 13.8-1.5 7.2 5-3 5 3-1.5-7.2"/>',
    book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a4 4 0 0 1-4 4M7 5H4v2a4 4 0 0 0 4 4"/>',
    heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    arrow: '<path d="M7 17 17 7M8 7h9v9"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.1-1.3-.3-2.5-1-3.5.3-1.2.3-2.4 0-3.5 0 0-1 0-3 1.5a13.4 13.4 0 0 0-8 0C6 2 5 2 5 2c-.3 1.1-.3 2.3 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.4.5-.7 1-.9 1.7-.2.6-.2 1.2-.1 1.8v4"/><path d="M9 18c-4.5 2-5-2-7-2"/>',
    hackerone: '<path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6z"/><path d="M12 20v-9M9 7.1V6a3 3 0 1 1 6 0v1.1M6.5 9C4.6 8.8 3 7.1 3 5M6 13H2M3 21c0-2.1 1.7-3.9 3.8-4M21 5c0 2.1-1.6 3.8-3.5 4M22 13h-4M17.2 17c2.1.1 3.8 1.9 3.8 4"/>',
    tryhackme: '<path d="m4 17 6-6-6-6"/><path d="M12 19h8"/>',
    youtube: '<path d="M2.5 17a24 24 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24 24 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>',
    instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    threads: '<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>'
  };
  const icon = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true">${P[n] || P.link}</svg>`;
  const BRAND = {
    linkedin: "#2f8be0", github: "var(--text)", hackerone: "#ff5b6e", tryhackme: "#9be22d",
    youtube: "#ff4040", instagram: "#ff4f9a", threads: "#f2f2f2", facebook: "#5b8cff", mail: "var(--accent)"
  };

  /* ---------- profile bindings ---------- */
  $$("[data-bind]").forEach((el) => { el.textContent = D.profile[el.dataset.bind] ?? ""; });
  $("#year").textContent = NOW.getFullYear();
  $("#focusChips").innerHTML = D.profile.focus.map((f) => `<span class="chip">${esc(f)}</span>`).join("");

  /* ---------- derived numbers ---------- */
  const techCerts = D.certifications.filter((c) => !c.pursuing);
  const firstJob = D.experience.flatMap((e) => e.roles).map((r) => r.start).sort()[0];
  const yearsExp = Math.floor(monthsBetween(firstJob, null) / 12);

  /* ---------- sidebar nav ---------- */
  const NAV = [
    { id: "home", label: "Home", icon: "home" },
    { id: "experience", label: "Experience", icon: "briefcase", count: D.experience.reduce((n, e) => n + e.roles.length, 0) },
    { id: "education", label: "Education", icon: "cap", count: D.education.length },
    { id: "certifications", label: "Certifications", icon: "badge", count: D.certifications.length },
    { id: "publications", label: "Publications", icon: "book", count: D.publications.length },
    { id: "awards", label: "Awards", icon: "trophy", count: D.awards.length },
    { id: "volunteering", label: "Volunteering", icon: "heart", count: D.volunteering.length },
    { id: "connect", label: "Connect", icon: "link" }
  ];
  const nav = $("#nav");
  nav.insertAdjacentHTML("beforeend", NAV.map((n) =>
    `<a href="#${n.id}" data-target="${n.id}">${icon(n.icon)}<span>${n.label}</span>${n.count ? `<span class="count">${n.count}</span>` : ""}</a>`
  ).join(""));

  const socialPick = ["linkedin", "github", "hackerone", "tryhackme", "youtube", "instagram", "threads", "facebook"];
  $("#sideSocials").innerHTML = socialPick
    .map((k) => D.profile.links.find((l) => l.icon === k)).filter(Boolean)
    .map((l) => `<a class="icon-btn" href="${esc(l.url)}" target="_blank" rel="noopener" aria-label="${esc(l.label)}" title="${esc(l.label)}">${icon(l.icon)}</a>`)
    .join("");

  /* ---------- hero: stats, terminal, typed ---------- */
  const STATS = [
    { n: yearsExp, suf: "+", label: "Years in security" },
    { n: techCerts.length, suf: "+", label: "Security & AI certifications" },
    { n: D.publications.length, suf: "", label: "Research publications" },
    { n: D.awards.length, suf: "", label: "Awards & achievements" }
  ];
  $("#stats").innerHTML = STATS.map((s) =>
    `<div class="glass card stat reveal"><div class="stat-num"><span data-count="${s.n}">0</span><sup>${s.suf}</sup></div><div class="stat-label">${s.label}</div></div>`
  ).join("");

  const cur = D.experience[0];
  const termLines = [
    ["$ ", "whoami"],
    ["", `<span class="v">${esc(D.profile.handle)}</span> · ${esc(D.profile.location)}`],
    ["$ ", "cat role.txt"],
    ["", `<span class="k">role</span>    ${esc(cur.roles[0].title)} @ ${esc(cur.company.split(" ")[0])}`],
    ["", `<span class="k">since</span>   ${fmtMonth(firstJob)} (${yearsExp}+ yrs)`],
    ["$ ", "ls certs/ | wc -l"],
    ["", `<span class="v">${techCerts.length}</span>`],
    ["$ ", "grep -i focus profile"],
    ["", D.profile.focus.map((f) => `<span class="k">#</span>${esc(f.replace(/\s+/g, ""))}`).join("  ")],
    ["$ ", ""]
  ];
  const term = $("#terminal");
  if (REDUCED) {
    term.innerHTML = termLines.map(([p, t]) => (p ? `<span class="p">${p}</span>${t}` : t)).join("\n");
  } else {
    let li = 0;
    const step = () => {
      if (li >= termLines.length) return;
      const [p, t] = termLines[li++];
      if (p) { // type commands char by char
        const line = document.createElement("span");
        line.innerHTML = `<span class="p">${p}</span>`;
        term.appendChild(line);
        let ci = 0;
        const tick = () => {
          if (ci < t.length) { line.append(t[ci++]); setTimeout(tick, 38); }
          else { term.append("\n"); setTimeout(step, 260); }
        };
        tick();
      } else { term.insertAdjacentHTML("beforeend", t + "\n"); setTimeout(step, 140); }
    };
    setTimeout(step, 600);
  }

  const typedEl = $("#typed");
  const words = ["Red Teaming", "API & Web Pentesting", "Identity & Access", "Cloud Security", "Agentic AI Security"];
  if (REDUCED) typedEl.textContent = words[0];
  else {
    let wi = 0, ch = 0, del = false;
    const loop = () => {
      const w = words[wi];
      typedEl.textContent = w.slice(0, ch);
      if (!del && ch < w.length) { ch++; setTimeout(loop, 70); }
      else if (!del) { del = true; setTimeout(loop, 1600); }
      else if (ch > 0) { ch--; setTimeout(loop, 35); }
      else { del = false; wi = (wi + 1) % words.length; setTimeout(loop, 300); }
    };
    loop();
  }

  /* ---------- generic thread renderer (bottom-up reveal) ----------
     Items are passed newest-first (top of list). The reveal delay is
     inverted so the BOTTOM (oldest) item appears first and the thread
     "grows" upward to the present. */
  const STAGGER = 120;
  function renderThread(el, items, render) {
    const n = items.length;
    el.innerHTML = `<span class="thread-line" aria-hidden="true"></span>` + items.map((it, i) => {
      const { html, node = "" } = render(it, i);
      return `<li class="thread-item" style="--d:${(n - 1 - i) * STAGGER}ms"><span class="node ${node}" aria-hidden="true"></span>${html}</li>`;
    }).join("");
    el.querySelector(".thread-line").style.transitionDuration = `${Math.max(900, n * STAGGER + 500)}ms`;
  }
  function replay(el) { // re-run bottom-up animation after filtering
    el.classList.remove("in-view"); void el.offsetWidth; el.classList.add("in-view");
  }

  /* ---------- Award ↔ institution links ---------- */
  const ORG = {};
  D.experience.forEach((c) => c.id && (ORG[c.id] = c.company));
  D.education.forEach((e) => e.id && (ORG[e.id] = e.school));
  const awardsBy = D.awards.reduce((m, a) => (a.assoc && (m[a.assoc] = (m[a.assoc] || 0) + 1), m), {});
  const awardsChip = (id) => awardsBy[id]
    ? `<a class="link-chip" href="#awards" data-awards="${id}">${icon("trophy")}${awardsBy[id]} award${awardsBy[id] > 1 ? "s" : ""}</a>` : "";
  const orgChip = (id) => ORG[id]
    ? `<a class="link-chip" href="#org-${id}" data-org="${id}">${icon("link")}${esc(ORG[id])}</a>` : "";

  /* ---------- Experience ---------- */
  renderThread($("#expThread"), D.experience, (c) => {
    const roles = c.roles; // newest first
    const start = roles[roles.length - 1].start, end = roles[0].end;
    const isNow = !end;
    const total = fmtDur(monthsBetween(start, end));
    return {
      node: isNow ? "now" : "",
      html: `<article class="glass card lift"${c.id ? ` id="org-${c.id}"` : ""}>
        <div class="item-head">
          <div class="company-row">
            <div class="company-logo">${initials(c.company)}</div>
            <div><h3 class="item-title">${esc(c.company)}</h3><div class="item-sub">${esc(c.location)}</div></div>
          </div>
          <div style="text-align:right">
            ${awardsChip(c.id)} ${isNow ? '<span class="tag ok">Current</span>' : ""}
            <div class="item-meta" style="margin-top:6px">${fmtMonth(start)} – ${fmtMonth(end)} · ${total}</div>
          </div>
        </div>
        <ol class="roles">${roles.map((r, i) => `
          <li class="role">
            <span class="role-title">${esc(r.title)}${i < roles.length - 1 ? '<span class="promo">↑ promoted</span>' : ""}</span>
            <span class="role-dates">${fmtMonth(r.start)} – ${fmtMonth(r.end)} · ${fmtDur(monthsBetween(r.start, r.end))}</span>
          </li>`).join("")}
        </ol>
      </article>`
    };
  });

  /* ---------- Education ---------- */
  renderThread($("#eduThread"), D.education, (e) => ({
    node: e.upcoming ? "hollow" : "",
    html: `<article class="glass card lift"${e.id ? ` id="org-${e.id}"` : ""}>
      <div class="item-head">
        <div><h3 class="item-title">${esc(e.program)}</h3><div class="item-sub">${esc(e.school)}</div></div>
        <div style="text-align:right">
          ${awardsChip(e.id)}
          ${e.upcoming ? '<span class="tag info">Upcoming</span>' : e.grade ? `<span class="tag mute">${esc(e.grade)}</span>` : ""}
          ${e.start ? `<div class="item-meta" style="margin-top:6px">${fmtMonth(e.start)} – ${fmtMonth(e.end)}</div>` : ""}
        </div>
      </div>
    </article>`
  }));

  /* ---------- Certifications ---------- */
  const CATS = D.certCategories;
  const certStatus = (c) => {
    if (c.pursuing) return ["info", "Pursuing"];
    const exp = parse(c.expires);
    if (!exp) return ["mute", "No expiry"];
    if (exp < NOW) return ["bad", `Expired ${fmtMonth(c.expires)}`];
    if ((exp - NOW) / 864e5 <= 60) return ["warn", `Expires ${fmtDate(c.expires)}`];
    return ["ok", `Valid to ${fmtMonth(c.expires)}`];
  };
  const certState = { cat: "all", q: "" };

  // category distribution bar
  const catCounts = Object.fromEntries(Object.keys(CATS).map((k) => [k, D.certifications.filter((c) => c.category === k).length]));
  $("#catBar").innerHTML = Object.entries(catCounts).map(([k, n]) => `<span style="flex-grow:${n};background:${CATS[k].color}" title="${CATS[k].label}: ${n}"></span>`).join("");

  $("#certFilters").innerHTML =
    `<button class="filter" data-cat="all" aria-pressed="true">All <span class="n">${D.certifications.length}</span></button>` +
    Object.entries(CATS).map(([k, v]) =>
      `<button class="filter" data-cat="${k}" aria-pressed="false"><span class="sw" style="background:${v.color}"></span>${v.label} <span class="n">${catCounts[k]}</span></button>`
    ).join("");

  function renderCerts() {
    const q = certState.q.trim().toLowerCase();
    const list = D.certifications.filter((c) =>
      (certState.cat === "all" || c.category === certState.cat) &&
      (!q || `${c.name} ${c.issuer} ${CATS[c.category].label}`.toLowerCase().includes(q))
    );
    const groups = new Map();
    list.forEach((c) => {
      const key = c.pursuing ? "In progress" : String(parse(c.issued).getFullYear());
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(c);
    });
    const keys = [...groups.keys()].sort((a, b) => (a === "In progress" ? -1 : b === "In progress" ? 1 : b - a));
    keys.forEach((k) => groups.get(k).sort((a, b) => (parse(b.issued) || 0) - (parse(a.issued) || 0)));

    const el = $("#certThread");
    $("#certCount").textContent = `${list.length} of ${D.certifications.length} certifications`;
    if (!list.length) { el.innerHTML = `<li class="empty glass card">No certifications match “${esc(certState.q)}”.</li>`; return; }

    renderThread(el, keys, (k) => ({
      node: k === "In progress" ? "hollow" : k == NOW.getFullYear() ? "now" : "",
      html: `<div class="year-label"><b>${k}</b><span>${groups.get(k).length} cert${groups.get(k).length > 1 ? "s" : ""}</span></div>
        <div class="cert-grid">${groups.get(k).map((c) => {
          const [cls, txt] = certStatus(c);
          const cat = CATS[c.category];
          return `<article class="glass card lift cert" style="--cat:${cat.color}">
            <div class="cert-name">${esc(c.name)}</div>
            <div class="cert-issuer">${esc(c.issuer)}${c.issued ? ` · ${fmtDate(c.issued)}` : ""}</div>
            <div class="cert-foot"><span class="cert-cat">${cat.label}</span><span class="tag ${cls}">${txt}</span></div>
          </article>`;
        }).join("")}</div>`
    }));
  }
  renderCerts();

  // Other career certifications: separate, unfiltered subsection
  $("#otherCerts").innerHTML = [...(D.otherCertifications || [])]
    .sort((a, b) => parse(b.issued) - parse(a.issued))
    .map((c) => {
      const [cls, txt] = certStatus(c);
      return `<article class="glass card lift cert other reveal">
        <div class="cert-name">${esc(c.name)}</div>
        <div class="cert-issuer">${esc(c.issuer)} · ${fmtDate(c.issued)}</div>
        <div class="cert-foot"><span class="cert-cat">Career</span><span class="tag ${cls}">${txt}</span></div>
      </article>`;
    }).join("");

  $("#certFilters").addEventListener("click", (e) => {
    const b = e.target.closest(".filter"); if (!b) return;
    certState.cat = b.dataset.cat;
    $$("#certFilters .filter").forEach((x) => x.setAttribute("aria-pressed", x === b));
    renderCerts(); replay($("#certThread"));
  });
  let searchT;
  $("#certSearch").addEventListener("input", (e) => {
    clearTimeout(searchT);
    searchT = setTimeout(() => { certState.q = e.target.value; renderCerts(); replay($("#certThread")); }, 160);
  });

  /* ---------- Publications ---------- */
  renderThread($("#pubThread"), D.publications, (p) => ({
    html: `<article class="glass card lift"><div class="row-gap">
      <div class="pub-icon">${icon("book")}</div>
      <div style="flex:1">
        <div class="item-head"><h3 class="item-title">${esc(p.title)}</h3><span class="item-meta">${fmtDate(p.date)}</span></div>
        <div class="pub-journal">${esc(p.journal)}</div>
      </div></div></article>`
  }));

  /* ---------- Awards ---------- */
  const awardState = { kind: "all" };
  const kinds = [["all", "All"], ["award", "Awards"], ["achievement", "Achievements"]];
  $("#awardFilters").innerHTML = kinds.map(([k, l]) =>
    `<button class="filter" data-kind="${k}" aria-pressed="${k === "all"}">${l} <span class="n">${k === "all" ? D.awards.length : D.awards.filter((a) => a.kind === k).length}</span></button>`
  ).join("");
  function renderAwards() {
    const list = D.awards.filter((a) => awardState.kind === "all" || a.kind === awardState.kind)
      .sort((a, b) => parse(b.date) - parse(a.date));
    renderThread($("#awardThread"), list, (a) => ({
      html: `<article class="glass card lift"${a.assoc ? ` data-assoc="${a.assoc}"` : ""}><div class="item-head">
        <div><h3 class="item-title">${esc(a.title)}</h3><div class="item-sub">${esc(a.issuer)}</div>
        ${a.assoc ? `<div class="assoc">Associated with ${orgChip(a.assoc)}</div>` : ""}</div>
        <div style="text-align:right"><span class="tag ${a.kind === "award" ? "warn" : "info"}">${a.kind === "award" ? "Award" : "Achievement"}</span>
        <div class="item-meta" style="margin-top:6px">${fmtMonth(a.date)}</div></div>
      </div></article>`
    }));
  }
  renderAwards();
  $("#awardFilters").addEventListener("click", (e) => {
    const b = e.target.closest(".filter"); if (!b) return;
    awardState.kind = b.dataset.kind;
    $$("#awardFilters .filter").forEach((x) => x.setAttribute("aria-pressed", x === b));
    renderAwards(); replay($("#awardThread"));
  });

  // two-way jumps: award → institution card, institution card → its awards
  const flash = (els) => {
    els.forEach((el) => {
      el.closest(".thread")?.classList.add("in-view");
      el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
      setTimeout(() => el.classList.remove("flash"), 2200);
    });
  };
  document.addEventListener("click", (e) => {
    const toOrg = e.target.closest("[data-org]");
    const toAwards = e.target.closest("[data-awards]");
    if (toOrg) {
      e.preventDefault();
      const el = $(`#org-${toOrg.dataset.org}`);
      if (!el) return;
      el.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "center" });
      flash([el]);
    } else if (toAwards) {
      e.preventDefault();
      if (awardState.kind !== "all") {
        awardState.kind = "all";
        $$("#awardFilters .filter").forEach((x) => x.setAttribute("aria-pressed", x.dataset.kind === "all"));
        renderAwards();
      }
      const els = $$(`#awardThread [data-assoc="${toAwards.dataset.awards}"]`);
      if (!els.length) return;
      els[0].scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "center" });
      flash(els);
    }
  });

  /* ---------- Volunteering ---------- */
  renderThread($("#volThread"), D.volunteering, (v) => ({
    node: v.end ? "" : "now",
    html: `<article class="glass card lift"><div class="item-head">
      <div><h3 class="item-title">${esc(v.role)}</h3><div class="item-sub">${esc(v.org)}</div>
      ${v.cause ? `<div class="assoc"><span class="chip">${esc(v.cause)}</span></div>` : ""}</div>
      <div style="text-align:right">${v.end ? "" : '<span class="tag ok">Active</span>'}
      <div class="item-meta" style="margin-top:6px">${fmtMonth(v.start)} – ${fmtMonth(v.end)} · ${fmtDur(monthsBetween(v.start, v.end))}</div></div>
    </div></article>`
  }));

  /* ---------- Connect ---------- */
  const GROUPS = { professional: "Professional", security: "Security platforms", social: "Social media" };
  $("#connectGroups").innerHTML = Object.entries(GROUPS).map(([g, label]) => {
    const links = D.profile.links.filter((l) => (l.group || "social") === g);
    if (!links.length) return "";
    return `<div class="connect-group reveal"><h3>${label}</h3><div class="connect-grid">${links.map((l) => {
      const handle = l.url.replace(/^mailto:/, "").replace(/^https?:\/\/(www\.)?/, "");
      return `<a class="glass card connect-card" style="--brand:${BRAND[l.icon] || "var(--accent)"}" href="${esc(l.url)}" target="_blank" rel="noopener">
        <span class="ic">${icon(l.icon)}</span>
        <span class="txt"><span class="lbl">${esc(l.label)}</span><span class="hd" title="${esc(handle)}">${esc(handle)}</span></span>
        <span class="arrow">${icon("arrow")}</span>
      </a>`;
    }).join("")}</div></div>`;
  }).join("");

  /* ---------- Live threat-intel feed (right rail, desktop only) ----------
     All sources are US Government works (public domain):
       Zero-days → CISA KEV catalog (official cisagov GitHub mirror, CORS-enabled)
       CVEs      → NIST NVD API 2.0 (CORS-enabled), critical CVEs last 7 days
       News      → CISA RSS, mirrored hourly into assets/feeds/cisa.json by a
                   GitHub Action (CISA's server blocks cross-origin requests). */
  const TTL = 30 * 60 * 1000; // cache per tab for 30 min, to be polite to the APIs
  const ago = (iso) => {
    const s = (Date.now() - new Date(iso)) / 1000;
    if (s < 3600) return `${Math.max(1, Math.round(s / 60))}m ago`;
    if (s < 86400) return `${Math.round(s / 3600)}h ago`;
    const d = Math.round(s / 86400);
    return d < 30 ? `${d}d ago` : fmtMonth(iso.slice(0, 7));
  };
  const nvdDate = (d) => d.toISOString().slice(0, 23);
  const sevTag = (score) => score >= 9 ? "bad" : score >= 7 ? "warn" : "info";

  const FEEDS = {
    kev: {
      desc: "Vulnerabilities confirmed as actively exploited in the wild, newest additions to CISA's KEV catalog.",
      source: ["CISA KEV catalog", "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"],
      async load() {
        const r = await fetch("https://raw.githubusercontent.com/cisagov/kev-data/develop/known_exploited_vulnerabilities.json");
        if (!r.ok) throw new Error(r.status);
        const j = await r.json();
        return j.vulnerabilities
          .sort((a, b) => b.dateAdded.localeCompare(a.dateAdded) || b.cveID.localeCompare(a.cveID))
          .slice(0, 15)
          .map((v) => ({
            id: v.cveID,
            title: `${v.vendorProject} ${v.product}`,
            text: v.vulnerabilityName,
            date: v.dateAdded,
            dateLabel: "Added",
            url: `https://nvd.nist.gov/vuln/detail/${v.cveID}`,
            tags: [["bad", "Exploited"], v.knownRansomwareCampaignUse === "Known" ? ["warn", "Ransomware"] : null].filter(Boolean)
          }));
      }
    },
    cve: {
      desc: "Critical-severity CVEs (CVSS 9.0+) published to the National Vulnerability Database in the last 7 days.",
      source: ["NIST NVD", "https://nvd.nist.gov/vuln/search"],
      async load() {
        const end = new Date(), start = new Date(Date.now() - 7 * 864e5);
        const u = `https://services.nvd.nist.gov/rest/json/cves/2.0?cvssV3Severity=CRITICAL&resultsPerPage=500&pubStartDate=${nvdDate(start)}&pubEndDate=${nvdDate(end)}`;
        const r = await fetch(u);
        if (!r.ok) throw new Error(r.status);
        const j = await r.json();
        return j.vulnerabilities.map(({ cve }) => {
          const m = cve.metrics || {};
          const cv = (m.cvssMetricV31 || m.cvssMetricV30 || [])[0]?.cvssData;
          const desc = (cve.descriptions || []).find((d) => d.lang === "en")?.value || "";
          return {
            id: cve.id,
            title: cve.sourceIdentifier && !cve.sourceIdentifier.includes("@") ? cve.sourceIdentifier : "",
            text: desc,
            date: cve.published,
            dateLabel: "Published",
            url: `https://nvd.nist.gov/vuln/detail/${cve.id}`,
            tags: cv ? [[sevTag(cv.baseScore), `CVSS ${cv.baseScore.toFixed(1)}`]] : []
          };
        }).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 15);
      }
    },
    leaks: {
      desc: "Newly verified data breaches, including leaks first traded on hacking and dark-web forums, from Have I Been Pwned.",
      source: ["Have I Been Pwned", "https://haveibeenpwned.com/PwnedWebsites"],
      license: "CC BY 4.0",
      async load() {
        const r = await fetch("https://haveibeenpwned.com/api/v3/breaches");
        if (!r.ok) throw new Error(r.status);
        const j = await r.json();
        const plain = (html) => new DOMParser().parseFromString(html, "text/html").body.textContent.replace(/\s+/g, " ").trim();
        const count = (n) => n >= 1e9 ? `${(n / 1e9).toFixed(1)}B` : n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${Math.round(n / 1e3)}K` : String(n);
        return j.filter((b) => b.IsVerified && !b.IsSpamList && !b.IsFabricated)
          .sort((a, b) => b.AddedDate.localeCompare(a.AddedDate))
          .slice(0, 15)
          .map((b) => ({
            id: b.Domain || "BREACH",
            logo: b.LogoPath,
            title: b.Title,
            text: plain(b.Description),
            chips: b.DataClasses.slice(0, 4),
            date: b.AddedDate,
            dateLabel: `Breached ${fmtMonth(b.BreachDate.slice(0, 7))} · added`,
            url: `https://haveibeenpwned.com/Breach/${encodeURIComponent(b.Name)}`,
            tags: [[b.PwnCount >= 1e6 ? "bad" : "warn", `${count(b.PwnCount)} accounts`], b.IsSensitive ? ["bad", "Sensitive"] : null].filter(Boolean)
          }));
      }
    },
    news: {
      desc: "Latest CISA cybersecurity advisories and news, refreshed hourly.",
      source: ["CISA", "https://www.cisa.gov/news-events/cybersecurity-advisories"],
      async load() {
        const r = await fetch("assets/feeds/cisa.json", { cache: "no-cache" });
        if (!r.ok) throw new Error(r.status);
        const j = await r.json();
        return j.items.slice(0, 15).map((i) => ({
          id: "CISA",
          title: i.title,
          text: i.summary,
          date: i.date,
          dateLabel: "",
          url: i.url,
          tags: [[i.kind === "advisory" ? "warn" : "info", i.kind === "advisory" ? "Advisory" : "News"]]
        }));
      }
    }
  };

  const feedBody = $("#feedBody"), feedDesc = $("#feedDesc"), feedFoot = $("#feedFoot");
  let currentFeed = "kev";

  async function getFeed(key) {
    const ck = `feed:${key}`;
    try {
      const c = JSON.parse(sessionStorage.getItem(ck) || "null");
      if (c && Date.now() - c.t < TTL) return c.items;
    } catch {}
    const items = await FEEDS[key].load();
    try { sessionStorage.setItem(ck, JSON.stringify({ t: Date.now(), items })); } catch {}
    return items;
  }

  async function showFeed(key) {
    currentFeed = key;
    const f = FEEDS[key];
    $$(".rail-tab").forEach((t) => t.setAttribute("aria-selected", t.dataset.feed === key));
    feedDesc.textContent = f.desc;
    feedFoot.innerHTML = `Source: <a href="${f.source[1]}" target="_blank" rel="noopener">${f.source[0]} ↗</a> · ${f.license || "public domain"}`;
    feedBody.innerHTML = Array.from({ length: 5 }, () => '<div class="feed-item skeleton"><i></i><i></i><i></i></div>').join("");
    try {
      const items = await getFeed(key);
      if (currentFeed !== key) return; // user switched tabs meanwhile
      feedBody.innerHTML = items.length ? items.map((it) => `
        <a class="feed-item" href="${esc(it.url)}" target="_blank" rel="noopener">
          <div class="fi-top"><span class="fi-id mono">${esc(it.id)}</span>${it.tags.map(([c, t]) => `<span class="tag ${c}">${esc(t)}</span>`).join("")}</div>
          ${it.title ? `<div class="fi-title">${it.logo ? `<img class="fi-logo" src="${esc(it.logo)}" alt="" loading="lazy" onerror="this.remove()">` : ""}${esc(it.title)}</div>` : ""}
          ${it.text ? `<div class="fi-text">${esc(it.text)}</div>` : ""}
          ${it.chips?.length ? `<div class="fi-chips">${it.chips.map((c) => `<span>${esc(c)}</span>`).join("")}</div>` : ""}
          ${it.date ? `<div class="fi-meta mono">${it.dateLabel ? it.dateLabel + " " : ""}${ago(it.date)}</div>` : ""}
        </a>`).join("")
        : `<p class="rail-note">Nothing new in this window. Check back soon.</p>`;
      feedBody.scrollTop = 0;
    } catch (err) {
      if (currentFeed !== key) return;
      feedBody.innerHTML = `<p class="rail-note">Couldn't load this feed right now. <a class="hl" href="${f.source[1]}" target="_blank" rel="noopener">Open ${esc(f.source[0])} ↗</a></p>`;
    }
  }
  $(".rail-tabs").addEventListener("click", (e) => {
    const t = e.target.closest(".rail-tab");
    if (t && t.dataset.feed !== currentFeed) showFeed(t.dataset.feed);
  });

  // Desktop only: nothing is fetched on phones/tablets; starts if a window grows to desktop width.
  const desktopMQ = matchMedia("(min-width: 1280px)");
  const startFeed = () => {
    if (startFeed.done || !desktopMQ.matches || document.body.classList.contains("rail-hidden")) return;
    startFeed.done = true;
    showFeed("kev");
  };
  desktopMQ.addEventListener("change", startFeed);

  /* ---------- Hide / show the right rail (remembered) ---------- */
  const railToggle = $("#railToggle"), railOpen = $("#railOpen");
  const setRail = (hidden) => {
    document.body.classList.toggle("rail-hidden", hidden);
    railOpen.setAttribute("aria-expanded", !hidden);
    railToggle.setAttribute("aria-expanded", !hidden);
    try { localStorage.setItem("railHidden", hidden ? "1" : "0"); } catch {}
    if (!hidden) startFeed();
  };
  try { if (localStorage.getItem("railHidden") === "1") document.body.classList.add("rail-hidden"); } catch {}
  railToggle.addEventListener("click", () => setRail(true));
  railOpen.addEventListener("click", () => setRail(false));
  startFeed();

  /* ---------- Footer word art (packed security word cloud) ----------
     Words are measured in the DOM, then placed largest-first along an
     Archimedean spiral from the centre; a spot is taken only if its box
     overlaps nothing already placed. ~30% of words run vertically. */
  const WORDS = [
    ["CYBER", 10, "accent"], ["SECURITY", 9.6, "accent"],
    ["RED TEAM", 7], ["MALWARE", 7], ["BREACH", 6.5, "v"], ["ZERO TRUST", 6], ["EXPLOIT", 6, "v"],
    ["PENTEST", 6], ["IDENTITY", 5.5], ["CLOUD", 5.5, "v"], ["NETWORK", 5.5], ["ACCESS", 5.5],
    ["ZERO-DAY", 5, "v"], ["THREAT", 5], ["AGENTIC AI", 5], ["RANSOMWARE", 4.5], ["AUDIT", 4.5, "v"],
    ["OWASP", 4.5], ["PRIVACY", 4.5], ["DETECTION", 4, "v"], ["RESPONSE", 4], ["PHISHING", 4],
    ["ACTIVE DIRECTORY", 3.5], ["COMPLIANCE", 3.5], ["GOVERNANCE", 3.5, "v"], ["LOGS", 4, "v"],
    ["API", 4.5], ["VULNERABLE", 3.5], ["ENCRYPTION", 3.5, "v"], ["FORENSICS", 3], ["HACKERS", 3.5],
    ["PASSWORDS", 3, "v"], ["FIREWALL", 3], ["KERBEROS", 3], ["BUG BOUNTY", 3], ["RISK", 3.5, "v"],
    ["SIEM", 3], ["SOC", 3], ["IAM", 3], ["MFA", 2.5], ["SSO", 2.5], ["DLP", 2.5], ["GRC", 3],
    ["XSS", 2.5], ["SSRF", 2.5, "v"], ["IDOR", 2.5], ["RCE", 2.5], ["SQLI", 2.5], ["CSRF", 2.5, "v"],
    ["PAYLOAD", 2.5], ["RECON", 2.5, "v"], ["FUZZING", 2.5], ["REVERSING", 2.5], ["MOBILE", 2.5, "v"],
    ["AZURE", 2.5], ["AWS", 2.5], ["LLM", 2.5], ["PROMPT INJECTION", 2], ["SANDBOX", 2, "v"],
    ["PATCH", 2], ["BACKDOOR", 2], ["BOTNET", 2, "v"], ["TOKENS", 2], ["HASHES", 2], ["INSIDER", 2],
    ["INCIDENT", 2, "v"], ["SOFTWARE", 2], ["INFRASTRUCTURE", 1.8], ["PROTECTION", 2], ["DEVICE", 2, "v"],
    ["TRAILS", 1.8], ["LEGAL", 1.8], ["SHARING", 1.8, "v"], ["BROWSER", 1.8], ["APPS", 1.8]
  ];
  // Small terms used only by the gap-filling pass (each used at most once)
  const FILLERS = [
    "SECURE", "DATA", "CODE", "SHELL", "ROOT", "ADMIN", "PORTS", "SCAN", "VPN", "DNS", "TLS", "SSH", "KEYS",
    "CERTS", "AUTH", "OAUTH", "JWT", "SAML", "LDAP", "SMB", "HTTP", "WAF", "EDR", "XDR", "IDS", "IPS", "APT",
    "IOC", "TTP", "CISO", "NIST", "ISO 27001", "PCI DSS", "GDPR", "SOC 2", "MITRE", "ATT&CK", "CVE", "CVSS",
    "KEV", "OSINT", "C2", "BEACON", "PIVOT", "LATERAL", "HOOKING", "FRIDA", "BURP", "NMAP", "LOOT", "FLAGS",
    "CTF", "DEBUG", "BINARY", "HEAP", "STACK", "ROP", "DMZ", "PROXY", "SPOOFING", "SNIFFING", "WORM", "TROJAN",
    "ROOTKIT", "SPYWARE", "KEYLOGGER", "CIPHER", "SALT", "AES", "RSA", "PKI", "HUNTING", "TRIAGE", "ALERTS",
    "RULES", "YARA", "SIGMA", "SPLUNK", "SENTINEL", "DEFENDER", "INTUNE", "ENTRA ID", "POLICY", "GATEWAY",
    "LOCKDOWN", "HARDENING", "BASELINE", "PRIVESC", "MIMIKATZ", "BLOODHOUND", "NTLM", "RELAY", "SPRAY",
    "BRUTE FORCE", "WORDLIST", "EXFIL", "STAGING", "IMPLANT", "OPSEC", "THREAT INTEL", "DARK WEB", "LEAKS",
    "VISHING", "SMISHING", "DEEPFAKE", "BEC", "SUPPLY CHAIN", "SBOM", "SAST", "DAST", "SCA", "DEVSECOPS",
    "CONTAINERS", "KUBERNETES", "IAC", "SECRETS", "VAULT", "BACKUPS", "RESILIENCE", "RECOVERY", "BCP"
  ];
  const art = $("#wordart");
  const WA_FONT = '"Oswald", "Bahnschrift Condensed", "Arial Narrow", sans-serif';
  const LH = 0.86; // must match .wa line-height
  const mctx = document.createElement("canvas").getContext("2d");
  // canvas runs ~1–2% narrower than DOM text rendering, so add a small safety margin
  const measure = (t, fs, wt) => { mctx.font = `${wt} ${fs}px ${WA_FONT}`; return (mctx.measureText(t).width - t.length * 0.005 * fs) * 1.03 + 1; };

  function layoutWordArt() {
    const W = art.clientWidth;
    if (!W) return;
    const H = Math.round(Math.min(560, Math.max(260, W * (W < 600 ? 0.9 : 0.42))));
    let res;
    // shrink until (nearly) every main word fits, then the filler pass closes the gaps
    for (let scale = 1; scale > 0.35; scale *= 0.92) {
      res = packWords(W, H, scale);
      if (res.mainPlaced >= WORDS.length * 0.97) break;
    }
    renderWordArt(res.out);
  }

  function packWords(W, H, scale) {
    // occupancy grid (2px cells) → fast "is this rectangle free?" checks
    const C = 2, cols = Math.ceil(W / C), rows = Math.ceil(H / C), grid = new Uint8Array(cols * rows);
    const pad = Math.max(1.5, W * 0.0018);
    const free = (x, y, w, h) => {
      if (x < 0 || y < 0 || x + w > W || y + h > H) return false;
      const c0 = Math.max(0, Math.floor((x - pad) / C)), c1 = Math.min(cols - 1, Math.floor((x + w + pad) / C));
      const r0 = Math.max(0, Math.floor((y - pad) / C)), r1 = Math.min(rows - 1, Math.floor((y + h + pad) / C));
      for (let r = r0; r <= r1; r++) { const o = r * cols; for (let c = c0; c <= c1; c++) if (grid[o + c]) return false; }
      return true;
    };
    const out = [];
    const put = (o) => {
      const c0 = Math.floor(o.x / C), c1 = Math.min(cols - 1, Math.floor((o.x + o.w) / C));
      const r0 = Math.floor(o.y / C), r1 = Math.min(rows - 1, Math.floor((o.y + o.h) / C));
      for (let r = r0; r <= r1; r++) grid.fill(1, r * cols + c0, r * cols + c1 + 1);
      out.push(o);
    };
    const box = (t, fs, wt, v) => { const len = measure(t, fs, wt), th = fs * LH; return v ? { w: th, h: len } : { w: len, h: th }; };

    const maxFS = Math.min(W * 0.115, H * 0.26) * scale, minFS = Math.max(9, W * 0.014 * scale);
    const items = WORDS.map(([t, w, f]) => {
      const fs = minFS + (maxFS - minFS) * Math.pow(w / 10, 1.35), wt = w >= 4.5 ? 700 : w >= 2.5 ? 500 : 400, v = f === "v";
      return { t, fs, wt, v, accent: f === "accent", o: 0.45 + w / 18, ...box(t, fs, wt, v) };
    });

    // 1) headline: CYBER centred directly above SECURITY
    const cx = W / 2, cy = H / 2, aspect = W / H, [a, b] = items, sh = a.h + b.h + pad;
    put({ ...a, x: Math.round(cx - a.w / 2), y: Math.round(cy - sh / 2) });
    put({ ...b, x: Math.round(cx - b.w / 2), y: Math.round(cy - sh / 2 + a.h + pad) });
    let mainPlaced = 2;

    // 2) main words, largest first, along an Archimedean spiral from the centre
    for (const it of items.slice(2)) {
      for (let t = 0; t < 1200; t += 0.1) {
        const r = 1.8 * t;
        if (r > W) break;
        const x = Math.round(cx + r * Math.cos(t) * aspect * 0.9 - it.w / 2), y = Math.round(cy + r * Math.sin(t) - it.h / 2);
        if (free(x, y, it.w, it.h)) { put({ ...it, x, y }); mainPlaced++; break; }
      }
    }

    // 3) gap filling: sweep the rectangle; at each free point drop in the first
    //    unused filler term that fits (largest size first, horizontal or vertical)
    const ladder = [2.1, 1.7, 1.35, 1.1, 1].map((m) => Math.max(9, minFS * m));
    const pool = [...FILLERS];
    const step = Math.max(3, Math.round(W * 0.003));
    for (let y = 0; y < H && pool.length; y += step) {
      for (let x = 0; x < W && pool.length; x += step) {
        if (grid[Math.floor(y / C) * cols + Math.floor(x / C)]) continue;
        let placedHere = false;
        for (const fs of ladder) {
          const wt = fs > minFS * 1.5 ? 500 : 400;
          for (let k = 0; k < Math.min(10, pool.length) && !placedHere; k++) {
            const t = pool[k];
            for (const v of (t.length <= 6 ? [true, false] : [false, true])) {
              const bx = box(t, fs, wt, v);
              if (free(x, y, bx.w, bx.h)) {
                put({ t, fs, wt, v, accent: false, fill: true, o: 0.34 + (fs / minFS) * 0.07, x, y, ...bx });
                pool.splice(k, 1);
                placedHere = true;
                break;
              }
            }
          }
          if (placedHere) break;
        }
      }
    }
    return { out, mainPlaced };
  }

  function renderWordArt(out) {
    // trim empty rows at top/bottom so the block hugs its words
    const minY = Math.min(...out.map((p) => p.y)), maxY = Math.max(...out.map((p) => p.y + p.h));
    art.style.height = `${Math.ceil(maxY - minY)}px`;
    art.innerHTML = out.map((p, i) =>
      `<span class="wa${p.accent ? " wa-accent" : ""}${p.v ? " wa-v" : ""}${p.fill ? " wa-fill" : ""}" style="left:${p.x}px;top:${(p.y - minY).toFixed(1)}px;font-size:${p.fs.toFixed(1)}px;font-weight:${p.wt};--o:${p.o.toFixed(2)};--i:${Math.min(i, 120)}">${esc(p.t)}</span>`
    ).join("");
  }
  let lastW = 0, waT;
  const relayout = () => { if (art.clientWidth !== lastW) { lastW = art.clientWidth; layoutWordArt(); } };
  const queueRelayout = () => { clearTimeout(waT); waT = setTimeout(relayout, 150); };
  new ResizeObserver(queueRelayout).observe(art);
  // backup trigger: ResizeObserver only fires while the page is being painted
  addEventListener("resize", queueRelayout, { passive: true });
  addEventListener("orientationchange", queueRelayout);
  (document.fonts?.load ? Promise.all([document.fonts.load('700 40px "Oswald"'), document.fonts.load('400 20px "Oswald"')]) : Promise.resolve())
    .catch(() => {}).then(() => { lastW = 0; relayout(); });

  /* ---------- Reveal on scroll ---------- */
  const countUp = (el) => {
    const target = +el.dataset.count;
    if (REDUCED) { el.textContent = target; return; }
    const t0 = performance.now(), dur = 1200;
    const f = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in-view");
      $$("[data-count]", en.target).forEach(countUp);
      io.unobserve(en.target);
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -8% 0px" });
  $$(".reveal, .thread").forEach((el) => io.observe(el));

  /* ---------- Scrollspy + sliding indicator ---------- */
  const indicator = $(".nav-indicator");
  const links = $$("#nav a");
  const setActive = (id) => {
    links.forEach((a) => {
      const on = a.dataset.target === id;
      a.classList.toggle("active", on);
      if (on) {
        a.setAttribute("aria-current", "true");
        indicator.style.transform = `translateY(${a.offsetTop}px)`;
        indicator.style.height = `${a.offsetHeight}px`;
      } else a.removeAttribute("aria-current");
    });
  };
  // at the very bottom no section crosses the spy band → highlight the last item
  const atBottom = () => innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  const spy = new IntersectionObserver((entries) => {
    if (atBottom()) return setActive("connect");
    entries.forEach((en) => { if (en.isIntersecting) setActive(en.target.id); });
  }, { rootMargin: "-40% 0px -55% 0px" });
  $$("main .section").forEach((s) => spy.observe(s));
  setActive("home");
  addEventListener("scroll", () => { if (atBottom()) setActive("connect"); }, { passive: true });
  addEventListener("resize", () => { const a = $("#nav a.active"); if (a) setActive(a.dataset.target); });

  /* ---------- Mobile drawer ---------- */
  const sidebar = $("#sidebar"), scrim = $("#scrim"), menuBtn = $("#menuBtn");
  const toggleMenu = (open) => {
    sidebar.classList.toggle("open", open);
    scrim.hidden = !open;
    menuBtn.setAttribute("aria-expanded", open);
  };
  menuBtn.addEventListener("click", () => toggleMenu(!sidebar.classList.contains("open")));
  scrim.addEventListener("click", () => toggleMenu(false));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) toggleMenu(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape") toggleMenu(false); });

  /* ---------- Light / dark theme (same behaviour as Clarifolio) ----------
     Follows the OS until the visitor picks; the pick is remembered. */
  const themeBtn = $("#themeToggle"), themeLabel = $("#themeLabel");
  const darkMQ = matchMedia("(prefers-color-scheme: dark)");
  const isDark = () => (document.documentElement.dataset.theme || (darkMQ.matches ? "dark" : "light")) === "dark";
  const paintThemeBtn = () => {
    const d = isDark();
    themeBtn.classList.toggle("is-dark", d);
    themeLabel.textContent = d ? "Light" : "Dark";
    themeBtn.setAttribute("aria-label", d ? "Switch to light theme" : "Switch to dark theme");
  };
  themeBtn.addEventListener("click", () => {
    const next = isDark() ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
    paintThemeBtn();
  });
  darkMQ.addEventListener("change", paintThemeBtn);
  paintThemeBtn();

  /* ---------- Card cursor spotlight ---------- */
  document.addEventListener("pointermove", (e) => {
    const c = e.target.closest?.(".card"); if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", `${e.clientX - r.left}px`);
    c.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, { passive: true });
})();
