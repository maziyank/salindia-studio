// progress.js — Progress UI, live preview, job event handler
// Loaded as a classic script; files share one global scope (see index.html).
"use strict";

  // -------- progress UI ----------
  function setState(s) {
    const b = $("stateBadge");
    const map = {
      idle: ["idle", "idle"], queued: ["queued", "queued"],
      running: ["running", "running"], completed: ["completed", "completed"],
      failed: ["failed", "failed"], cancelled: ["cancelled", "cancelled"],
    };
    const [cls, label] = map[s] || ["idle", s];
    b.className = "badge " + cls;
    b.textContent = label;
  }
  function setPercent(pct) {
    const bar = $("bar"), fill = $("fill");
    if (pct === null || pct === undefined || isNaN(pct)) {
      bar.classList.add("indeterminate");
      fill.dataset.pct = "";
      return;
    }
    bar.classList.remove("indeterminate");
    pct = Math.max(0, Math.min(100, pct));
    fill.style.width = pct + "%";
    fill.dataset.pct = Math.round(pct) + "%";
  }
  function setStage(name) {
    if (name) $("stageName").textContent = name;
  }
  function startTimer() {
    state.startedAt = Date.now();
    state.tokens = { input: 0, output: 0 };
    stopTimer();
    const tick = () => {
      const s = Math.floor((Date.now() - state.startedAt) / 1000);
      const elapsed = s < 60 ? s + "s" : Math.floor(s / 60) + "m " + (s % 60) + "s";
      $("elapsed").textContent = elapsed + " · " + fmtTokenBreakdown(state.tokens);
    };
    tick();
    state.tickTimer = setInterval(tick, 1000);
  }
  function fmtTokens(n) { return Number(n || 0).toLocaleString(); }
  function fmtTokenBreakdown(t) {
    const input = Number((t && t.input) || 0);
    const output = Number((t && t.output) || 0);
    return fmtTokens(input + output) + " tokens (" + fmtTokens(input) + " in / " + fmtTokens(output) + " out)";
  }
  function usageSuffix(d) {
    const u = d && d.usage;
    if (!u) return ".";
    const total = Number(u.input_tokens || 0) + Number(u.output_tokens || 0);
    const parts = ["time " + (d.duration_seconds != null ? d.duration_seconds + "s" : "—")];
    parts.push(fmtTokens(total) + " tokens (" + fmtTokens(u.input_tokens) + " in / " + fmtTokens(u.output_tokens) + " out)");
    if (u.tool_calls != null) parts.push(fmtTokens(u.tool_calls) + " tool calls");
    return " · " + parts.join(" · ") + ".";
  }
  function setTokens(usage) {
    if (!usage) return;
    state.tokens = {
      input: Number(usage.input_tokens || 0),
      output: Number(usage.output_tokens || 0),
    };
    $("elapsed").textContent = $("elapsed").textContent.replace(
      /·\s*[\d,]+ tokens(?:\s*\([^)]*\))?$/,
      "· " + fmtTokenBreakdown(state.tokens)
    );
  }
  function stopTimer() { if (state.tickTimer) { clearInterval(state.tickTimer); state.tickTimer = null; } }

  // -------- live preview ----------
  // Show ppt-master's native editor (proxied) for the current job. `path` is
  // the proxy prefix, e.g. "/jobs/<id>/preview/".
  function showPreview(path) {
    if (!path) return;
    const src = path.endsWith("/") ? path : path + "/";
    const frame = $("previewFrame");
    if (frame.getAttribute("src") !== src) frame.setAttribute("src", src);
    $("pvOpen").href = src;
    $("previewBody").classList.remove("collapsed");
    $("pvToggle").textContent = "Hide";
    $("preview").hidden = false;
    $("previewHint").hidden = true;
  }
  function hidePreview() {
    $("preview").hidden = true;
    $("previewFrame").removeAttribute("src");
    $("pvOpen").href = "#";
    $("previewHint").hidden = false;
  }

  function handleEvent(ev) {
    if (!ev || !ev.type) return;
    if (ev.type === "ping") return;
    const d = ev.data || {};
    const outlining = state.phase === "outline";
    switch (ev.type) {
      case "job.created":
        setState("queued"); logLine("meta", "Job created, queued."); break;
      case "job.started":
        setState("running"); logLine("meta", "Job started.");
        if (outlining) outlineStatus("running", "Reading your prompt and sources…");
        else setStage("Running agent…");
        break;
      case "job.retried":
        state.done = false;
        hideRetryBar();
        setState("queued");
        setPercent(null);
        setStage(d.mode === "continue" ? "Resuming…" : "Re-queued…");
        logLine("meta", d.mode === "continue"
          ? "Job resumed — continuing from previous progress."
          : "Job retried — starting over.");
        if (outlining) {
          state.outlineReady = false;
          outlineStatus("running", d.mode === "continue" ? "Resuming the outline…" : "Regenerating the outline…");
        }
        break;
      case "job.preview":
        if (d.path) {
          state.previewPath = d.path;
          if (!outlining) {
            showPreview(d.path);
            syncStepper();
            logLine("meta", "Live preview ready — open the Review step to watch slides appear.");
          }
        }
        break;
      case "job.outline":
        if (d.outline) { state.outline = d.outline; renderOutline(d.outline); }
        logLine("progress", "▸ Outline received.");
        break;
      case "job.progress": {
        if (d.usage) setTokens(d.usage);
        // Usage-only updates carry no stage; don't spam the log for them.
        if (!d.stage && !d.message) break;
        const stage = d.stage || d.message || "Working…";
        logLine("progress", "▸ " + (d.message || stage));
        if (outlining) { outlineStatus("running", stage); break; }
        setStage(stage);
        if (d.percent !== null && d.percent !== undefined) setPercent(Number(d.percent));
        else if (d.stage === "analyze") setPercent(8);
        else if (d.stage === "design") setPercent(35);
        else if (d.stage === "render") setPercent(65);
        else if (d.stage === "export") setPercent(90);
        break;
      }
      case "job.thought":
        logLine("thought", d.text || "");
        if (outlining && d.text) outlineStatus("running", String(d.text).slice(0, 140));
        break;
      case "job.tool_call": {
        const name = d.name || d.tool || "tool";
        const args = d.args ? JSON.stringify(d.args) : "";
        logLine("tool_call", "→ " + name + (args ? " " + args.slice(0, 300) : ""));
        if (outlining) outlineStatus("running", "Working: " + name + "…");
        else if (/finalize/i.test(name)) setPercent(97);
        break;
      }
      case "job.tool_result": {
        const name = d.name || d.tool || "tool";
        const res = typeof d.result === "string" ? d.result : JSON.stringify(d.result);
        logLine("tool_result", "← " + name + ": " + String(res || "").slice(0, 400));
        break;
      }
      case "job.warning":
        logLine("warn", "! " + (d.message || d.error || "warning")); break;
      case "job.completed":
        if (outlining) onOutlineComplete(d); else onComplete(d);
        break;
      case "job.failed":
        if (outlining) onOutlineFailed(d.error || d.reason || "outline failed");
        else onFailed(d.error || d.reason || "agent failed");
        break;
      case "job.cancelled":
        if (outlining) onOutlineFailed("cancelled"); else onCancelled();
        break;
    }
  }
