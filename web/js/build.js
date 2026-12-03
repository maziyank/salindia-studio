// build.js — Submit outline + build pipeline
// Loaded as a classic script; files share one global scope (see index.html).
"use strict";

  // -------- phase 1: generate outline ----------
  function jobFormData(prompt, extra) {
    const fd = new FormData();
    fd.append("prompt", prompt);
    fd.append("route", state.route);
    if (state.modelId) fd.append("llm_model_id", state.modelId);
    if (state.reasoningEffort) fd.append("reasoning_effort", state.reasoningEffort);
    fd.append("no_confirm", "true");
    fd.append("options", JSON.stringify(state.spec || {}));
    Object.keys(extra || {}).forEach((k) => fd.append(k, extra[k]));
    state.files.forEach((f) => fd.append("files", f, f.name));
    return fd;
  }

  async function submitOutline() {
    state.phase = "outline";
    hideRetryBar();
    state.outline = null;
    state.outlineReady = false;
    state.skippedOutline = false;
    state.done = false;
    $("outlineWrap").hidden = true;
    $("approveBtn").disabled = true;
    outlineStatus("running", "Generating an outline…");
    state.jobId = null;
    setState("queued");
    setStage("Submitting…");
    setBusy(true);
    startTimer();
    showStep(3);

    const fd = jobFormData(state.prompt, { outline_only: "true" });
    logLine("meta", "Design spec: " + (state.spec.canvas_format === "auto" ? "auto size" : state.spec.canvas_label)
      + " · " + (state.spec.page_count || "auto") + " slides"
      + " · " + (state.spec.template || "free design")
      + " · " + frameworkLabel(state.spec.framework)
      + (state.spec.tone ? " · " + state.spec.tone : ""));
    logLine("meta", "Requesting an outline" + (state.files.length ? " with " + state.files.length + " file(s)" : "") + "…");

    try {
      const r = await fetch("/jobs", { method: "POST", headers: authHeaders(), body: fd });
      if (!r.ok) {
        let detail = r.status + " " + r.statusText;
        try { const j = await r.json(); detail = j.detail || j.error || detail; } catch (_) {}
        throw new Error(detail);
      }
      const d = await r.json();
      state.jobId = d.job_id;
      logLine("meta", "Outline job " + d.job_id.slice(0, 12) + "… created.");
      openStream(d.job_id);
    } catch (err) {
      onOutlineFailed(err.message || String(err));
    }
  }

  $("form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const basePrompt = $("prompt").value.trim();
    if (!basePrompt) { showStep(1); toast("Please enter a prompt.", true); $("prompt").focus(); return; }
    state.spec = readSpec();
    state.prompt = composePrompt(basePrompt, state.spec);
    state.route = $("route").value;
    await submitOutline();
  });

  // -------- phase 2: approve & build ----------
  function promptWithOutline(base, outline) {
    const lines = [base.trim(), "", "Approved outline (follow this structure exactly):"];
    lines.push("Deck title: " + (outline.title || "(untitled)"));
    if (outline.narrative) lines.push("Narrative through-line: " + String(outline.narrative).replace(/\s+/g, " ").trim());
    if (Array.isArray(outline.parts) && outline.parts.length) lines.push("Parts: " + outline.parts.join(" · "));
    outline.slides.forEach((s, i) => {
      const isCover = i === 0;
      lines.push((i + 1) + ". " + (isCover ? "[COVER PAGE] " : "") + (s.title || "(untitled slide)"));
      if (s.audience_move) lines.push("   audience move: " + String(s.audience_move).replace(/\s+/g, " ").trim());
      if (s.relationships) lines.push("   relationships: " + String(s.relationships).replace(/\s+/g, " ").trim());
      if (s.layout) lines.push("   layout / composition: " + String(s.layout).replace(/\s+/g, " ").trim());
      if (s.core_message) lines.push("   core message: " + String(s.core_message).replace(/\s+/g, " ").trim());
      (s.bullets || []).forEach((b) => lines.push("   - " + b));
      if (s.data) {
        lines.push("   data:");
        String(s.data).split("\n").forEach((d) => { if (d.trim()) lines.push("     * " + d.trim()); });
      }
      if (s.visualization) lines.push("   visualization: " + String(s.visualization).replace(/\s+/g, " ").trim());
      if (s.images) lines.push("   images: " + String(s.images).replace(/\s+/g, " ").trim());
      if (s.motion) lines.push("   motion: " + String(s.motion).replace(/\s+/g, " ").trim());
      if (s.context) lines.push("   context: " + String(s.context).replace(/\s+/g, " ").trim());
    });
    lines.push(
      "",
      "Build every slide from this outline in order. You may refine wording and visual design, but do not add, remove, or reorder slides.",
      "Slide 1 is the deck's cover page: the deck title, subtitle, presenter/organisation and date. Open the deck with it; body content starts on slide 2.",
      "Content fidelity: every title, bullet, label, number and caption on a slide must come from this approved outline or the attached sources. Do not add new claims, commentary, interpretations, opinions, implications or \"so what\" statements. Never invent figures, dates, names or citations. If evidence is missing, leave it out.",
      "Writing style: plain, specific prose in the deck's language. No hype or empty AI vocabulary (seamless, revolutionary, cutting-edge, AI-powered, leverage, unlock, transform; in Indonesian: solusi terbaik, revolusioner, terobosan, sinergi, holistik, mengakselerasi, di era digital ini, tidak dapat dipungkiri), no em dashes, no rhetorical questions, no generic openers or closers, no forced rule-of-three, no vague quantifiers, no unfounded judgments (signifikan, krusial, strategis). Keep bullets short and factual."
    );
    return lines.join("\n");
  }

  async function approveAndBuild() {
    const outline = collectOutline();
    if (!outline || !outline.slides.length) { toast("Add at least one slide before building.", true); return; }
    state.outline = outline;
    state.outlineReady = true;
    await runBuild(promptWithOutline(state.prompt, outline), false);
  }

  // Skip the outline review entirely: build straight from the prompt and let
  // the agent decide the deck's structure in the build phase.
  async function buildWithoutOutline() {
    const basePrompt = $("prompt").value.trim();
    if (!basePrompt) { showStep(1); toast("Please enter a prompt.", true); $("prompt").focus(); return; }
    state.spec = readSpec();
    state.prompt = composePrompt(basePrompt, state.spec);
    state.route = $("route").value;
    state.outline = null;
    state.outlineReady = false;
    // Stop any outline job that may still be running before starting a build.
    cancelRunningOutline();
    closeStreams();
    await runBuild(state.prompt, true);
  }

  // Shared build-phase submission used by both the approved-outline and the
  // skip-outline paths.
  async function runBuild(prompt, skipped) {
    state.skippedOutline = !!skipped;
    state.phase = "build";
    hideRetryBar();
    state.done = false;
    state.jobId = null;
    state.previewPath = null;
    hidePreview();
    $("result").classList.remove("show");
    clearLog();
    setPercent(null);
    setState("queued");
    setStage("Submitting…");
    setBusy(true);
    startTimer();
    showStep(4);
    $("backToOutline").textContent = skipped ? "← Back to design spec" : "← Back to outline";

    const fd = jobFormData(prompt, {});
    if (skipped) logLine("meta", "Outline skipped — the agent will plan and build the deck in one pass.");
    else logLine("meta", "Approved outline · " + state.outline.slides.length + " slides.");
    logLine("meta", "Building the deck" + (state.files.length ? " with " + state.files.length + " file(s)" : "") + "…");

    try {
      const r = await fetch("/jobs", { method: "POST", headers: authHeaders(), body: fd });
      if (!r.ok) {
        let detail = r.status + " " + r.statusText;
        try { const j = await r.json(); detail = j.detail || j.error || detail; } catch (_) {}
        throw new Error(detail);
      }
      const d = await r.json();
      state.jobId = d.job_id;
      $("jobId").textContent = d.job_id.slice(0, 16) + "…";
      syncStepper();
      logLine("meta", "Build job " + d.job_id.slice(0, 12) + "… created.");
      openStream(d.job_id);
    } catch (err) {
      onFailed(err.message || String(err));
    }
  }
