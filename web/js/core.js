// core.js — Shared state, DOM helper, toast
// Loaded as a classic script; files share one global scope (see index.html).
"use strict";


  const $ = (id) => document.getElementById(id);
  const state = {
    files: [],
    jobId: null,
    eventSource: null,
    pollTimer: null,
    tickTimer: null,
    startedAt: 0,
    tokens: { input: 0, output: 0 },
    done: false,
    providersLoaded: false,
    providerOptions: [],
    llmModels: [],          // registered LLM models from Models management
    modelId: "",            // per-session model override ("" = active/default)
    defaultProvider: "",
    serviceReady: false,
    step: 1,
    phase: "idle",          // "idle" | "outline" | "build"
    outline: null,          // { title, narrative, parts: [], slides: [{ title, audience_move,
                            //   relationships, layout, core_message, bullets: [], data,
                            //   visualization, images, motion, context }] }
    outlineReady: false,
    skippedOutline: false,  // true when the user bypassed the outline review
    prompt: "",             // composed prompt used to generate the outline
    spec: null,             // design spec reused for the build phase
    route: "create",
    reasoningEffort: "",   // "" = server default; minimal|low|medium|high
    page: 1,                // history pagination (1-based)
    previewPath: null,      // live-preview proxy path for the active job
  };
  const PAGE_SIZE = 10;

  // -------- toast --------
  let toastTimer, toastClearTimer;
  function toast(msg, isErr) {
    const t = $("toast");
    clearTimeout(toastTimer);
    clearTimeout(toastClearTimer);
    t.textContent = msg;
    // Show as a popover so it enters the top layer, above any <dialog>.
    if (!t.matches(":popover-open")) {
      try { t.showPopover(); } catch (e) { /* unsupported browser */ }
    }
    t.className = "toast show" + (isErr ? " err" : "");
    toastTimer = setTimeout(() => {
      t.className = "toast";
      toastClearTimer = setTimeout(() => {
        t.textContent = "";
        if (t.matches(":popover-open")) t.hidePopover();
      }, 400);
    }, 3600);
  }
