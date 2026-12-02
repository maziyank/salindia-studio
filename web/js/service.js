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

  // -------- model dropdown ----------
  function providerLabel(id) {
    if (!id) return state.defaultProvider || "default";
    const p = (state.providerOptions || []).find((o) => o.id === id);
    return p ? p.label : id;
  }
  function modelLabel(m) {
    if (!m) return "";
    return m.model;
  }
  function activeModel() {
    return (state.llmModels || []).find((m) => m.is_active) || null;
  }
  function selectedModel() {
    if (!state.modelId) return null;
    return (state.llmModels || []).find((m) => String(m.id) === String(state.modelId)) || null;
  }
  function currentModelLabel() {
    const m = selectedModel() || activeModel();
    return m ? modelLabel(m) : (state.defaultProvider || "default");
  }
  function refreshProviderPill() {
    if (!state.serviceReady) return;
    $("svcText").textContent = "Service ready · " + currentModelLabel();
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
  function selectModel(id) {
    state.modelId = id ? String(id) : "";
    $("providerList").querySelectorAll(".provider-option").forEach((el) => {
      el.setAttribute("aria-selected", el.dataset.id === state.modelId ? "true" : "false");
    });
    refreshProviderPill();
    closeProviderMenu();
  }
  function renderProviderMenu(d) {
    const list = $("providerList");
    state.providerOptions = d.providers && d.providers.length ? d.providers : [];
    state.llmModels = Array.isArray(d.llm_models) ? d.llm_models : [];
    // If the previously selected model was removed, fall back to the default.
    if (state.modelId && !selectedModel()) state.modelId = "";
    const active = activeModel();
    const defaultLabel = active
      ? "Default (" + modelLabel(active) + ")"
      : "Default" + (d.llm_provider ? " (" + d.llm_provider + ")" : "");
    const options = [{ id: "", label: defaultLabel }].concat(
      state.llmModels.map((m) => ({
        id: String(m.id),
        label: modelLabel(m),
      }))
    );
    list.innerHTML = "";
    options.forEach((p) => {
      const li = document.createElement("li");
      li.className = "provider-option";
      li.setAttribute("role", "option");
      li.dataset.id = p.id;
      li.setAttribute("aria-selected", p.id === state.modelId ? "true" : "false");
      li.textContent = p.label;
      li.addEventListener("click", () => selectModel(p.id));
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
      renderProviderMenu(d);
      if (d.ppt_master_ready) {
        dot.className = "dot ok";
        txt.textContent = "Service ready · " + currentModelLabel();
      } else {
        dot.className = "dot warn";
        txt.textContent = "Service degraded";
        if (d.ppt_master_error) txt.title = d.ppt_master_error;
      }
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
