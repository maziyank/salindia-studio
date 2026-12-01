// boot.js — Boot
// Loaded as a classic script; files share one global scope (see index.html).
"use strict";

  // -------- history / detail handlers --------
  $("historyOpen").addEventListener("click", () => openHistory(1));
  $("studioOpen").addEventListener("click", () => openStudio(1));
  $("historyRefresh").addEventListener("click", loadHistory);
  $("historyBack").addEventListener("click", () => {
    writeURL({}, true);
    showView("studio");
  });
  window.addEventListener("popstate", route);

  // init
  loadHealth();
  (async () => {
    if (await bootAuth()) await route();
  })();
