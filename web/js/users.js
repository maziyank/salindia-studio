// users.js — User management (admin)
// Loaded as a classic script; files share one global scope (see index.html).
"use strict";

  // -------- user management (admin) --------
  async function loadUsers() {
    const box = $("userList");
    box.innerHTML = '<div class="empty">Loading…</div>';
    try {
      const r = await fetch("/users");
      if (r.status === 401) { $("usersDialog").close(); showLogin("Your session expired. Please sign in again."); return; }
      if (!r.ok) throw new Error("HTTP " + r.status);
      const d = await r.json();
      renderUsers(d.users || []);
    } catch (e) {
      box.innerHTML = "";
      const el = document.createElement("div");
      el.className = "empty";
      el.textContent = "Could not load users: " + (e.message || e);
      box.appendChild(el);
    }
  }

  async function userRequest(method, path, body) {
    const opts = { method, headers: {} };
    if (body !== undefined) {
      opts.headers["Content-Type"] = "application/json";
      opts.body = JSON.stringify(body);
    }
    const r = await fetch(path, opts);
    if (!r.ok) {
      let detail = "Request failed (" + r.status + ").";
      try { const j = await r.json(); detail = j.detail || detail; } catch (_) {}
      throw new Error(detail);
    }
    return r.json().catch(() => ({}));
  }

  // -------- usage helpers --------
  function userUsageText(u) {
    const a = u.usage || {};
    const jobs = Number(a.jobs || 0);
    if (!jobs) return "No generations yet";
    const bits = [jobs + (jobs === 1 ? " job" : " jobs")];
    if (a.completed) bits.push(Number(a.completed) + " completed");
    if (a.failed) bits.push(Number(a.failed) + " failed");
    if (a.cancelled) bits.push(Number(a.cancelled) + " cancelled");
    const tok = Number(a.input_tokens || 0) + Number(a.output_tokens || 0);
    if (tok) bits.push(fmtTokens(tok) + " tokens");
    return bits.join("  ·  ");
  }

  // Monthly usage vs. quota, e.g. "jobs 3/5 · tokens 12,000/50,000".
  function userQuotaText(u) {
    const m = u.month_usage || {};
    const parts = [];
    if (u.quota_jobs != null) parts.push("jobs " + fmtTokens(m.jobs) + "/" + fmtTokens(u.quota_jobs));
    const tok = Number(m.input_tokens || 0) + Number(m.output_tokens || 0);
    if (u.quota_tokens != null) parts.push("tokens " + fmtTokens(tok) + "/" + fmtTokens(u.quota_tokens));
    return parts.length ? "This month: " + parts.join("  ·  ") : "No monthly quota";
  }

  function quotaExceeded(u) {
    const m = u.month_usage || {};
    if (u.quota_jobs != null && Number(m.jobs || 0) >= Number(u.quota_jobs)) return true;
    if (u.quota_tokens != null) {
      const tok = Number(m.input_tokens || 0) + Number(m.output_tokens || 0);
      if (tok >= Number(u.quota_tokens)) return true;
    }
    return false;
  }

  function renderUsers(users) {
    const box = $("userList");
    box.innerHTML = "";
    if (!users.length) { box.innerHTML = '<div class="empty">No users yet.</div>'; return; }
    const me = auth.user && auth.user.id;
    users.forEach((u) => {
      const row = document.createElement("div");
      row.className = "user-row";

      const top = document.createElement("div");
      top.className = "user-top";

      const name = document.createElement("div");
      name.className = "user-name";
      name.textContent = u.username;
      if (u.id && u.id === me) {
        const tag = document.createElement("span");
        tag.className = "user-you";
        tag.textContent = "you";
        name.appendChild(tag);
      }
      top.appendChild(name);

      const actions = document.createElement("div");
      actions.className = "user-actions";

      const role = document.createElement("select");
      role.className = "user-role";
      role.setAttribute("aria-label", "Role for " + u.username);
      ["user", "admin"].forEach((v) => {
        const o = document.createElement("option");
        o.value = v; o.textContent = v;
        if (u.role === v) o.selected = true;
        role.appendChild(o);
      });
      role.onchange = async () => {
        try {
          await userRequest("PATCH", "/users/" + encodeURIComponent(u.id), { role: role.value });
          toast("Role updated.");
        } catch (err) {
          toast(err.message, true);
          await loadUsers();
        }
      };
      actions.appendChild(role);

      const pw = document.createElement("button");
      pw.type = "button"; pw.className = "btn-ghost"; pw.textContent = "Reset password";
      pw.onclick = async () => {
        const next = prompt("New password for " + u.username + " (min 8 characters):");
        if (next == null) return;
        if (next.length < 8) { toast("Password must be at least 8 characters.", true); return; }
        try {
          await userRequest("PATCH", "/users/" + encodeURIComponent(u.id), { password: next });
          toast("Password updated.");
        } catch (err) { toast(err.message, true); }
      };
      actions.appendChild(pw);

      const del = document.createElement("button");
      del.type = "button"; del.className = "btn-ghost danger"; del.textContent = "Delete";
      del.disabled = u.id === me;
      del.title = del.disabled ? "You cannot delete your own account" : "";
      del.onclick = async () => {
        if (!confirm("Delete user " + u.username + "?")) return;
        try {
          await userRequest("DELETE", "/users/" + encodeURIComponent(u.id));
          toast("User deleted.");
          await loadUsers();
        } catch (err) { toast(err.message, true); }
      };
      actions.appendChild(del);
      top.appendChild(actions);

      // Usage line + monthly quota progress.
      const meta = document.createElement("div");
      meta.className = "user-meta";
      const usage = document.createElement("span");
      usage.className = "user-usage";
      usage.textContent = userUsageText(u);
      const note = document.createElement("span");
      note.className = "user-quota-note" + (quotaExceeded(u) ? " over" : "");
      note.textContent = userQuotaText(u);
      meta.append(usage, note);

      // Quota editor: blank means unlimited.
      const quota = document.createElement("div");
      quota.className = "user-quota";

      const jobsField = document.createElement("label");
      jobsField.className = "user-quota-field";
      jobsField.textContent = "Job limit";
      const jobsInput = document.createElement("input");
      jobsInput.type = "number";
      jobsInput.min = "0";
      jobsInput.placeholder = "∞";
      jobsInput.value = u.quota_jobs == null ? "" : String(u.quota_jobs);
      jobsField.appendChild(jobsInput);

      const tokField = document.createElement("label");
      tokField.className = "user-quota-field";
      tokField.textContent = "Token limit";
      const tokInput = document.createElement("input");
      tokInput.type = "number";
      tokInput.min = "0";
      tokInput.placeholder = "∞";
      tokInput.value = u.quota_tokens == null ? "" : String(u.quota_tokens);
      tokField.appendChild(tokInput);

      const save = document.createElement("button");
      save.type = "button"; save.className = "btn-ghost"; save.textContent = "Save quotas";
      save.onclick = async () => {
        const rawJobs = jobsInput.value.trim();
        const rawTok = tokInput.value.trim();
        const body = {
          quota_jobs: rawJobs === "" ? null : Number(rawJobs),
          quota_tokens: rawTok === "" ? null : Number(rawTok),
        };
        const bad = (v) => v !== null && (!Number.isInteger(v) || v < 0);
        if (bad(body.quota_jobs) || bad(body.quota_tokens)) {
          toast("Limits must be whole numbers ≥ 0 (leave blank for unlimited).", true);
          return;
        }
        save.disabled = true;
        try {
          await userRequest("PATCH", "/users/" + encodeURIComponent(u.id), body);
          toast("Quotas updated.");
          await loadUsers();
        } catch (err) {
          toast(err.message, true);
        } finally {
          save.disabled = false;
        }
      };

      quota.append(jobsField, tokField, save);

      row.append(top, meta, quota);
      box.appendChild(row);
    });
  }

  $("usersOpen").addEventListener("click", () => {
    $("usersDialog").showModal();
    loadUsers();
  });
  $("usersClose").addEventListener("click", () => $("usersDialog").close());

  $("userCreateForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const username = $("newUsername").value.trim();
    const password = $("newPassword").value;
    const role = $("newRole").value;
    if (!username || !password) { toast("Enter a username and password.", true); return; }
    const btn = $("userCreateBtn");
    btn.disabled = true;
    try {
      await userRequest("POST", "/users", { username, password, role });
      $("newUsername").value = "";
      $("newPassword").value = "";
      $("newRole").value = "user";
      toast("User created.");
      await loadUsers();
    } catch (err) {
      toast(err.message, true);
    } finally {
      btn.disabled = false;
    }
  });
