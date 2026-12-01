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

  // -------- provider dropdown --------
  $("svc").addEventListener("click", (e) => {
    e.stopPropagation();
    toggleProviderMenu();
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest("#providerMenu") && !e.target.closest("#providerList")) {
      closeProviderMenu();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProviderMenu();
  });

  // -------- reasoning effort --------
  $("reasoningEffort").addEventListener("change", (e) => {
    state.reasoningEffort = e.target.value;
  });

  // init
  loadHealth();
  (async () => {
    if (await bootAuth()) await route();
  })();
