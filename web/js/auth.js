// auth.js — Authentication
// Loaded as a classic script; files share one global scope (see index.html).
"use strict";

  // -------- auth ----------
  const auth = { user: null };

  function applyAuthState(user) {
    auth.user = user;
    const signedIn = !!user;
    $("userChip").hidden = !signedIn;
    $("studioOpen").hidden = !signedIn;
    $("historyOpen").hidden = !signedIn;
    $("usersOpen").hidden = !(signedIn && user.role === "admin");
    $("modelsOpen").hidden = !(signedIn && user.role === "admin");
    if (signedIn) {
      $("userName").textContent = user.username;
      $("userAvatar").textContent = (user.username || "?").trim().charAt(0);
    }
  }

  function showLogin(message) {
    applyAuthState(null);
    $("wizardView").hidden = true;
    $("historyView").hidden = true;
    $("jobView").hidden = true;
    $("loginView").hidden = false;
    const err = $("loginError");
    if (message) { err.textContent = message; err.hidden = false; }
    else { err.hidden = true; }
    if (!$("loginUser").value) $("loginUser").focus();
    else $("loginPass").focus();
  }

  async function fetchMe() {
    try {
      const r = await fetch("/auth/me");
      if (!r.ok) return null;
      const d = await r.json();
      return d.user || null;
    } catch (_) {
      return null;
    }
  }

  async function bootAuth() {
    const user = await fetchMe();
    if (!user) { showLogin(); return false; }
    applyAuthState(user);
    $("loginView").hidden = true;
    return true;
  }

  $("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const username = $("loginUser").value.trim();
    const password = $("loginPass").value;
    if (!username || !password) { showLogin("Enter your username and password."); return; }
    const btn = $("loginBtn");
    btn.disabled = true;
    try {
      const r = await fetch("/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (!r.ok) {
        let detail = "Sign-in failed.";
        try { const j = await r.json(); detail = j.detail || detail; } catch (_) {}
        showLogin(detail);
        return;
      }
      const d = await r.json();
      $("loginPass").value = "";
      applyAuthState(d.user);
      $("loginView").hidden = true;
      await route();
    } catch (_) {
      showLogin("Could not reach the service.");
    } finally {
      btn.disabled = false;
    }
  });

  $("logoutBtn").addEventListener("click", async () => {
    try { await fetch("/auth/logout", { method: "POST" }); } catch (_) {}
    closeStreams();
    writeURL({}, true);
    showLogin();
  });
