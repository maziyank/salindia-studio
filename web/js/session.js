// session.js — Busy state, auth headers, recent jobs
// Loaded as a classic script; files share one global scope (see index.html).
"use strict";

  function setBusy(busy) {
    const btn = $("genBtn");
    btn.disabled = busy;
    $("cancelBtn").disabled = !busy;
    const sk = $("skipOutline");
    if (sk) sk.disabled = busy;
    if (busy) {
      const lbl = state.phase === "build" ? "Building…" : "Generating…";
      btn.innerHTML = '<span class="spinner"></span><span>' + lbl + "</span>";
    } else {
      btn.innerHTML = '<span id="genLabel">Generate outline</span>';
    }
    // Keep the approve button consistent with the current phase.
    const ap = $("approveBtn");
    if (ap) {
      ap.disabled = busy || !state.outlineReady;
      if ($("approveLabel")) $("approveLabel").textContent = (busy && state.phase === "build") ? "Building…" : "Approve & build →";
    }
  }

  function authHeaders() {
    // Session auth travels in an HttpOnly cookie that the browser attaches
    // automatically to same-origin requests, so no headers are needed.
    return {};
  }

  // -------- recent --------
  function addRecent(jobId, status) {
    const ul = $("recent");
    const empty = ul.querySelector(".empty");
    if (empty) empty.remove();
    const li = document.createElement("li");
    const name = document.createElement("span");
    name.className = "rname"; name.textContent = jobId.slice(0, 12) + "…";
    const st = document.createElement("span");
    st.className = "rstate"; st.style.fontSize = ".7rem";
    st.style.fontWeight = "700"; st.style.textTransform = "uppercase"; st.style.flex = "none";
    st.textContent = status;
    st.style.color = status === "completed" ? "var(--okc)" : status === "failed" ? "var(--errc)" : "var(--muted)";
    const tm = document.createElement("span");
    tm.className = "rtime"; tm.textContent = new Date().toLocaleTimeString([], { hour12: false });
    li.append(name, st, tm);
    li.title = "Reopen job " + jobId;
    li.onclick = () => reopen(jobId);
    ul.prepend(li);
    while (ul.children.length > 8) ul.lastChild.remove();
  }

  async function reopen(jobId) {
    // Reset view, then attach to an existing job.
    hideRetryBar();
    $("result").classList.remove("show");
    hidePreview();
    state.previewPath = null;
    clearLog();
    state.done = false;
    state.phase = "build";
    state.skippedOutline = false;
    state.jobId = jobId;
    $("backToOutline").textContent = "← Back to outline";
    showStep(4);
    $("jobId").textContent = jobId.slice(0, 16) + "…";
    setState("running");
    setPercent(null);
    startTimer();
    logLine("meta", "Re-attached to job " + jobId + ".");
    openStream(jobId);
    // Also do one status read to catch terminal states that won't re-emit.
    try {
      const r = await fetch("/jobs/" + jobId, { headers: authHeaders() });
      if (r.ok) {
        const rec = await r.json();
        if (rec.preview_path) { state.previewPath = rec.preview_path; showPreview(rec.preview_path); }
        if (rec.status === "queued") setState("queued");
        else if (rec.status === "running") setState("running");
        if (rec.status === "completed") onComplete({ export_path: rec.export_path });
        else if (rec.status === "failed") onFailed(rec.error || "failed");
        else if (rec.status === "cancelled") onCancelled();
      }
    } catch (e) { /* ignore */ }
  }
