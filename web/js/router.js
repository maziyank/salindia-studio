// router.js — URL routing / view switching
// Loaded as a classic script; files share one global scope (see index.html).
"use strict";

  // -------- routing (URL params) --------
  // Views are addressable so they can be deep-linked / bookmarked:
  //   /                       -> studio (wizard)
  //   /?view=history&page=2   -> history page, page 2
  //   /?job=<job_id>          -> job detail page
  function readURL() {
    const p = new URLSearchParams(location.search);
    const job = p.get("job") || "";
    return {
      view: p.get("view") || (job ? "job" : "studio"),
      page: Math.max(1, parseInt(p.get("page") || "1", 10) || 1),
      job,
    };
  }
  function writeURL(params, replace) {
    const p = new URLSearchParams();
    const view = params.view || "studio";
    if (view !== "studio") p.set("view", view);
    if (params.page && params.page > 1) p.set("page", String(params.page));
    if (params.job) p.set("job", params.job);
    const q = p.toString();
    const url = location.pathname + (q ? "?" + q : "");
    if (replace) history.replaceState(null, "", url);
    else history.pushState(null, "", url);
  }
  async function route() {
    const { view, page, job } = readURL();
    if (job) { await openJob(job, true); return; }
    if (view === "history") { await openHistory(page, true); return; }
    showView("studio");
  }
  function showView(name) {
    $("loginView").hidden = name !== "login";
    $("wizardView").hidden = name !== "studio";
    $("historyView").hidden = name !== "history";
    $("jobView").hidden = name !== "job";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
