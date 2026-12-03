// outline.js — Outline review + AI refinement
// Loaded as a classic script; files share one global scope (see index.html).
"use strict";

  // -------- outline review ----------
  function outlineStatus(kind, text) {
    const el = $("outlineStatus");
    el.classList.remove("err", "ok");
    if (kind === "err") el.classList.add("err");
    if (kind === "ok") el.classList.add("ok");
    const spin = el.querySelector(".spin");
    if (spin) spin.style.display = kind === "running" ? "" : "none";
    $("outlineStatusText").textContent = text;
  }
  function normalizeSlide(s) {
    s = s || {};
    return {
      type: s.type || "",
      title: s.title || "",
      audience_move: s.audience_move || "",
      relationships: s.relationships || "",
      layout: s.layout || "",
      core_message: s.core_message || "",
      bullets: Array.isArray(s.bullets) ? s.bullets.slice() : [],
      data: s.data || "",
      visualization: s.visualization || "",
      images: s.images || "",
      motion: s.motion || "",
      context: s.context || "",
    };
  }
  // Every deck opens with a cover page: slide 1 is always the cover and no
  // other slide may be tagged as one.
  function ensureCover(outline) {
    const slides = outline.slides;
    if (!slides.length) { slides.push(normalizeSlide({ type: "cover" })); return; }
    slides[0].type = "cover";
    for (let i = 1; i < slides.length; i++) {
      if (slides[i].type === "cover") slides[i].type = "content";
    }
  }
  function renderOutline(outline) {
    state.outline = {
      title: (outline && outline.title) || "",
      narrative: (outline && outline.narrative) || "",
      parts: Array.isArray(outline && outline.parts) ? outline.parts.slice() : [],
      slides: ((outline && outline.slides) || []).map(normalizeSlide),
    };
    ensureCover(state.outline);
    $("outlineTitle").value = state.outline.title;
    renderOutlineSlides();
    $("outlineWrap").hidden = false;
    $("approveBtn").disabled = false;
  }
  // One labelled textarea bound to a slide field. `bullets` is a list (one per
  // line); every other field is free text.
  function slideField(label, placeholder, slide, key) {
    const box = document.createElement("div");
    const lbl = document.createElement("span");
    lbl.className = "subhead"; lbl.textContent = label;
    const ta = document.createElement("textarea");
    ta.placeholder = placeholder;
    if (key === "bullets") {
      ta.value = (slide.bullets || []).join("\n");
      ta.addEventListener("input", () => { slide.bullets = ta.value.split("\n"); });
    } else {
      ta.value = slide[key] || "";
      ta.addEventListener("input", () => { slide[key] = ta.value; });
    }
    box.append(lbl, ta);
    return box;
  }
  function renderOutlineSlides() {
    const wrap = $("outlineSlides");
    wrap.innerHTML = "";
    const slides = (state.outline && state.outline.slides) || [];
    slides.forEach((s, i) => {
      const isCover = i === 0;
      const card = document.createElement("div");
      card.className = "oslide";

      const head = document.createElement("div");
      head.className = "oslide-head";
      const num = document.createElement("span");
      num.className = "oslide-num"; num.textContent = i + 1;
      const title = document.createElement("input");
      title.type = "text"; title.className = "oslide-title";
      title.value = s.title;
      title.placeholder = isCover ? "Deck title (cover page)" : "Slide title";
      title.addEventListener("input", () => { s.title = title.value; });
      const tools = document.createElement("div");
      tools.className = "oslide-tools";
      const refine = document.createElement("button");
      refine.type = "button"; refine.className = "refine"; refine.textContent = "✨";
      refine.title = isCover ? "Refine the cover page with AI" : "Refine this slide with AI";
      refine.onclick = () => refineSlide(i);
      const up = document.createElement("button");
      up.type = "button"; up.textContent = "↑"; up.title = "Move up"; up.disabled = i <= 1;
      up.onclick = () => moveSlide(i, -1);
      const down = document.createElement("button");
      down.type = "button"; down.textContent = "↓"; down.title = "Move down"; down.disabled = isCover || i === slides.length - 1;
      down.onclick = () => moveSlide(i, 1);
      const del = document.createElement("button");
      del.type = "button"; del.textContent = "✕";
      del.title = isCover ? "The cover page cannot be removed" : "Remove slide";
      del.disabled = isCover;
      del.onclick = () => removeSlide(i);
      tools.append(refine, up, down, del);
      head.append(num);
      if (isCover) {
        const badge = document.createElement("span");
        badge.className = "oslide-badge"; badge.textContent = "Cover";
        head.append(badge);
      }
      head.append(title, tools);

      const intent = document.createElement("details");
      intent.className = "oslide-intent";
      const isum = document.createElement("summary");
      isum.textContent = "Design intent, composition & media";
      intent.appendChild(isum);
      intent.append(
        slideField("Audience move", "From <current belief> -> to <intended belief>", s, "audience_move"),
        slideField("Relationships", "link / order / contrast / membership / parent — name the relation and the units", s, "relationships"),
        slideField("Layout / composition", "Where the eye lands first and how the page is composed", s, "layout"),
        slideField("Visualization", "Chart / timeline / matrix / diagram / table / big-number, or none", s, "visualization"),
        slideField("Images", "Subject, framing and role (hero / background / support / icon), or none", s, "images"),
        slideField("Motion", "Transition or build that reinforces the logic, or none", s, "motion"),
        slideField("Context / rationale", "Why this slide exists and how it connects", s, "context"),
      );

      card.append(
        head,
        slideField("Core message", "The one sentence a viewer must remember from this slide", s, "core_message"),
        slideField("Content / bullets", "One bullet per line (3-6 lines, ≤14 words each)", s, "bullets"),
        slideField("Data / evidence", "Key facts, figures, dates, units or quotations — one per line", s, "data"),
        intent,
      );
      wrap.appendChild(card);
    });
    $("outlineCount").textContent = "· " + slides.length + (slides.length === 1 ? " slide" : " slides");
  }
  function moveSlide(i, dir) {
    const slides = state.outline.slides, j = i + dir;
    // Slide 1 is the cover and stays first: neither it nor another slide may
    // take the first position.
    if (i === 0 || j === 0 || j < 0 || j >= slides.length) return;
    [slides[i], slides[j]] = [slides[j], slides[i]];
    renderOutlineSlides();
  }
  function removeSlide(i) {
    // The cover page is mandatory.
    if (i === 0) return;
    state.outline.slides.splice(i, 1);
    renderOutlineSlides();
  }
  function addSlide() {
    if (!state.outline) state.outline = { title: $("outlineTitle").value, narrative: "", parts: [], slides: [] };
    state.outline.slides.push(normalizeSlide({ type: "content" }));
    renderOutlineSlides();
  }
  function collectOutline() {
    if (!state.outline) return null;
    const slides = state.outline.slides
      .map((s) => ({
        type: (s.type || "").trim(),
        title: (s.title || "").trim(),
        audience_move: (s.audience_move || "").trim(),
        relationships: (s.relationships || "").trim(),
        layout: (s.layout || "").trim(),
        core_message: (s.core_message || "").trim(),
        bullets: (s.bullets || []).map((b) => String(b).trim()).filter(Boolean),
        data: (s.data || "").trim(),
        visualization: (s.visualization || "").trim(),
        images: (s.images || "").trim(),
        motion: (s.motion || "").trim(),
        context: (s.context || "").trim(),
      }))
      .filter((s) => s.title || s.bullets.length || s.core_message);
    // A deck always ships with a cover: rebuild one if it was emptied out.
    if (!slides.length || slides[0].type !== "cover") {
      const coverTitle = ($("outlineTitle").value || "").trim() || "Untitled deck";
      slides.unshift(normalizeSlide({ type: "cover", title: coverTitle }));
    }
    return {
      title: ($("outlineTitle").value || "").trim(),
      narrative: (state.outline.narrative || "").trim(),
      parts: (state.outline.parts || []).slice(),
      slides,
    };
  }

  // -------- AI refinement --------
  async function refineRequest(body) {
    const r = await fetch("/outline/refine", {
      method: "POST",
      headers: { "Content-Type": "application/json", ...authHeaders() },
      body: JSON.stringify(body),
    });
    if (!r.ok) {
      let detail = r.status + " " + r.statusText;
      try { const j = await r.json(); detail = j.detail || j.error || detail; } catch (_) {}
      throw new Error(detail);
    }
    return r.json();
  }
  async function refineSlide(i) {
    const slides = state.outline && state.outline.slides;
    if (!slides || i < 0 || i >= slides.length) return;
    const card = $("outlineSlides").children[i];
    if (card) card.classList.add("is-busy");
    outlineStatus("running", "Refining slide " + (i + 1) + " with AI…");
    try {
      const d = await refineRequest({
        action: "slide", outline: collectOutline(), index: i,
        llm_model_id: state.modelId || null,
        reasoning_effort: state.reasoningEffort || null,
      });
      const s = d.slide || {};
      const prev = slides[i] || {};
      slides[i] = normalizeSlide({
        type: i === 0 ? "cover" : (s.type || prev.type || "content"),
        title: s.title || prev.title,
        audience_move: s.audience_move || prev.audience_move,
        relationships: s.relationships || prev.relationships,
        layout: s.layout || prev.layout,
        core_message: s.core_message || prev.core_message,
        bullets: Array.isArray(s.bullets) ? s.bullets : prev.bullets,
        data: s.data || prev.data,
        visualization: s.visualization || prev.visualization,
        images: s.images || prev.images,
        motion: s.motion || prev.motion,
        context: s.context || prev.context,
      });
      renderOutlineSlides();
      outlineStatus("ok", "Slide " + (i + 1) + " refined — review and edit as needed.");
    } catch (err) {
      if (card) card.classList.remove("is-busy");
      outlineStatus("err", "Refine failed: " + (err.message || err));
      toast("Refine failed: " + (err.message || err), true);
    }
  }
  async function refineAll() {
    if (!state.outline || !state.outline.slides.length) { toast("Nothing to refine yet.", true); return; }
    const btn = $("refineAll");
    if (btn) btn.disabled = true;
    outlineStatus("running", "Refining the whole outline with AI…");
    try {
      const d = await refineRequest({
        action: "all", outline: collectOutline(),
        llm_model_id: state.modelId || null,
        reasoning_effort: state.reasoningEffort || null,
      });
      renderOutline(d.outline || state.outline);
      outlineStatus("ok", "Outline refined — review and edit as needed.");
      toast("Outline refined.");
    } catch (err) {
      outlineStatus("err", "Refine failed: " + (err.message || err));
      toast("Refine failed: " + (err.message || err), true);
    } finally {
      if (btn) btn.disabled = false;
    }
  }
