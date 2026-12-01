// handlers.js — Wizard buttons, cancel/clear, dialogs
// Loaded as a classic script; files share one global scope (see index.html).
"use strict";

  // -------- wizard button handlers ----------
  function cancelRunningOutline() {
    if (state.phase === "outline" && state.jobId && !state.done && !state.outlineReady) {
      fetch("/jobs/" + state.jobId + "/cancel", { method: "POST", headers: authHeaders() }).catch(() => {});
    }
  }
  // Step 1 → Step 2: require a prompt, then show the design spec.
  $("toSpec").addEventListener("click", () => {
    if (!$("prompt").value.trim()) { toast("Please enter a prompt.", true); $("prompt").focus(); return; }
    showStep(2);
  });
  // Step 2 → Step 1.
  $("backTo1").addEventListener("click", () => showStep(1));
  // Outline → design spec (cancel a still-running outline job).
  $("backToSpec").addEventListener("click", () => {
    cancelRunningOutline();
    closeStreams();
    state.phase = "idle";
    setBusy(false);
    showStep(2);
  });
  $("regenOutline").addEventListener("click", async () => {
    state.spec = readSpec();
    state.prompt = composePrompt($("prompt").value.trim(), state.spec);
    state.route = $("route").value;
    cancelRunningOutline();
    closeStreams();
    await submitOutline();
  });
  $("approveBtn").addEventListener("click", approveAndBuild);
  $("skipOutline").addEventListener("click", buildWithoutOutline);
  $("addSlide").addEventListener("click", addSlide);
  $("refineAll").addEventListener("click", refineAll);
  $("backToOutline").addEventListener("click", () => showStep(state.skippedOutline ? 2 : 3));
  $("toPreview").addEventListener("click", () => showStep(5));
  $("backToBuild").addEventListener("click", () => showStep(4));
  $("stepper").addEventListener("click", (e) => {
    const pill = e.target.closest(".step-pill");
    if (!pill || pill.disabled) return;
    showStep(Number(pill.dataset.step));
  });

  // -------- cancel / clear --------
  $("cancelBtn").addEventListener("click", async () => {
    if (!state.jobId) return;
    try {
      const r = await fetch("/jobs/" + state.jobId + "/cancel", { method: "POST", headers: authHeaders() });
      if (r.ok) { logLine("meta", "Cancellation requested…"); }
      else { toast("Cancel failed (" + r.status + ")", true); }
    } catch (e) { toast("Cancel failed", true); }
  });
  $("clearBtn").addEventListener("click", clearLog);

  // -------- retry / continue --------
  $("retryBtn").addEventListener("click", () => retryCurrentJob("retry"));
  $("continueBtn").addEventListener("click", () => retryCurrentJob("continue"));

  // -------- live preview controls --------
  $("pvToggle").addEventListener("click", () => {
    const body = $("previewBody");
    const collapsed = body.classList.toggle("collapsed");
    $("pvToggle").textContent = collapsed ? "Show" : "Hide";
  });

  $("mcpOpen").addEventListener("click", () => {
    renderMcpSnippet();
    $("mcpDialog").showModal();
  });
  $("mcpClose").addEventListener("click", () => $("mcpDialog").close());
  $("mcpDialog").addEventListener("click", (e) => {
    // close only when the click lands outside the dialog box (backdrop)
    if (e.target !== e.currentTarget) return;
    const r = e.currentTarget.getBoundingClientRect();
    const outside =
      e.clientX < r.left || e.clientX > r.right ||
      e.clientY < r.top || e.clientY > r.bottom;
    if (outside) e.currentTarget.close();
  });

  $("mcpCopy").addEventListener("click", async () => {
    const text = $("mcpSnippet").textContent;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      toast("MCP config copied.");
    } catch (_) {
      toast("Copy failed — select the text manually.", true);
    }
  });
