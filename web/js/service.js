// service.js — Service health + MCP snippet
// Loaded as a classic script; files share one global scope (see index.html).
"use strict";

  // -------- MCP ----------
  function renderMcpSnippet() {
    const el = $("mcpSnippet"), urlEl = $("mcpUrl");
    if (!el || !urlEl || !urlEl.dataset.url) return;
    const cfg = {
      mcpServers: {
        salindia: {
          type: "http",
          url: urlEl.dataset.url,
          headers: { "X-API-Key": "<your service API key>" },
        },
      },
    };
    el.textContent = JSON.stringify(cfg, null, 2);
  }

  // -------- provider dropdown ----------
  function providerLabel(id) {
    if (!id) return state.defaultProvider || "default";
    const p = (state.providerOptions || []).find((o) => o.id === id);
    return p ? p.label : id;
  }
  function refreshProviderPill() {
    if (!state.serviceReady) return;
    $("svcText").textContent = "Service ready · " + providerLabel(state.provider);
  }
  function closeProviderMenu() {
    $("providerList").hidden = true;
    $("svc").setAttribute("aria-expanded", "false");
  }
  function positionProviderMenu() {
    const btn = $("svc"), list = $("providerList");
    if (!btn || !list || list.hidden) return;
    const r = btn.getBoundingClientRect();
    list.style.top = (r.bottom + 8) + "px";
    list.style.left = Math.max(8, r.right - list.offsetWidth) + "px";
  }
  function toggleProviderMenu() {
    const list = $("providerList");
    const willOpen = list.hidden;
    list.hidden = !willOpen;
    $("svc").setAttribute("aria-expanded", willOpen ? "true" : "false");
    if (willOpen) positionProviderMenu();
  }
  function selectProvider(id) {
    state.provider = id;
    $("providerList").querySelectorAll(".provider-option").forEach((el) => {
      el.setAttribute("aria-selected", el.dataset.id === id ? "true" : "false");
    });
    refreshProviderPill();
    closeProviderMenu();
  }
  function renderProviderMenu(d) {
    const list = $("providerList");
    const providers = d.providers && d.providers.length
      ? d.providers
      : (d.available_providers || []).map((p) => ({ id: p, label: p, configured: true }));
    const options = [{ id: "", label: "default" + (d.llm_provider ? " (" + d.llm_provider + ")" : ""), configured: true }]
      .concat(providers);
    state.providerOptions = providers;
    list.innerHTML = "";
    options.forEach((p) => {
      const li = document.createElement("li");
      li.className = "provider-option" + (p.configured ? "" : " is-disabled");
      li.setAttribute("role", "option");
      li.dataset.id = p.id;
      li.setAttribute("aria-selected", p.id === state.provider ? "true" : "false");
      li.textContent = p.label + (p.configured ? "" : " — not configured");
      if (!p.configured) {
        li.setAttribute("aria-disabled", "true");
        li.title = "Add " + p.env + " to .env, then set its model in Admin → Models";
      } else {
        li.addEventListener("click", () => selectProvider(p.id));
      }
      list.appendChild(li);
    });
  }

  window.addEventListener("resize", positionProviderMenu);
  window.addEventListener("scroll", positionProviderMenu, true);

  // -------- health ----------
  async function loadHealth() {
    try {
      const r = await fetch("/health");
      const d = await r.json();
      const dot = $("svcDot"), txt = $("svcText");
      state.defaultProvider = d.llm_provider || "";
      state.serviceReady = !!d.ppt_master_ready;
      if (d.ppt_master_ready) {
        dot.className = "dot ok";
        txt.textContent = "Service ready · " + (d.llm_provider || "?");
      } else {
        dot.className = "dot warn";
        txt.textContent = "Service degraded";
        if (d.ppt_master_error) txt.title = d.ppt_master_error;
      }
      renderProviderMenu(d);
      state.providersLoaded = true;
      // Show the server's default reasoning effort on the wizard selector.
      const effSel = $("reasoningEffort");
      if (effSel) {
        effSel.options[0].textContent = "Default (" + (d.llm_reasoning_effort || "model") + ")";
      }

      // MCP panel — only shown when the server exposes it
      if (d.mcp && d.mcp.enabled) {
        const url = location.origin + d.mcp.path;
        const urlEl = $("mcpUrl");
        urlEl.textContent = url;
        urlEl.dataset.url = url;
        $("mcpOpen").hidden = false;
        renderMcpSnippet();
      }
    } catch (e) {
      state.serviceReady = false;
      $("svcDot").className = "dot off";
      $("svcText").textContent = "Service unreachable";
    }
  }
