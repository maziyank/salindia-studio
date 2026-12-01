// wizard.js — Wizard step navigation
// Loaded as a classic script; files share one global scope (see index.html).
"use strict";

  // -------- wizard navigation ----------
  function stepAllowed(n) {
    if (n === 1) return true;
    if (n === 2) return true;
    if (n === 3) return !!state.outline || state.phase === "outline";
    if (n === 4) return state.phase === "build" && !!state.jobId;
    if (n === 5) return state.phase === "build" && !!state.jobId;
    return false;
  }
  function syncStepper() {
    document.querySelectorAll("#stepper .step-pill").forEach((p) => {
      const s = Number(p.dataset.step);
      p.classList.toggle("active", s === state.step);
      p.classList.toggle("done", s < state.step);
      p.disabled = !stepAllowed(s) && s !== state.step;
    });
  }
  function showStep(n) {
    state.step = n;
    ["step1", "step2", "step3", "step4", "step5"].forEach((id, i) => { $(id).hidden = (i + 1) !== n; });
    syncStepper();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
