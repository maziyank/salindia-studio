// job.js — Job detail page
// Loaded as a classic script; files share one global scope (see index.html).
"use strict";

  // -------- job detail page --------
  async function openJob(jobId, fromRoute) {
    showView("job");
    if (!fromRoute) writeURL({ job: jobId });
    const box = $("jobDetail");
    box.innerHTML = '<div class="placeholder">Loading job…</div>';
    try {
      const r = await fetch("/jobs/" + jobId, { headers: authHeaders() });
      if (r.status === 401) { showLogin("Your session expired. Please sign in again."); return; }
      if (!r.ok) throw new Error("HTTP " + r.status);
      const job = await r.json();
      renderJobDetail(job);
    } catch (e) {
      box.innerHTML = "";
      const err = document.createElement("div");
      err.className = "placeholder";
      err.textContent = "Could not load job: " + (e.message || e) + ".";
      box.appendChild(err);
    }
  }
  function jobSection(title, node) {
    const wrap = document.createElement("div");
    wrap.className = "job-sec";
    const h = document.createElement("h3");
    h.textContent = title;
    wrap.append(h, node);
    return wrap;
  }
  function jobPre(text) {
    const el = document.createElement("pre");
    el.className = "job-pre";
    el.textContent = text;
    return el;
  }
  function detailRow(dl, label, value, mono) {
    const dt = document.createElement("dt");
    dt.textContent = label;
    const dd = document.createElement("dd");
    if (value instanceof Node) dd.appendChild(value);
    else dd.textContent = value == null || value === "" ? "—" : String(value);
    if (mono) dd.style.fontFamily = '"JetBrains Mono", monospace';
    dl.append(dt, dd);
    return dd;
  }
  function renderJobDetail(job) {
    const box = $("jobDetail");
    box.innerHTML = "";
    const spec = job.spec || {};
    const u = job.usage || {};

    const grid = document.createElement("dl");
    grid.className = "job-grid";
    const badge = document.createElement("span");
    badge.className = "badge " + histStatusClass(job.status);
    badge.textContent = job.status;
    detailRow(grid, "Status", badge);
    detailRow(grid, "Job ID", job.job_id, true);
    detailRow(grid, "Route", spec.route || "create");
    const modelEntry = (state.llmModels || []).find(
      (m) => String(m.id) === String(spec.llm_model_id)
    );
    detailRow(grid, "Model", modelEntry
      ? modelEntry.model + " · " + modelEntry.provider
      : (spec.provider_override || "default"));
    detailRow(grid, "Reasoning effort", spec.reasoning_effort || "default");
    detailRow(grid, "Created", fmtTime(job.created_at));
    detailRow(grid, "Started", fmtTime(job.started_at));
    detailRow(grid, "Finished", fmtTime(job.finished_at));
    detailRow(grid, "Duration", job.duration_seconds != null ? job.duration_seconds + "s" : "—");
    const inTok = Number(u.input_tokens || 0), outTok = Number(u.output_tokens || 0);
    detailRow(grid, "Tokens", fmtTokens(inTok + outTok) + " (" + fmtTokens(inTok) + " in / " + fmtTokens(outTok) + " out)");
    detailRow(grid, "Tool calls", u.tool_calls != null ? fmtTokens(u.tool_calls) : "—");
    detailRow(grid, "Iterations", u.iterations != null ? fmtTokens(u.iterations) : "—");
    box.appendChild(grid);

    if (job.error) box.appendChild(jobSection("Error", jobPre(job.error)));
    box.appendChild(jobSection("Prompt", jobPre(String(spec.prompt || "(no prompt)"))));

    const sources = job.source_files || spec.sources || [];
    if (sources.length) {
      const ul = document.createElement("ul");
      ul.className = "job-list";
      sources.forEach((s) => {
        const li = document.createElement("li");
        li.textContent = String(s).split("/").pop();
        li.title = s;
        ul.appendChild(li);
      });
      box.appendChild(jobSection("Sources", ul));
    }

    const outline = job.outline;
    if (outline && Array.isArray(outline.slides) && outline.slides.length) {
      const ul = document.createElement("ul");
      ul.className = "job-list";
      outline.slides.forEach((s, i) => {
        const li = document.createElement("li");
        const line = document.createElement("div");
        const num = document.createElement("span");
        num.className = "sm-num";
        num.textContent = String(i + 1).padStart(2, "0");
        line.append(num, document.createTextNode(s.title || "(untitled)"));
        li.appendChild(line);
        const bullets = (s.bullets || []).filter(Boolean);
        if (bullets.length) {
          const sub = document.createElement("div");
          sub.className = "sm-sub";
          sub.textContent = bullets.join(" · ");
          li.appendChild(sub);
        }
        ul.appendChild(li);
      });
      box.appendChild(jobSection("Outline — " + (outline.title || "Untitled"), ul));
    }

    const actions = document.createElement("div");
    actions.className = "job-actions";

    if (job.status === "completed") {
      const dl = document.createElement("a");
      dl.className = "btn-download";
      dl.textContent = "↓ Download .pptx";
      dl.href = "/jobs/" + job.job_id + "/export";
      dl.setAttribute("download", job.export_name || job.job_id + ".pptx");
      actions.appendChild(dl);
    }

    const open = document.createElement("button");
    open.type = "button";
    open.className = "btn-ghost";
    open.textContent = "Open in studio";
    open.onclick = () => {
      writeURL({}, true);
      showView("studio");
      reopen(job.job_id);
    };
    actions.appendChild(open);

    if (job.status === "running" || job.status === "queued") {
      const cancel = document.createElement("button");
      cancel.type = "button";
      cancel.className = "btn-ghost danger";
      cancel.textContent = "Cancel job";
      cancel.onclick = async () => {
        try {
          const r = await fetch("/jobs/" + job.job_id + "/cancel", { method: "POST", headers: authHeaders() });
          if (r.ok) { toast("Cancellation requested."); openJob(job.job_id, true); }
          else toast("Cancel failed (" + r.status + ")", true);
        } catch (e) { toast("Cancel failed", true); }
      };
      actions.appendChild(cancel);
    }

    if (job.status === "failed" || job.status === "cancelled") {
      const isOutline = !!(job.spec && job.spec.outline_only);
      const doRetry = async (mode) => {
        try {
          const r = await fetch("/jobs/" + job.job_id + "/retry", {
            method: "POST",
            headers: Object.assign({ "Content-Type": "application/json" }, authHeaders()),
            body: JSON.stringify({ mode: mode }),
          });
          if (r.ok) {
            toast(mode === "continue" ? "Resuming job…" : "Retrying job…");
            openJob(job.job_id, true);
          } else {
            const d = await r.json().catch(() => ({}));
            toast(d.detail || ("Retry failed (" + r.status + ")"), true);
          }
        } catch (e) { toast("Retry failed", true); }
      };
      const retry = document.createElement("button");
      retry.type = "button";
      retry.className = "btn-ghost";
      retry.textContent = "Retry from scratch";
      retry.onclick = () => doRetry("retry");
      actions.appendChild(retry);
      if (!isOutline) {
        const cont = document.createElement("button");
        cont.type = "button";
        cont.className = "btn-ghost";
        cont.textContent = "Continue from where it stopped";
        cont.onclick = () => doRetry("continue");
        actions.appendChild(cont);
      }
    }

    const back = document.createElement("button");
    back.type = "button";
    back.className = "btn-ghost";
    back.textContent = "← Back to history";
    back.onclick = () => openHistory(state.page);
    actions.appendChild(back);

    box.appendChild(actions);
  }
