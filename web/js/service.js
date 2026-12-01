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

  // -------- health ----------
  async function loadHealth() {
    try {
      const r = await fetch("/health");
      const d = await r.json();
      const dot = $("svcDot"), txt = $("svcText");
      if (d.ppt_master_ready) {
        dot.className = "dot ok";
        txt.textContent = "Service ready · " + (d.llm_provider || "?");
      } else {
        dot.className = "dot warn";
        txt.textContent = "Service degraded";
        if (d.ppt_master_error) txt.title = d.ppt_master_error;
      }
      // populate providers
      const sel = $("provider");
      sel.innerHTML = '<option value="">default' + (d.llm_provider ? " (" + d.llm_provider + ")" : "") + "</option>";
      const list = d.providers && d.providers.length
        ? d.providers
        : (d.available_providers || []).map((p) => ({ id: p, label: p, configured: true }));
      list.forEach((p) => {
        const o = document.createElement("option");
        o.value = p.id;
        o.textContent = p.label + (p.configured ? "" : " — not configured");
        o.disabled = !p.configured;
        if (!p.configured) o.title = "Set " + p.env + " in .env to enable";
        sel.appendChild(o);
      });
      state.providersLoaded = true;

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
      $("svcDot").className = "dot off";
      $("svcText").textContent = "Service unreachable";
    }
  }
