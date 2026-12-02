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
    hackerone: '<path d="M7.207 0c-.4836 0-.8774.1018-1.1823.3002-.3044.2003-.4592.4627-.4592.7798v21.809c0 .2766.1581.5277.4752.7609.315.2335.7031.3501 1.1664.3501.4427 0 .8306-.1166 1.1678-.3501.3352-.231.5058-.4843.5058-.761V1.0815c0-.319-.1623-.5769-.4893-.7813C8.0644.1018 7.6702 0 7.207 0zm9.5234 8.662c-.4836 0-.8717.0981-1.1683.3007l-4.439 2.7822c-.1988.1861-.2841.4687-.2473.855.0342.3826.2108.747.5238 1.0907.3145.346.6662.5626 1.0684.6547.3963.0899.6973.041.8962-.143l1.7551-1.0951v9.7817c0 .2767.1522.5278.4607.761.3007.2335.6873.3501 1.1504.3501.463 0 .863-.1166 1.1983-.3501.3371-.2332.5058-.4843.5058-.761V9.7381c0-.3193-.165-.577-.4898-.7754-.3252-.2026-.7288-.3007-1.2143-.3007z"/>', // official logo, Simple Icons (CC0)
    tryhackme: '<path d="M10.705 0C7.54 0 4.902 2.285 4.349 5.291a4.525 4.525 0 0 0-4.107 4.5 4.525 4.525 0 0 0 4.52 4.52h6.761a.625.625 0 1 0 0-1.25H4.761a3.273 3.273 0 0 1-3.27-3.27A3.273 3.273 0 0 1 6.59 7.08a.625.625 0 0 0 .7-1.035 4.488 4.488 0 0 0-1.68-.69 5.223 5.223 0 0 1 5.096-4.104 5.221 5.221 0 0 1 5.174 4.57 4.489 4.489 0 0 0-.488.305.625.625 0 1 0 .731 1.013 3.245 3.245 0 0 1 1.912-.616 3.278 3.278 0 0 1 3.203 2.61.625.625 0 0 0 1.225-.251 4.533 4.533 0 0 0-4.428-3.61 4.54 4.54 0 0 0-.958.105C16.556 2.328 13.9 0 10.705 0zm5.192 10.64a.925.925 0 0 0-.462.108.913.913 0 0 0-.313.29 1.27 1.27 0 0 0-.175.427 2.39 2.39 0 0 0-.054.514c0 .181.018.353.054.517.036.164.095.307.175.43a.899.899 0 0 0 .313.297c.127.073.281.11.462.11.18 0 .334-.037.46-.11a.897.897 0 0 0 .309-.296c.08-.124.137-.267.173-.431.036-.164.054-.336.054-.517 0-.18-.018-.352-.054-.514a1.271 1.271 0 0 0-.173-.426.901.901 0 0 0-.309-.291.917.917 0 0 0-.46-.108zm6.486 0a.925.925 0 0 0-.462.108.913.913 0 0 0-.313.29 1.27 1.27 0 0 0-.175.427 2.39 2.39 0 0 0-.053.514c0 .181.017.353.053.517.036.164.095.307.175.43a.899.899 0 0 0 .313.297c.127.073.281.11.462.11.18 0 .334-.037.46-.11a.897.897 0 0 0 .31-.296c.078-.124.136-.267.172-.431.036-.164.054-.336.054-.517 0-.18-.018-.352-.054-.514a1.271 1.271 0 0 0-.173-.426.901.901 0 0 0-.308-.291.916.916 0 0 0-.461-.108zm-8.537.068l-.84.618.313.43.476-.368v1.877h.603v-2.557zm6.486 0l-.841.618.314.43.477-.368v1.877h.603v-2.557zm-4.435.445c.08 0 .143.028.193.084.05.057.087.127.114.21.026.083.044.173.054.269a2.541 2.541 0 0 1 0 .533c-.01.097-.028.187-.054.27a.584.584 0 0 1-.114.21.243.243 0 0 1-.193.085.248.248 0 0 1-.195-.086.584.584 0 0 1-.118-.209 1.245 1.245 0 0 1-.056-.27 2.645 2.645 0 0 1 0-.533c.01-.096.029-.186.056-.27a.583.583 0 0 1 .118-.209.25.25 0 0 1 .195-.084zm6.486 0c.08 0 .144.028.193.084.05.057.087.127.114.21.027.083.044.173.054.269a2.541 2.541 0 0 1 0 .533c-.01.097-.027.187-.054.27a.584.584 0 0 1-.114.21.243.243 0 0 1-.193.085.249.249 0 0 1-.195-.086.581.581 0 0 1-.117-.209 1.245 1.245 0 0 1-.056-.27 2.642 2.642 0 0 1 0-.533c.01-.096.028-.186.056-.27a.58.58 0 0 1 .117-.209.25.25 0 0 1 .195-.084zm-2.191 3.51a.93.93 0 0 0-.463.109.908.908 0 0 0-.312.291c-.08.122-.139.263-.175.426a2.383 2.383 0 0 0-.054.514c0 .18.018.353.054.516.036.164.094.308.175.432a.91.91 0 0 0 .312.296.92.92 0 0 0 .463.11c.18 0 .333-.037.46-.11a.892.892 0 0 0 .308-.296 1.32 1.32 0 0 0 .174-.432c.036-.163.054-.335.054-.516 0-.18-.018-.352-.054-.514a1.274 1.274 0 0 0-.174-.426.89.89 0 0 0-.309-.291.918.918 0 0 0-.46-.108zm-6.402.07l-.841.617.314.43.476-.369v1.878h.604v-2.557zm2.125 0l-.841.617.314.43.477-.369v1.878h.603v-2.557zm2.116 0l-.84.617.313.43.477-.369v1.878h.603v-2.557zm2.16.443c.08 0 .144.028.194.085a.605.605 0 0 1 .114.21c.026.083.044.172.053.269a2.639 2.639 0 0 1 0 .532 1.28 1.28 0 0 1-.053.27.585.585 0 0 1-.114.21.244.244 0 0 1-.193.085.25.25 0 0 1-.196-.085.589.589 0 0 1-.117-.21 1.245 1.245 0 0 1-.056-.27 2.597 2.597 0 0 1 0-.532c.01-.097.028-.186.056-.27a.589.589 0 0 1 .117-.209.249.249 0 0 1 .196-.085zm-6.729 3.073a.676.676 0 0 0-.335.078.661.661 0 0 0-.227.211.91.91 0 0 0-.127.31c-.027.118-.04.242-.04.373s.013.256.04.375a.93.93 0 0 0 .127.313.65.65 0 0 0 .227.215c.092.053.204.08.335.08a.655.655 0 0 0 .334-.08.65.65 0 0 0 .225-.215c.057-.09.1-.194.125-.313a1.75 1.75 0 0 0 .04-.375c0-.13-.014-.255-.04-.373a.931.931 0 0 0-.125-.31.658.658 0 0 0-.225-.21.667.667 0 0 0-.334-.08zm3.086 0a.675.675 0 0 0-.336.078.661.661 0 0 0-.226.211.907.907 0 0 0-.127.31 1.69 1.69 0 0 0-.04.373c0 .131.013.256.04.375a.928.928 0 0 0 .127.313c.058.09.134.162.226.215.093.053.205.08.336.08a.655.655 0 0 0 .334-.08.65.65 0 0 0 .224-.215c.058-.09.1-.194.126-.313a1.752 1.752 0 0 0 0-.748.94.94 0 0 0-.126-.31.657.657 0 0 0-.224-.21.667.667 0 0 0-.334-.08zm5.108 0a.675.675 0 0 0-.336.078.661.661 0 0 0-.226.211.91.91 0 0 0-.127.31c-.027.118-.04.242-.04.373s.013.256.04.375a.931.931 0 0 0 .127.313c.058.09.134.162.226.215.093.053.205.08.336.08.13 0 .243-.027.334-.08a.65.65 0 0 0 .224-.215c.058-.09.1-.194.126-.313a1.75 1.75 0 0 0 .04-.375c0-.13-.014-.255-.04-.373a.943.943 0 0 0-.126-.31.657.657 0 0 0-.224-.21.668.668 0 0 0-.334-.08zm-6.658.05l-.61.448.227.311.346-.266v1.362h.438v-1.856zm3.068 0l-.61.448.227.311.346-.266v1.362h.438v-1.856zm5.108 0l-.611.448.228.311.346-.266v1.362h.438v-1.856zm-9.712.322c.058 0 .105.02.14.062a.421.421 0 0 1 .083.151.96.96 0 0 1 .04.196 1.932 1.932 0 0 1 0 .386.954.954 0 0 1-.04.197.421.421 0 0 1-.083.152.176.176 0 0 1-.14.061.18.18 0 0 1-.141-.06.427.427 0 0 1-.085-.153.887.887 0 0 1-.041-.197 1.96 1.96 0 0 1 0-.386.893.893 0 0 1 .04-.196.42.42 0 0 1 .086-.151.181.181 0 0 1 .141-.062zm3.086 0c.058 0 .104.02.14.062a.421.421 0 0 1 .082.151.94.94 0 0 1 .04.196 1.906 1.906 0 0 1 0 .386.93.93 0 0 1-.04.197.421.421 0 0 1-.082.152.176.176 0 0 1-.14.061.18.18 0 0 1-.141-.06.42.42 0 0 1-.086-.153.846.846 0 0 1-.04-.197 1.965 1.965 0 0 1-.011-.195c0-.057.004-.121.01-.191a.849.849 0 0 1 .041-.196.42.42 0 0 1 .086-.151.182.182 0 0 1 .141-.062zm5.108 0c.058 0 .104.02.14.062a.421.421 0 0 1 .082.151.92.92 0 0 1 .04.196 1.963 1.963 0 0 1 0 .386.943.943 0 0 1-.04.197.421.421 0 0 1-.082.152.177.177 0 0 1-.14.061.18.18 0 0 1-.142-.06.437.437 0 0 1-.085-.153.95.95 0 0 1-.04-.197 1.965 1.965 0 0 1-.011-.195c0-.057.004-.121.01-.191a.959.959 0 0 1 .04-.196.47.47 0 0 1 .086-.151.181.181 0 0 1 .142-.062zm-1.684 1.814a.675.675 0 0 0-.336.079.66.66 0 0 0-.227.21.91.91 0 0 0-.127.31 1.731 1.731 0 0 0 0 .748.939.939 0 0 0 .127.314c.059.09.134.162.227.215.093.053.205.08.336.08a.66.66 0 0 0 .334-.08.648.648 0 0 0 .224-.215c.058-.09.1-.195.126-.314a1.737 1.737 0 0 0-.001-.747.928.928 0 0 0-.125-.31.65.65 0 0 0-.224-.211.668.668 0 0 0-.334-.079zm3.063 0a.676.676 0 0 0-.336.079.664.664 0 0 0-.227.21.906.906 0 0 0-.127.31 1.74 1.74 0 0 0 0 .748.936.936 0 0 0 .127.314.66.66 0 0 0 .227.215c.092.053.204.08.336.08a.654.654 0 0 0 .334-.08.648.648 0 0 0 .223-.215c.058-.09.1-.195.126-.314a1.74 1.74 0 0 0 0-.747.928.928 0 0 0-.126-.31.65.65 0 0 0-.223-.211.666.666 0 0 0-.334-.079zm-1.545.05l-.611.448.228.312.346-.267v1.363h.438v-1.856zm-1.518.323c.057 0 .104.02.14.061a.42.42 0 0 1 .082.152.91.91 0 0 1 .04.195 1.966 1.966 0 0 1 0 .387.951.951 0 0 1-.04.197.421.421 0 0 1-.082.152.177.177 0 0 1-.14.06.18.18 0 0 1-.142-.06.428.428 0 0 1-.085-.152.914.914 0 0 1-.04-.197 1.96 1.96 0 0 1-.011-.195c0-.058.003-.122.01-.192a.923.923 0 0 1 .041-.195c.02-.06.048-.11.085-.152a.181.181 0 0 1 .142-.061zm3.063 0c.057 0 .104.02.14.061a.42.42 0 0 1 .082.152.94.94 0 0 1 .04.195 1.91 1.91 0 0 1 0 .387.93.93 0 0 1-.04.197.422.422 0 0 1-.083.152.175.175 0 0 1-.14.06.18.18 0 0 1-.141-.06.423.423 0 0 1-.085-.152.907.907 0 0 1-.04-.197 1.95 1.95 0 0 1 0-.387.915.915 0 0 1 .04-.195c.02-.06.048-.11.085-.152a.182.182 0 0 1 .142-.061zm-9.713.185a.465.465 0 0 0-.232.055.456.456 0 0 0-.157.146.627.627 0 0 0-.089.215 1.168 1.168 0 0 0-.027.259c0 .09.009.177.027.26a.648.648 0 0 0 .089.216c.04.063.093.112.157.149a.459.459 0 0 0 .232.056c.09 0 .168-.02.231-.056a.45.45 0 0 0 .156-.149.67.67 0 0 0 .087-.217 1.218 1.218 0 0 0 0-.518.647.647 0 0 0-.087-.215.448.448 0 0 0-.156-.146.458.458 0 0 0-.23-.055zm1.052.035l-.423.31.158.217.24-.185v.944h.303v-1.286zm-1.052.224c.04 0 .073.014.097.042a.284.284 0 0 1 .057.105.69.69 0 0 1 .028.136c.004.049.007.092.007.133 0 .04-.003.086-.007.135a.684.684 0 0 1-.028.136.285.285 0 0 1-.057.105.123.123 0 0 1-.097.043.125.125 0 0 1-.098-.043.298.298 0 0 1-.059-.105.612.612 0 0 1-.028-.136 1.39 1.39 0 0 1 0-.268.62.62 0 0 1 .028-.136.297.297 0 0 1 .06-.105.125.125 0 0 1 .097-.042zm3.775 1.394a.463.463 0 0 0-.232.054.452.452 0 0 0-.157.146.621.621 0 0 0-.088.214 1.19 1.19 0 0 0 0 .519.641.641 0 0 0 .088.217.46.46 0 0 0 .157.15.458.458 0 0 0 .232.054.454.454 0 0 0 .232-.055.45.45 0 0 0 .155-.149.664.664 0 0 0 .087-.217 1.189 1.189 0 0 0 0-.519.642.642 0 0 0-.087-.214.446.446 0 0 0-.155-.146.459.459 0 0 0-.232-.054zm1.052.034l-.423.31.158.216.24-.185v.945h.303V22.68zm-1.052.223c.04 0 .073.014.098.043a.3.3 0 0 1 .057.105.643.643 0 0 1 .027.135 1.31 1.31 0 0 1 0 .268.654.654 0 0 1-.027.137.307.307 0 0 1-.057.105.124.124 0 0 1-.098.042.125.125 0 0 1-.098-.042.293.293 0 0 1-.059-.105.618.618 0 0 1-.028-.137 1.364 1.364 0 0 1 0-.268.612.612 0 0 1 .028-.135.287.287 0 0 1 .06-.105.123.123 0 0 1 .097-.043z"/>', // official logo, Simple Icons (CC0)
    youtube: '<path d="M2.5 17a24 24 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24 24 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>',
    instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    threads: '<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    amazon: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/><path d="M5 21.5c4 1.6 10 1.6 14 0M17.5 20l1.8 1.5-2.3.6"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
    dumbbell: '<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>',
    palette: '<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2a10 10 0 0 0 0 20c1.7 0 2-1.3 1.3-2.3-.8-1.1-.3-2.7 1.2-2.7H17a5 5 0 0 0 5-5C22 6.5 17.5 2 12 2z"/>'
  };
  // brand logos are solid shapes, so they render filled instead of outlined
  const FILLED = new Set(["hackerone", "tryhackme"]);
  const icon = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true"${FILLED.has(n) ? ' class="ico-fill"' : ""}>${P[n] || P.link}</svg>`;
  const BRAND = {
    linkedin: "#2f8be0", github: "var(--text)", amazon: "#ff9900", hackerone: "var(--text)", tryhackme: "#9be22d",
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
    { id: "extracurriculars", label: "Extra-curriculars", icon: "star", count: (D.extracurriculars || []).length },
    { id: "connect", label: "Connect", icon: "link" }
  ];
  const nav = $("#nav");
  nav.insertAdjacentHTML("beforeend", NAV.map((n) =>
    `<a href="#${n.id}" data-target="${n.id}">${icon(n.icon)}<span>${n.label}</span>${n.count ? `<span class="count">${n.count}</span>` : ""}</a>`
  ).join(""));

  const socialPick = ["linkedin", "github", "hackerone", "tryhackme", "amazon", "youtube", "instagram", "facebook"];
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
            <div class="company-logo${(c.short || "").length > 3 ? " long" : ""}">${esc(c.short || initials(c.company))}</div>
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

  /* ---------- Credly badges ---------- */
  const B = window.BADGES || { items: [] };
  // match a certification to its Credly badge by word overlap (ignores versions, filler words, plurals)
  const STOP = new Set(["the", "of", "and", "in", "for", "with", "a", "an", "v1", "v2", "certificate", "certified", "hours", "12", "microsoft"]);
  const toks = (s) => new Set(s.toLowerCase().replace(/\(.*?\)/g, " ").replace(/[^a-z0-9 ]+/g, " ").split(/\s+/)
    .filter((w) => w && !STOP.has(w)).map((w) => w.replace(/s$/, "")));
  const sim = (a, b) => { const A = toks(a), Bt = toks(b); let n = 0; A.forEach((w) => Bt.has(w) && n++); return n / (A.size + Bt.size - n || 1); };
  const certBadge = new Map();
  D.certifications.forEach((c) => {
    let best = null, score = 0;
    B.items.forEach((b) => { const s = sim(c.name, b.name); if (s > score) { score = s; best = b; } });
    if (best && score >= 0.75) certBadge.set(c, best);
  });

  // badge wall: issuer filter + "show all"
  const issuers = [...B.items.reduce((m, b) => m.set(b.issuer, (m.get(b.issuer) || 0) + 1), new Map())].sort((a, b) => b[1] - a[1]);
  const badgeState = { issuer: "all", all: false };
  const BW_COLLAPSED = 14;
  $("#bwProfile").href = B.profile || "https://www.credly.com/users/7absec";
  $("#bwSub").textContent = B.items.length
    ? `${B.items.length} badges from ${issuers.length} issuers · verified by Credly & Microsoft Learn`
    : "Badges are loading from Credly.";
  $("#badgeFilters").innerHTML =
    `<button class="filter" data-issuer="all" aria-pressed="true">All <span class="n">${B.items.length}</span></button>` +
    issuers.map(([name, n]) => `<button class="filter" data-issuer="${esc(name)}" aria-pressed="false">${esc(name)} <span class="n">${n}</span></button>`).join("");
  function renderBadges() {
    const list = B.items.filter((b) => badgeState.issuer === "all" || b.issuer === badgeState.issuer);
    const shown = badgeState.all ? list : list.slice(0, BW_COLLAPSED);
    $("#badgeGrid").innerHTML = shown.map((b, i) => {
      const expired = b.expires && parse(b.expires) < NOW;
      return `<a class="badge-tile${expired ? " expired" : ""}" href="${esc(b.url)}" target="_blank" rel="noopener" style="--i:${i}" title="Verify “${esc(b.name)}” on ${esc(b.verifiedBy || "Credly")}">
        <img src="${esc(b.image)}" alt="${esc(b.name)} badge" loading="lazy" width="110" height="110">
        <span class="bt-name">${esc(b.name)}</span>
        <span class="bt-meta">${esc(b.issuer)} · ${fmtMonth(b.issued?.slice(0, 7))}${expired ? " · expired" : ""}</span>
      </a>`;
    }).join("");
    const more = $("#bwMore");
    more.hidden = list.length <= BW_COLLAPSED;
    more.textContent = badgeState.all ? "Show fewer" : `Show all ${list.length} badges`;
  }
  renderBadges();
  $("#badgeFilters").addEventListener("click", (e) => {
    const b = e.target.closest(".filter"); if (!b) return;
    badgeState.issuer = b.dataset.issuer;
    $$("#badgeFilters .filter").forEach((x) => x.setAttribute("aria-pressed", x === b));
    renderBadges();
  });
  $("#bwMore").addEventListener("click", () => { badgeState.all = !badgeState.all; renderBadges(); });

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
          const bd = certBadge.get(c);
          return `<article class="glass card lift cert${bd ? " has-badge" : ""}" style="--cat:${cat.color}">
            <div class="cert-top">
              ${bd ? `<a class="cert-badge" href="${esc(bd.url)}" target="_blank" rel="noopener" title="Verify on ${esc(bd.verifiedBy || "Credly")}"><img src="${esc(bd.image)}" alt="${esc(bd.name)} badge" loading="lazy" width="52" height="52"></a>` : ""}
              <div><div class="cert-name">${esc(c.name)}</div>
              <div class="cert-issuer">${esc(c.issuer)}${c.issued ? ` · ${fmtDate(c.issued)}` : ""}</div></div>
            </div>
            ${bd ? `<a class="verified" href="${esc(bd.url)}" target="_blank" rel="noopener">✓ Verified on ${esc(bd.verifiedBy === "Microsoft Learn" ? "Microsoft Learn" : "Credly")}</a>` : ""}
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

  /* ---------- Books (with AI-assistance disclosure) ---------- */
  const BOOKS = [...(D.books || [])].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  if (BOOKS.length) {
    $("#booksBlock").hidden = false;
    $("#booksIc").innerHTML = icon("book");
    $("#papersIc").innerHTML = icon("badge");
    $("#booksCount").textContent = BOOKS.length;
    $("#papersCount").textContent = D.publications.length;
    $("#bookGrid").innerHTML = BOOKS.map((b) => {
      const ai = b.ai || D.aiDisclosure;
      return `<article class="glass card lift book">
        <div class="book-cover">${b.cover
          ? `<img src="${esc(b.cover)}" alt="Cover of ${esc(b.title)}" loading="lazy">`
          : `<span>${icon("book")}</span>`}</div>
        <div class="book-body">
          <h3 class="item-title">${esc(b.title)}</h3>
          ${b.subtitle ? `<p class="book-sub">${esc(b.subtitle)}</p>` : ""}
          <p class="item-meta">${b.date ? fmtDate(b.date) : ""}${b.formats?.length ? ` · ${b.formats.map(esc).join(" · ")}` : ""}</p>
          ${b.description ? `<p class="book-desc">${esc(b.description)}</p>` : ""}
          <p class="ai-note" title="${esc(ai)}"><span class="ai-chip">✦ AI-assisted</span><span>${esc(ai)}</span></p>
          ${b.url ? `<a class="link-chip" href="${esc(b.url)}" target="_blank" rel="noopener">View book ↗</a>` : ""}
        </div>
      </article>`;
    }).join("");
  }

  /* ---------- Publications ---------- */
  renderThread($("#pubThread"), D.publications, (p) => ({
    html: `<article class="glass card lift"><div class="row-gap">
      <div class="pub-icon">${icon("book")}</div>
      <div style="flex:1">
        <div class="item-head"><h3 class="item-title">${esc(p.title)}</h3><span class="item-meta">${fmtDate(p.date)}</span></div>
        <div class="pub-journal">${esc(p.journal)}</div>
      </div></div></article>`
  }));

  /* ---------- Awards (grouped: Professional, Academic) ---------- */
  const AWARD_CATS = [["professional", "Professional", "briefcase"], ["academic", "Academic", "cap"]];
  const awardState = { cat: "all" };
  $("#awardFilters").innerHTML =
    `<button class="filter" data-cat="all" aria-pressed="true">All <span class="n">${D.awards.length}</span></button>` +
    AWARD_CATS.map(([k, l]) => `<button class="filter" data-cat="${k}" aria-pressed="false">${l} <span class="n">${D.awards.filter((a) => a.category === k).length}</span></button>`).join("");
  function renderAwards() {
    const box = $("#awardThread");
    const cats = AWARD_CATS.filter(([k]) => awardState.cat === "all" || awardState.cat === k);
    box.innerHTML = cats.map(([k, l, ic]) => {
      const n = D.awards.filter((a) => a.category === k).length;
      return `<div class="award-group"><h3 class="group-title"><span class="group-ic">${icon(ic)}</span>${l}<span class="n">${n}</span></h3><ol class="thread" data-cat="${k}"></ol></div>`;
    }).join("");
    cats.forEach(([k]) => {
      const list = D.awards.filter((a) => a.category === k).sort((a, b) => parse(b.date) - parse(a.date));
      renderThread(box.querySelector(`.thread[data-cat="${k}"]`), list, (a) => ({
        html: `<article class="glass card lift"${a.assoc ? ` data-assoc="${a.assoc}"` : ""}><div class="item-head">
          <div><h3 class="item-title">${esc(a.title)}</h3><div class="item-sub">${esc(a.issuer)}</div>
          ${a.assoc ? `<div class="assoc">Associated with ${orgChip(a.assoc)}</div>` : ""}</div>
          <div style="text-align:right"><span class="tag ${a.kind === "award" ? "warn" : "info"}">${a.kind === "award" ? "Award" : "Achievement"}</span>
          <div class="item-meta" style="margin-top:6px">${fmtMonth(a.date)}</div></div>
        </div></article>`
      }));
    });
  }
  const replayAwards = () => $$("#awardThread .thread").forEach(replay);
  renderAwards();
  $("#awardFilters").addEventListener("click", (e) => {
    const b = e.target.closest(".filter"); if (!b) return;
    awardState.cat = b.dataset.cat;
    $$("#awardFilters .filter").forEach((x) => x.setAttribute("aria-pressed", x === b));
    renderAwards(); replayAwards();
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
      history.pushState(null, "", `#org-${toOrg.dataset.org}`);
      showPage(el.closest("main .section").id, { focusEl: el, flashEls: [el] });
    } else if (toAwards) {
      e.preventDefault();
      if (awardState.cat !== "all") {
        awardState.cat = "all";
        $$("#awardFilters .filter").forEach((x) => x.setAttribute("aria-pressed", x.dataset.cat === "all"));
        renderAwards(); replayAwards();
      }
      const els = $$(`#awardThread [data-assoc="${toAwards.dataset.awards}"]`);
      if (!els.length) return;
      history.pushState(null, "", "#awards");
      showPage("awards", { focusEl: els[0], flashEls: els });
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

  /* ---------- Extra-curriculars ---------- */
  $("#xcGrid").innerHTML = (D.extracurriculars || []).map((x, i) => `
    <article class="glass card lift xc reveal" style="--i:${i}">
      <div class="xc-top">
        <span class="xc-ic">${icon(x.icon)}</span>
        <div><p class="xc-kind">${esc(x.kind)}</p><h3 class="item-title">${esc(x.title)}</h3></div>
        ${x.status ? `<span class="tag info">${esc(x.status)}</span>` : ""}
      </div>
      <p class="xc-text">${esc(x.text)}</p>
      <div class="xc-foot">
        <div class="fi-chips">${(x.tags || []).map((t) => `<span>${esc(t)}</span>`).join("")}</div>
        ${x.link ? `<a class="link-chip" href="${esc(x.link.url)}" target="_blank" rel="noopener">${esc(x.link.label)} ↗</a>` : ""}
      </div>
    </article>`).join("");

  /* ---------- Connect ---------- */
  const GROUPS = { professional: "Professional", security: "Security platforms", social: "Social media" };
  $("#connectGroups").innerHTML = Object.entries(GROUPS).map(([g, label]) => {
    const links = D.profile.links.filter((l) => (l.group || "social") === g);
    if (!links.length) return "";
    return `<div class="connect-group reveal"><h3>${label}</h3><div class="connect-grid">${links.map((l) => {
      const handle = l.handle || l.url.replace(/^mailto:/, "").replace(/^https?:\/\/(www\.)?/, "");
      return `<a class="glass card connect-card" style="--brand:${BRAND[l.icon] || "var(--accent)"}" href="${esc(l.url)}" target="_blank" rel="noopener">
        <span class="ic">${icon(l.icon)}</span>
        <span class="txt"><span class="lbl">${esc(l.label)}</span><span class="hd" title="${esc(handle)}">${esc(handle)}</span></span>
        <span class="arrow">${icon("arrow")}</span>
      </a>`;
    }).join("")}</div></div>`;
  }).join("");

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

  /* ---------- Pages: one category per page (hash router) ----------
     #experience, #certifications … each show only that section; any other
     hash (e.g. #org-aiktc) opens the page containing that element and
     scrolls to it. Back/forward work via hashchange. */
  const indicator = $(".nav-indicator");
  const links = $$("#nav a");
  const sections = $$("main .section");
  const PAGE_IDS = NAV.map((n) => n.id);
  const BASE_TITLE = document.title;
  const setActive = (id) => {
    links.forEach((a) => {
      const on = a.dataset.target === id;
      a.classList.toggle("active", on);
      if (on) {
        a.setAttribute("aria-current", "page");
        indicator.style.transform = `translateY(${a.offsetTop}px)`;
        indicator.style.height = `${a.offsetHeight}px`;
      } else a.removeAttribute("aria-current");
    });
  };
  addEventListener("resize", () => { const a = $("#nav a.active"); if (a) setActive(a.dataset.target); });

  // prev / next pager at the bottom of every page
  sections.forEach((sec) => {
    const i = PAGE_IDS.indexOf(sec.id);
    if (i < 0) return;
    const prev = NAV[i - 1], next = NAV[i + 1];
    sec.insertAdjacentHTML("beforeend", `<nav class="pager" aria-label="Page navigation">
      ${prev ? `<a class="glass card lift pager-link" href="#${prev.id}"><small>← Previous</small><b>${prev.label}</b></a>` : "<span></span>"}
      ${next ? `<a class="glass card lift pager-link next" href="#${next.id}"><small>Next →</small><b>${next.label}</b></a>` : "<span></span>"}
    </nav>`);
  });

  let currentPage = null;
  function showPage(id, { focusEl = null, flashEls = null } = {}) {
    const sec = $(`#${id}`);
    if (!sec) return;
    if (id !== currentPage) {
      sections.forEach((s) => { s.hidden = s.id !== id; s.classList.toggle("page-in", s.id === id); });
      currentPage = id;
      setActive(id);
      const label = NAV.find((n) => n.id === id)?.label;
      document.title = id === "home" ? BASE_TITLE : `${label} · 7absec`;
      // replay this page's entrance animations
      $$(".reveal, .thread", sec).forEach((el) => { el.classList.remove("in-view"); io.observe(el); });
      if (!focusEl) {
        scrollTo({ top: 0, behavior: "instant" });
        sec.querySelector("h1, h2")?.focus({ preventScroll: true });
      }
    }
    if (focusEl) {
      requestAnimationFrame(() => {
        focusEl.closest(".thread")?.classList.add("in-view");
        focusEl.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "center" });
        if (flashEls) flash(flashEls);
      });
    }
  }
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (!h || PAGE_IDS.includes(h)) return showPage(h || "home");
    const el = document.getElementById(h);
    const page = el?.closest("main .section")?.id;
    if (page) showPage(page, { focusEl: el, flashEls: el.classList.contains("card") ? [el] : null });
    else showPage("home");
  }
  addEventListener("hashchange", route);
  // clicking the link of the page you're on just returns to its top
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (a && a.getAttribute("href") === `#${currentPage}`) scrollTo({ top: 0, behavior: REDUCED ? "auto" : "smooth" });
  });
  // page headings receive focus on navigation (screen readers / keyboard users)
  sections.forEach((s) => s.querySelector("h1, h2")?.setAttribute("tabindex", "-1"));
  route();

  /* ---------- Unique visitor counter (Abacus: free, no account, CORS-enabled) ----------
     Each browser is counted ONCE, ever (remembered in localStorage), so refreshes
     and return visits don't add to it. Only the live site counts; local copies
     skip it. Hidden if the service can't be reached. */
  (async () => {
    const API = "https://abacus.jasoncameron.dev", KEY = "7absec-github-io/unique-visitors";
    const live = location.hostname === "7absec.github.io";
    if (!live) return; // local/test copies neither count nor show visitors
    let counted = false;
    try { counted = localStorage.getItem("uniqueVisitorCounted") === "1"; } catch {}
    const mode = counted ? "get" : "hit";
    try {
      const r = await fetch(`${API}/${mode}/${KEY}`, { cache: "no-store" });
      if (!r.ok) return;
      const { value } = await r.json();
      if (!Number.isFinite(value)) return;
      if (mode === "hit") { try { localStorage.setItem("uniqueVisitorCounted", "1"); } catch {} }
      const label = `${value.toLocaleString("en-IN")} unique visitors`;
      $$(".visits").forEach((el) => {
        el.querySelector(".visit-count").textContent = value.toLocaleString("en-IN");
        el.title = label;
        el.setAttribute("aria-label", label);
        el.hidden = false;
      });
    } catch { /* service unreachable: keep hidden */ }
  })();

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
