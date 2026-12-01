// lifecycle.js — Terminal handlers + event streaming
// Loaded as a classic script; files share one global scope (see index.html).
"use strict";

  function onOutlineComplete(d) {
    stopTimer();
    state.outlineReady = true;
    state.skippedOutline = false;
    state.done = true;
    closeStreams();
    setBusy(false);
    hideRetryBar();
    const outline = (d && d.outline) || state.outline;
    if (!outline) { outlineStatus("err", "The agent finished without returning an outline."); return; }
    renderOutline(outline);
    outlineStatus("ok", "Outline ready — edit any slide below, then approve to build.");
    showStep(3);
    toast("Outline ready — review and approve it.");
  }
  function onOutlineFailed(err) {
    stopTimer();
    state.done = true;
    closeStreams();
    setBusy(false);
    outlineStatus("err", "Could not generate an outline: " + err);
    if (!stepAllowed(2)) { state.phase = "outline"; }
    showStep(3);
    showRetryBar(false);
    toast("Outline failed: " + err, true);
  }

  function onComplete(d) {
    state.done = true;
    stopTimer();
    setTokens(d.usage);
    setState("completed");
    hideRetryBar();
    setPercent(100);
    setStage("Deck ready");
    logLine("done", "✓ Job completed" + usageSuffix(d));
    const dl = $("dlBtn");
    dl.href = "/jobs/" + state.jobId + "/export";
    dl.setAttribute("download", "");
    $("resultName").textContent = d.export_path ? String(d.export_path).split("/").pop() : (state.jobId + ".pptx");
    $("result").classList.add("show");
    syncStepper();
    showStep(5);
    closeStreams();
    setBusy(false);
    addRecent(state.jobId, "completed");
    toast("Deck ready — download available.");
  }
  function onFailed(err) {
    state.done = true;
    stopTimer();
    setState("failed");
    setStage("Failed");
    $("bar").classList.remove("indeterminate");
    logLine("err", "✕ Job failed: " + err);
    closeStreams();
    setBusy(false);
    addRecent(state.jobId, "failed");
    showRetryBar(true);
    toast("Job failed: " + err, true);
  }
  function onCancelled() {
    state.done = true;
    stopTimer();
    setState("cancelled");
    setStage("Cancelled");
    $("bar").classList.remove("indeterminate");
    logLine("warn", "Job cancelled.");
    closeStreams();
    setBusy(false);
    addRecent(state.jobId, "cancelled");
    showRetryBar(true);
  }

  // -------- retry / continue --------
  function showRetryBar(canContinue) {
    const bar = $("retryBar");
    if (!bar) return;
    // Only a job that actually exists can be retried; a failed submission
    // (e.g. the POST /jobs request was rejected) has nothing to re-run.
    if (!state.jobId) { bar.hidden = true; return; }
    bar.hidden = false;
    const c = $("continueBtn");
    if (c) c.hidden = !canContinue;
  }
  function hideRetryBar() {
    const bar = $("retryBar");
    if (bar) bar.hidden = true;
  }
  async function retryCurrentJob(mode) {
    if (!state.jobId) return;
    try {
      const r = await fetch("/jobs/" + state.jobId + "/retry", {
        method: "POST",
        headers: Object.assign({ "Content-Type": "application/json" }, authHeaders()),
        body: JSON.stringify({ mode: mode }),
      });
      if (!r.ok) {
        const d = await r.json().catch(() => ({}));
        toast(d.detail || ("Retry failed (" + r.status + ")"), true);
        return;
      }
      hideRetryBar();
      toast(mode === "continue" ? "Resuming job…" : "Retrying job…");
      if (state.phase === "outline") {
        outlineStatus("running", mode === "continue" ? "Resuming the outline…" : "Regenerating the outline…");
      }
      reattach(state.jobId, mode);
    } catch (e) { toast("Retry failed", true); }
  }
  function reattach(jobId, mode) {
    // Re-open the stream for a re-queued job while keeping the current phase.
    closeStreams();
    state.done = false;
    clearLog();
    setState("queued");
    setPercent(null);
    setStage(mode === "continue" ? "Resuming…" : "Re-queued…");
    setBusy(true);
    startTimer();
    logLine("meta", "Job re-queued under " + jobId.slice(0, 12) + "…");
    openStream(jobId);
  }

  // -------- streaming ----------
  function openStream(jobId) {
    closeStreams();
    const ES = window.EventSource;
    if (ES) {
      // The session cookie is sent automatically with the EventSource request.
      const es = new ES("/jobs/" + jobId + "/events");
      state.eventSource = es;
      es.onmessage = (m) => {
        try { handleEvent(JSON.parse(m.data)); } catch (e) { /* ignore */ }
      };
      es.onerror = () => {
        // EventSource retries automatically; fall back to polling if closed.
        if (state.done) return;
        logLine("meta", "Stream interrupted — polling for status…");
        startPolling(jobId);
      };
    } else {
      startPolling(jobId);
    }
  }

  function startPolling(jobId) {
    if (state.pollTimer || state.done) return;
    state.pollTimer = setInterval(async () => {
      try {
        const r = await fetch("/jobs/" + jobId, { headers: authHeaders() });
        if (!r.ok) return;
        const rec = await r.json();
        const outlining = state.phase === "outline";
        if (rec.status === "completed") {
          if (outlining) onOutlineComplete({ outline: rec.outline });
          else onComplete({ export_path: rec.export_path, export_name: rec.export_name, usage: rec.usage, duration_seconds: rec.duration_seconds });
        } else if (rec.status === "failed") {
          if (outlining) onOutlineFailed(rec.error || "failed");
          else onFailed(rec.error || "failed");
        } else if (rec.status === "cancelled") {
          if (outlining) onOutlineFailed("cancelled");
          else onCancelled();
        }
      } catch (e) { /* keep polling */ }
    }, 2500);
  }

  function closeStreams() {
    if (state.eventSource) { state.eventSource.close(); state.eventSource = null; }
    if (state.pollTimer) { clearInterval(state.pollTimer); state.pollTimer = null; }
  }
