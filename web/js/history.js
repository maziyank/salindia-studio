// history.js — Jobs history page
// Loaded as a classic script; files share one global scope (see index.html).
"use strict";

  // -------- jobs history page --------
  function histStatusClass(s) {
    return ["completed", "failed", "running", "cancelled", "queued"].includes(s) ? s : "";
  }
  function fmtTime(iso) {
    if (!iso) return "—";
    const d = new Date(iso);
    return isNaN(d) ? iso : d.toLocaleString([], { hour12: false });
  }
  async function openStudio(page, fromRoute) {
    state.page = page || 1;
    showView("studio");
    if (!fromRoute) writeURL({ view: "studio", page: state.page });
    await loadStudio();
  }
  async function openHistory(page, fromRoute) {
    state.page = page || 1;
    showView("history");
    if (!fromRoute) writeURL({ view: "history", page: state.page });
    await loadHistory();
  }
  function goHistoryPage(n) {
    state.page = Math.max(1, n);
    writeURL({ view: "history", page: state.page });
    loadHistory();
  }
  async function loadHistory() {
    const box = $("historyList"), meta = $("historyMeta");
    box.innerHTML = '<div class="empty">Loading jobs…</div>';
    meta.textContent = "";
    $("historyPager").innerHTML = "";
    $("usageStats").hidden = true;
    $("usageStats").innerHTML = "";
    const offset = (state.page - 1) * PAGE_SIZE;
    try {
      const r = await fetch("/jobs?limit=" + PAGE_SIZE + "&offset=" + offset, { headers: authHeaders() });
      if (r.status === 401) { showLogin("Your session expired. Please sign in again."); return; }
      if (!r.ok) throw new Error("HTTP " + r.status);
      const d = await r.json();
      renderUsageStats(d.usage, d.month_usage);
      const jobs = d.jobs || [];
      const total = Number(d.total != null ? d.total : jobs.length);
      const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
      // Requested page fell out of range (e.g. after deletes) — snap to the last page.
      if (!jobs.length && state.page > pages) {
        state.page = pages;
        writeURL({ view: "history", page: state.page }, true);
        return loadHistory();
      }
      if (!jobs.length) {
        box.innerHTML = '<div class="empty">No slide generations yet. Build a deck and it will appear here.</div>';
        return;
      }
      meta.textContent = total + (total === 1 ? " job" : " jobs");
      box.innerHTML = "";
      jobs.forEach((job) => box.appendChild(historyRow(job)));
      renderPager(total, pages);
    } catch (e) {
      box.innerHTML = "";
      const err = document.createElement("div");
      err.className = "empty";
      err.textContent = "Could not load jobs: " + (e.message || e) + ".";
      box.appendChild(err);
    }
  }
  // Usage summary strip above the job list. `all` covers every job the caller
  // can see; `month` is scoped to the current calendar month (UTC).
  function renderUsageStats(all, month) {
    const el = $("usageStats");
    el.innerHTML = "";
    const a = all || {};
    const m = month || {};
    const jobs = Number(a.jobs || 0);
    if (!jobs) { el.hidden = true; return; }
    const tok = Number(a.input_tokens || 0) + Number(a.output_tokens || 0);
    const cards = [
      ["Total jobs", fmtTokens(jobs)],
      ["Completed", fmtTokens(a.completed)],
      ["Failed", fmtTokens(a.failed)],
      ["Cancelled", fmtTokens(a.cancelled)],
      ["Tokens", fmtTokens(tok)],
      ["Tool calls", fmtTokens(a.tool_calls)],
      ["This month", fmtTokens(m.jobs) + " jobs"],
      ["Month tokens", fmtTokens(Number(m.input_tokens || 0) + Number(m.output_tokens || 0))],
    ];
    cards.forEach(([label, value]) => {
      const card = document.createElement("div");
      card.className = "usage-stat";
      const v = document.createElement("div");
      v.className = "usage-stat-value";
      v.textContent = value;
      const l = document.createElement("div");
      l.className = "usage-stat-label";
      l.textContent = label;
      card.append(v, l);
      el.appendChild(card);
    });
    el.hidden = false;
  }
  function renderPager(total, pages) {
    const el = $("historyPager");
    el.innerHTML = "";
    if (!total) return; // nothing to page through
    el.appendChild(pagerButton("← Prev", state.page <= 1, () => goHistoryPage(state.page - 1)));
    pageList(state.page, pages).forEach((p) => {
      if (p === "…") {
        const s = document.createElement("span");
        s.className = "pg-info";
        s.textContent = "…";
        el.appendChild(s);
        return;
      }
      const b = pagerButton(String(p), false, () => goHistoryPage(p));
      if (p === state.page) b.classList.add("active");
      el.appendChild(b);
    });
    el.appendChild(pagerButton("Next →", state.page >= pages, () => goHistoryPage(state.page + 1)));
  }
  function pagerButton(label, disabled, onClick) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.disabled = disabled;
    b.onclick = onClick;
    return b;
  }
  // Page numbers to show, with "…" gaps: first, last, and a window around current.
  function pageList(current, pages) {
    const nums = new Set([1, pages]);
    for (let i = current - 1; i <= current + 1; i++) {
      if (i >= 1 && i <= pages) nums.add(i);
    }
    const sorted = [...nums].sort((a, b) => a - b);
    const out = [];
    let prev = 0;
    for (const n of sorted) {
      if (n - prev > 1) out.push("…");
      out.push(n);
      prev = n;
    }
    return out;
  }
  function historyRow(job) {
    const spec = job.spec || {};
    const prompt = spec.prompt || "(no prompt)";
    const route = spec.route || "create";
    const row = document.createElement("div");
    row.className = "hist-row";
    row.style.cursor = "pointer";
    row.title = "View job detail";
    row.onclick = () => openJob(job.job_id);

    const main = document.createElement("div");
    main.className = "hist-main";
    const title = document.createElement("div");
    title.className = "hist-title";
    title.textContent = String(prompt).split("\n")[0];
    title.title = prompt;
    const sub = document.createElement("div");
    sub.className = "hist-sub";
    const bits = [job.job_id.slice(0, 12) + "…", route, fmtTime(job.created_at)];
    if (job.duration_seconds != null) bits.push(job.duration_seconds + "s");
    const u = job.usage || {};
    const tok = Number(u.input_tokens || 0) + Number(u.output_tokens || 0);
    if (tok) bits.push(fmtTokens(tok) + " tokens");
    sub.textContent = bits.join("  ·  ");
    if (job.error) sub.title = job.error;
    main.append(title, sub);

    const badge = document.createElement("span");
    badge.className = "badge " + histStatusClass(job.status);
    badge.textContent = job.status;

    const actions = document.createElement("div");
    actions.className = "hist-actions";

    if (job.status === "completed") {
      const dl = document.createElement("a");
      dl.className = "dl";
      dl.textContent = "↓ .pptx";
      dl.href = "/jobs/" + job.job_id + "/export";
      dl.setAttribute("download", job.export_name || job.job_id + ".pptx");
      dl.onclick = (e) => e.stopPropagation();
      actions.appendChild(dl);
    }

    if (job.status === "running" || job.status === "queued") {
      const cancel = document.createElement("button");
      cancel.type = "button";
      cancel.textContent = "Cancel";
      cancel.onclick = async (e) => {
        e.stopPropagation();
        try {
          const r = await fetch("/jobs/" + job.job_id + "/cancel", { method: "POST", headers: authHeaders() });
          if (r.ok) { toast("Cancellation requested."); await loadHistory(); }
          else toast("Cancel failed (" + r.status + ")", true);
        } catch (err) { toast("Cancel failed", true); }
      };
      actions.appendChild(cancel);
    }

    if (job.status === "failed" || job.status === "cancelled") {
      const isOutline = !!(job.spec && job.spec.outline_only);
      const doRetry = async (e, mode) => {
        e.stopPropagation();
        try {
          const r = await fetch("/jobs/" + job.job_id + "/retry", {
            method: "POST",
            headers: Object.assign({ "Content-Type": "application/json" }, authHeaders()),
            body: JSON.stringify({ mode: mode }),
          });
          if (r.ok) { toast(mode === "continue" ? "Resuming job…" : "Retrying job…"); await loadHistory(); }
          else {
            const d = await r.json().catch(() => ({}));
            toast(d.detail || ("Retry failed (" + r.status + ")"), true);
          }
        } catch (err) { toast("Retry failed", true); }
      };
      const retry = document.createElement("button");
      retry.type = "button";
      retry.textContent = "Retry";
      retry.onclick = (e) => doRetry(e, "retry");
      actions.appendChild(retry);
      if (!isOutline) {
        const cont = document.createElement("button");
        cont.type = "button";
        cont.textContent = "Continue";
        cont.onclick = (e) => doRetry(e, "continue");
        actions.appendChild(cont);
      }
    }

    const open = document.createElement("button");
    open.type = "button";
    open.textContent = "Details";
    open.onclick = (e) => { e.stopPropagation(); openJob(job.job_id); };
    actions.appendChild(open);

    row.append(main, badge, actions);
    return row;
  }
