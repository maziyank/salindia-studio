// models.js — AI model management (admin)
// Loaded as a classic script; files share one global scope (see index.html).
//
// Every model is one card. Exactly one LLM card and one image card is the
// default at a time — those are what the service actually uses. Models are
// added/edited in a drawer and can be set as default/unset/removed from the
// card footer. When no model is the default the .env defaults apply.
"use strict";

  // -------- model management (admin) --------
  let modelsState = null;
  let modelEditorMode = null; // null = closed, {id?} = create or edit
  const MODEL_KIND_LABEL = { llm: "LLM", image: "Image" };

  function providerLabel(kind, provider) {
    const catalogs = (modelsState && (kind === "llm" ? modelsState.providers : modelsState.image_backends)) || [];
    const hit = catalogs.find((p) => p.id === provider);
    return hit ? hit.label : provider;
  }

  function providerEnvHint(kind, provider) {
    const catalogs = (modelsState && (kind === "llm" ? modelsState.providers : modelsState.image_backends)) || [];
    const hit = catalogs.find((p) => p.id === provider);
    return hit ? hit.env : "";
  }

  function envModel(kind, provider) {
    const env = (modelsState && modelsState.env) || {};
    const table = kind === "llm" ? env.llm_model : env.image_model;
    return (table && table[provider]) || "";
  }

  function envProviderId(kind) {
    const env = (modelsState && modelsState.env) || {};
    return kind === "llm" ? env.llm_provider : env.image_backend;
  }

  // Azure is the only provider that needs an API version on top of endpoint
  // and deployment name; the field is shown only for it.
  function isAzure(provider) {
    return String(provider || "").trim().toLowerCase() === "azure";
  }

  function formatDate(iso) {
    if (!iso) return "—";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString(undefined, { day: "2-digit", month: "short", year: "numeric" });
  }

  function modelCard(entry) {
    const card = document.createElement("article");
    card.className = "model-card";
    card.dataset.id = entry.id;

    const head = document.createElement("div");
    head.className = "model-card-head";
    const title = document.createElement("div");
    title.className = "model-card-title";
    const h = document.createElement("h3");
    h.textContent = entry.model;
    const sub = document.createElement("p");
    sub.textContent = providerLabel(entry.kind, entry.provider);
    title.append(h, sub);

    const status = document.createElement("span");
    status.className = "model-status" + (entry.is_active ? " is-active" : "");
    status.textContent = entry.is_active ? "Default" : "Non-default";
    head.append(title, status);
    card.appendChild(head);

    const facts = document.createElement("dl");
    facts.className = "model-facts";
    const endpoint = entry.endpoint || providerEnvHint(entry.kind, entry.provider) || "—";
    const azureVersion = entry.api_version
      || ((modelsState && modelsState.env && modelsState.env.llm_api_version) || "");
    [
      ["Category", MODEL_KIND_LABEL[entry.kind] || entry.kind, false],
      ["Provider", entry.provider, false],
      ["Endpoint", endpoint, true],
      ["API key", entry.has_api_key ? "•••• saved" : "Missing", true],
      ["Created", formatDate(entry.created_at), false],
    ].forEach(([label, value, mono]) => {
      // Only Azure connections carry an API version.
      if (label === "Endpoint" && isAzure(entry.provider)) {
        const versionRow = document.createElement("div");
        versionRow.className = "model-fact";
        const vKey = document.createElement("span");
        vKey.textContent = "API version";
        const vDd = document.createElement("dd");
        vDd.className = "mono";
        // The v1 endpoint ignores it; shown for old-API-path requests only.
        vDd.textContent = azureVersion || "not used (v1 endpoint)";
        versionRow.append(vKey, vDd);
        facts.appendChild(versionRow);
      }
      const row = document.createElement("div");
      row.className = "model-fact";
      const key = document.createElement("span");
      key.textContent = label;
      const dd = document.createElement("dd");
      if (mono) dd.className = "mono";
      dd.textContent = value;
      row.append(key, dd);
      facts.appendChild(row);
    });
    card.appendChild(facts);

    const foot = document.createElement("div");
    foot.className = "model-card-foot";

    // Only LLM entries can be exercised with a chat round-trip.
    if (entry.kind === "llm") {
      const test = document.createElement("button");
      test.type = "button";
      test.className = "btn-ghost model-act model-test";
      test.textContent = "Test";
      test.onclick = () => testModel(entry, test);
      foot.appendChild(test);
    }

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "btn-ghost model-act" + (entry.is_active ? " is-active" : "");
    toggle.textContent = entry.is_active ? "Unset default" : "Set as default";
    toggle.onclick = () => setModelActive(entry, !entry.is_active);
    foot.appendChild(toggle);

    const edit = document.createElement("button");
    edit.type = "button";
    edit.className = "btn-ghost model-act";
    edit.textContent = "Edit";
    edit.onclick = () => openModelEditor(entry);
    foot.appendChild(edit);

    const spacer = document.createElement("span");
    spacer.className = "spacer";
    foot.appendChild(spacer);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "btn-ghost model-act danger";
    remove.textContent = "Remove";
    remove.onclick = () => removeModel(entry);
    foot.appendChild(remove);

    card.appendChild(foot);
    return card;
  }

  function visibleModels() {
    const q = ($("modelsSearch").value || "").trim().toLowerCase();
    const kind = $("modelsFilterKind").value;
    const provider = $("modelsFilterProvider").value;
    const status = $("modelsFilterStatus").value;
    return (modelsState.entries || []).filter((e) => {
      if (kind && e.kind !== kind) return false;
      if (provider && e.provider !== provider) return false;
      if (status === "default" && !e.is_active) return false;
      if (status === "non-default" && e.is_active) return false;
      if (!q) return true;
      return [e.model, e.provider, e.endpoint, providerLabel(e.kind, e.provider)]
        .some((v) => String(v || "").toLowerCase().includes(q));
    });
  }

  function renderFilters() {
    const entries = modelsState.entries || [];
    const current = $("modelsFilterProvider").value;
    const providers = [...new Set(entries.map((e) => e.provider))].sort();
    const sel = $("modelsFilterProvider");
    sel.replaceChildren();
    const all = document.createElement("option");
    all.value = "";
    all.textContent = "All";
    sel.appendChild(all);
    providers.forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p;
      opt.textContent = p;
      sel.appendChild(opt);
    });
    sel.value = providers.includes(current) ? current : "";

    // Provider suggestions for the editor.
    const list = $("modelsProviderOptions");
    list.replaceChildren();
    const ids = new Set([
      ...(modelsState.providers || []).map((p) => p.id),
      ...(modelsState.image_backends || []).map((p) => p.id),
      ...providers,
    ]);
    [...ids].sort().forEach((id) => {
      const opt = document.createElement("option");
      opt.value = id;
      list.appendChild(opt);
    });
  }

  function renderModels() {
    if (!modelsState) return;
    renderFilters();
    const body = $("modelsBody");
    body.replaceChildren();
    const entries = visibleModels();
    if (!entries.length) {
      const empty = document.createElement("div");
      empty.className = "model-empty-card";
      empty.textContent = (modelsState.entries || []).length
        ? "No models match these filters."
        : "No models yet. Add one with “+ Add model”.";
      body.appendChild(empty);
      return;
    }
    entries.forEach((entry) => body.appendChild(modelCard(entry)));
  }

  function openModelEditor(entry) {
    modelEditorMode = entry ? { id: entry.id } : {};
    const form = $("modelEditorForm");
    const title = $("modelEditorTitle");
    $("modelEditorHint").textContent = "";
    form.api_key.value = "";
    form.api_key.required = !entry;
    if (entry) {
      title.textContent = "Edit model";
      form.kind.value = entry.kind;
      form.provider.value = entry.provider;
      form.model.value = entry.model;
      form.endpoint.value = entry.endpoint || "";
      form.api_version.value = entry.api_version || "";
      form.kind.disabled = true;
      form.api_key.placeholder = "Leave blank to keep the saved key";
    } else {
      title.textContent = "Add model";
      form.kind.disabled = false;
      const kind = $("modelsFilterKind").value || "llm";
      form.kind.value = kind;
      form.provider.value = $("modelsFilterProvider").value || "";
      form.model.value = "";
      form.endpoint.value = "";
      form.api_version.value = "";
      form.api_key.placeholder = "sk-…";
    }
    toggleAzureFields();
    const dialog = $("modelEditor");
    if (!dialog.open) dialog.showModal();
    form.model.focus();
  }

  function toggleAzureFields() {
    const form = $("modelEditorForm");
    const azure = isAzure(form.provider.value);
    const field = form.querySelector(".azure-only");
    if (field) field.hidden = !azure;
    const env = (modelsState && modelsState.env) || {};
    const envVersion = env.llm_api_version || "";
    form.api_version.required = false;
    form.api_version.placeholder = envVersion || "2024-02-15-preview";
  }

  function closeModelEditor() {
    modelEditorMode = null;
    const dialog = $("modelEditor");
    if (dialog.open) dialog.close();
  }

  function editorHint() {
    const form = $("modelEditorForm");
    const kind = form.kind.value;
    const provider = form.provider.value.trim().toLowerCase();
    toggleAzureFields();
    if (!provider) { $("modelEditorHint").textContent = ""; return; }
    const env = envModel(kind, provider);
    const hints = [];
    if (provider === "azure") {
      hints.push("Azure: paste the deployment name as the model and the "
        + "resource endpoint (e.g. https://<resource>.openai.azure.com/)");
    }
    if (env) hints.push("Env model: " + env);
    const envId = envProviderId(kind);
    if (envId === provider) hints.push("Current default provider");
    if (provider === "azure") {
      hints.push("API version is optional: Azure's v1 endpoint does not accept it");
    }
    $("modelEditorHint").textContent = hints.join(" · ");
  }

  async function submitModelEditor(ev) {
    ev.preventDefault();
    if (!modelEditorMode) return;
    const form = $("modelEditorForm");
    const payload = {
      provider: form.provider.value.trim().toLowerCase(),
      model: form.model.value.trim(),
      endpoint: form.endpoint.value.trim(),
      api_version: isAzure(form.provider.value)
        ? form.api_version.value.trim()
        : "",
    };
    const editing = Boolean(modelEditorMode && modelEditorMode.id);
    const newKey = form.api_key.value.trim();
    if (newKey) payload.api_key = newKey;
    if (!payload.provider || !payload.model) {
      $("modelEditorHint").textContent = "Provider and model name are required.";
      return;
    }
    if (!editing && !newKey) {
      $("modelEditorHint").textContent = "API key is required.";
      return;
    }
    if (payload.provider === "azure" && !payload.endpoint) {
      $("modelEditorHint").textContent = "Azure needs a resource endpoint.";
      return;
    }
    const btn = $("modelEditorSave");
    btn.disabled = true;
    try {
      if (modelEditorMode.id) {
        modelsState = await modelRequest(
          "PATCH", "/admin/models/entries/" + modelEditorMode.id, payload
        );
      } else {
        modelsState = await modelRequest("POST", "/admin/models/entries", {
          kind: form.kind.value, ...payload,
        });
      }
      closeModelEditor();
      renderModels();
      await loadHealth();
      toast("Saved.");
    } catch (err) {
      $("modelEditorHint").textContent = err.message;
    } finally {
      btn.disabled = false;
    }
  }

  async function setModelActive(entry, active) {
    try {
      modelsState = await modelRequest(
        "PATCH", "/admin/models/entries/" + entry.id, { active }
      );
      renderModels();
      await loadHealth();
    } catch (err) {
      toast(err.message, true);
    }
  }

  async function removeModel(entry) {
    if (!confirm("Remove “" + entry.model + "” (" + providerLabel(entry.kind, entry.provider) + ")?")) return;
    try {
      modelsState = await modelRequest("DELETE", "/admin/models/entries/" + entry.id);
      renderModels();
      await loadHealth();
    } catch (err) {
      toast(err.message, true);
    }
  }

  async function testModel(entry, btn) {
    const label = btn.textContent;
    btn.disabled = true;
    btn.textContent = "Testing…";
    btn.classList.remove("is-ok", "is-err");
    try {
      const res = await modelRequest("POST",
        `/admin/models/entries/${entry.id}/test`);
      if (res.ok) {
        btn.classList.add("is-ok");
        btn.textContent = "OK " + (res.latency_ms ?? "?") + "ms";
        btn.title = res.reply ? "Reply: " + res.reply : "Connection OK";
        toast(`${entry.model} responded in ${res.latency_ms}ms`);
      } else {
        btn.classList.add("is-err");
        btn.textContent = "Failed";
        btn.title = res.error || "Connection failed";
        toast(`${entry.model}: ${res.error || "connection failed"}`, true);
      }
    } catch (err) {
      btn.classList.add("is-err");
      btn.textContent = "Failed";
      btn.title = err.message;
      toast(err.message, true);
    }
    // Restore the label after a moment so the button stays reusable.
    setTimeout(() => {
      btn.disabled = false;
      btn.textContent = label;
    }, 4000);
  }

  async function modelRequest(method, path, body) {
    const opts = { method, headers: {}, credentials: "same-origin" };
    if (body !== undefined) {
      opts.headers["Content-Type"] = "application/json";
      opts.body = JSON.stringify(body);
    }
    const r = await fetch(path, opts);
    if (!r.ok) {
      if (r.status === 401) { showLogin(); throw new Error("Please sign in again."); }
      if (r.status === 403) { toast("Admin access required.", true); throw new Error("Forbidden"); }
      let detail = "Request failed (" + r.status + ").";
      try { const j = await r.json(); detail = j.detail || detail; } catch (_) {}
      throw new Error(detail);
    }
    return r.json().catch(() => ({}));
  }

  async function loadModels() {
    try {
      modelsState = await modelRequest("GET", "/admin/models");
      renderModels();
    } catch (err) {
      toast(err.message, true);
    }
  }

  $("modelsOpen").addEventListener("click", () => {
    closeModelEditor();
    $("modelsDialog").showModal();
    loadModels();
  });
  $("modelsClose").addEventListener("click", () => $("modelsDialog").close());
  $("modelsDialog").addEventListener("close", closeModelEditor);

  $("modelsAddOpen").addEventListener("click", () => openModelEditor(null));
  $("modelEditorCancel").addEventListener("click", closeModelEditor);
  $("modelEditorForm").addEventListener("submit", submitModelEditor);
  $("modelEditorForm").addEventListener("input", editorHint);
  $("modelEditorForm").addEventListener("change", editorHint);
  // Esc / backdrop click on the editor only closes the editor, not the list.
  $("modelEditor").addEventListener("cancel", (ev) => {
    ev.preventDefault();
    closeModelEditor();
  });
  $("modelEditor").addEventListener("click", (ev) => {
    if (ev.target === $("modelEditor")) closeModelEditor();
  });

  $("modelsSearch").addEventListener("input", renderModels);
  $("modelsFilterKind").addEventListener("change", renderModels);
  $("modelsFilterProvider").addEventListener("change", renderModels);
  $("modelsFilterStatus").addEventListener("change", renderModels);
