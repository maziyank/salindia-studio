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

  function renderUsers(users) {
    const box = $("userList");
    box.innerHTML = "";
    if (!users.length) { box.innerHTML = '<div class="empty">No users yet.</div>'; return; }
    const me = auth.user && auth.user.id;
    users.forEach((u) => {
      const row = document.createElement("div");
      row.className = "user-row";

      const name = document.createElement("div");
      name.className = "user-name";
      name.textContent = u.username;
      if (u.id && u.id === me) {
        const tag = document.createElement("span");
        tag.className = "user-you";
        tag.textContent = "you";
        name.appendChild(tag);
      }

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

      row.append(name, actions);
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
