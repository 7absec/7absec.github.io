/* =========================================================================
   Content protection (deterrent layer)
   Blocks: text selection, copy/cut/drag, right-click, and the common
   view-source / save / devtools shortcuts. Form fields keep working.
   NOTE: this stops casual copying only. Static files are always
   downloadable (view-source: URLs, curl, disabling JavaScript).
   ========================================================================= */
(() => {
  "use strict";
  const isField = (el) => !!el?.closest?.("input, textarea, [contenteditable='true']");

  // small glass toast so blocked actions give feedback instead of feeling broken
  let toast, toastT;
  const notify = (msg = "This content is protected") => {
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "protect-toast";
      toast.setAttribute("role", "status");
      document.body.appendChild(toast);
    }
    toast.textContent = `🔒 ${msg}`;
    toast.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => toast.classList.remove("show"), 1800);
  };

  // right-click
  document.addEventListener("contextmenu", (e) => {
    if (isField(e.target)) return;
    e.preventDefault();
    notify("Right-click is disabled");
  });

  // copy / cut / drag (paste is only meaningful in fields, which stay allowed)
  ["copy", "cut"].forEach((type) =>
    document.addEventListener(type, (e) => {
      if (isField(e.target)) return;
      e.preventDefault();
      notify("Copying is disabled");
    })
  );
  document.addEventListener("paste", (e) => { if (!isField(e.target)) e.preventDefault(); });
  document.addEventListener("dragstart", (e) => { if (!isField(e.target)) e.preventDefault(); });
  document.addEventListener("selectstart", (e) => { if (!isField(e.target)) e.preventDefault(); });

  // keyboard shortcuts: view source, save, print-to-file, devtools, select-all/copy
  document.addEventListener("keydown", (e) => {
    const k = e.key.toLowerCase();
    const mod = e.ctrlKey || e.metaKey;
    const devtools =
      e.key === "F12" ||
      (mod && e.shiftKey && ["i", "j", "c", "k"].includes(k)) ||      // Ctrl+Shift+I/J/C, Firefox Ctrl+Shift+K
      (e.metaKey && e.altKey && ["i", "j", "c", "u"].includes(k));    // macOS Cmd+Opt+I/J/C/U
    const source = mod && !e.shiftKey && ["u", "s", "p"].includes(k); // view-source, save, print
    const clip = mod && !e.shiftKey && ["c", "x", "a"].includes(k) && !isField(e.target);
    if (devtools || source || clip) {
      e.preventDefault();
      e.stopPropagation();
      notify(devtools ? "Developer tools are disabled" : source ? "Viewing or saving source is disabled" : "Copying is disabled");
    }
  }, true);
})();
