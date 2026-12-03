// spec.js — Design spec parsing, colour roles, prompt composition
// Loaded as a classic script; files share one global scope (see index.html).
"use strict";

  // A design style's brief already carries its visual system (palette,
  // typography, layout, spacing, icons, imagery), so selecting one fills the
  // advanced design-spec fields instead of making the user retype the spec.
  const SPEC_LABELS = ["Style", "Mode/visual style", "Theme", "Tone", "Palette",
    "Type", "Layout", "Spacing anchors", "Icons", "Images"];

  // A label only ends a segment when it sits at a real boundary — start of the
  // string, whitespace, closing punctuation or a CJK character. This keeps
  // "…(勤務手册)Style:…" from leaking a second label into one segment.
  const LABEL_EDGE = /[\s)）\]】。；;，,、\u4e00-\u9fff]/;

  function briefPart(brief, label) {
    const key = label + ":";
    const at = brief.indexOf(key);
    if (at < 0) return "";
    const after = at + key.length;
    let end = brief.length;
    SPEC_LABELS.forEach((other) => {
      const token = other + ":";
      let i = brief.indexOf(token, after);
      while (i >= 0 && i < end) {
        if (i === after || LABEL_EDGE.test(brief[i - 1] || "")) break;
        i = brief.indexOf(token, i + 1);
      }
      if (i >= 0 && i < end) end = i;
    });
    return brief.slice(after, end).trim().replace(/[。.]$/, "").trim();
  }

  function imageStrategyFromSpec(text) {
    if (!text) return "";
    const t = text.toLowerCase();
    if (/no images?|without images?|无图|不使用图片|无插图/.test(t)) return "no images";
    if (/photo|photograph|cinematic|still life|still-life|摄影|照片|实景|纪实|写真|사진|طبيعة صامتة/.test(t)) return "full-bleed photography as evidence";
    // Illustration is checked before diagrams: a hand-drawn brief often says
    // "示意图" while the dominant medium is still illustration.
    if (/illustrat|vector|drawing|sketch|paper-cut|screen-print|silkscreen|stencil|halftone|pixel|sprite|generated|\bink\b|chalk|插画|手绘|手写|剪纸|线稿|绘画|矢量|墨线|粉笔|剪影|絹印|平涂|平塗|轮廓线|图形化|毛笔|水墨|工笔|绢本|ポスター画|平面ポスター|ภาพพิมพ์|실루엣|스텐실|하프톤/.test(t)) return "generated illustrations";
    if (/diagram|chart|data visual|blueprint|schematic|图表|示意图|蓝图|工程图|геометрическ/.test(t)) return "diagrams and data, no photos";
    return "";
  }

  // Fields the style owns are rewritten (and cleared when no style is picked).
  // Colour roles are edited as swatches (role dropdown + colour picker + hex),
  // and serialised to "Role #HEX; Role #HEX" for the spec text.
  const COLOR_ROLE_NAMES = [
    "Background", "Secondary background", "Surface", "Primary",
    "Accent", "Secondary accent", "Body text", "Secondary text",
    "Divider", "Scrim",
  ];
  // A palette brief reads "Background #FFFFFF; Surface #F2F0EB; Body text #1E293B".
  function parseColorRole(text) {
    const entry = String(text || "").trim();
    const m = entry.match(/#(?:[0-9a-f]{6}|[0-9a-f]{3})\b/i);
    const role = (m ? entry.replace(m[0], "").replace(/[,\s]+$/, "").trim() : entry)
      .replace(/\s*\/\s*/g, " / ")
      .replace(/\s+/g, " ");
    return { role, hex: m ? normHex(m[0]) : "" };
  }
  function normHex(value) {
    let v = String(value || "").trim().replace(/^#/, "");
    if (/^[0-9a-f]{3}$/i.test(v)) v = v.split("").map((c) => c + c).join("");
    return /^[0-9a-f]{6}$/i.test(v) ? "#" + v.toUpperCase() : "";
  }
  function syncSwatch(row, keepTyping) {
    const hex = row.querySelector(".sw-color").value;
    row.querySelector(".sw-role").dataset.hex = hex;
    if (!keepTyping) row.querySelector(".sw-hex").value = hex.toUpperCase();
  }
  function addColorRole(role, hex) {
    const color = normHex(hex) || "#000000";
    const row = document.createElement("div");
    row.className = "swatch-row";
    row.innerHTML =
      '<input type="color" class="sw-color" aria-label="Colour" />' +
      '<select class="sw-role" aria-label="Colour role"></select>' +
      '<input type="text" class="sw-hex" maxlength="7" spellcheck="false" aria-label="Hex value" />' +
      '<button type="button" class="sw-del" aria-label="Remove colour">✕</button>';
    $("colorRoles").appendChild(row);
    const roleSelect = row.querySelector(".sw-role");
    // Keep any role name that isn't in the standard set as its own option.
    const names = /\S/.test(role || "") && !COLOR_ROLE_NAMES.includes(role)
      ? COLOR_ROLE_NAMES.concat(role)
      : COLOR_ROLE_NAMES;
    names.forEach((name) => {
      const opt = document.createElement("option");
      opt.value = name;
      opt.textContent = name;
      roleSelect.appendChild(opt);
    });
    roleSelect.value = role || "";
    row.querySelector(".sw-color").value = color.toLowerCase();
    syncSwatch(row);
    return row;
  }
  function setColorRoles(value) {
    const text = String(value || "");
    const list = $("colorRoles");
    list.textContent = "";
    text.split(";").map((s) => s.trim()).filter(Boolean).forEach((entry) => {
      const { role, hex } = parseColorRole(entry);
      if (role) addColorRole(role, hex);
    });
    refreshColorRolesEmpty();
  }
  function readColorRoles() {
    const parts = [];
    $("colorRoles").querySelectorAll(".swatch-row").forEach((row) => {
      const role = row.querySelector(".sw-role").value.trim();
      const hex = normHex(row.querySelector(".sw-color").value);
      if (role && hex) parts.push(role + " " + hex);
    });
    return parts.join("; ");
  }
  // The empty-state note is kept as exactly one node: before any row when empty,
  // removed otherwise. (It used to be appended on every refresh, so deleting a
  // row could leave two copies behind.)
  function refreshColorRolesEmpty() {
    const list = $("colorRoles");
    const empty = !list.querySelector(".swatch-row");
    list.classList.toggle("is-empty", empty);
    list.querySelectorAll(".sw-empty").forEach((el) => el.remove());
    if (!empty) return;
    const p = document.createElement("p");
    p.className = "hint sw-empty";
    p.style.margin = "0";
    p.textContent = "No colours yet — add one, or pick a design style to fill them in.";
    list.prepend(p);
  }
  $("colorRoleAdd").addEventListener("click", () => {
    const row = addColorRole("", "#000000");
    refreshColorRolesEmpty();
    row.querySelector(".sw-role").focus();
  });
  $("colorRoles").addEventListener("input", (e) => {
    const row = e.target.closest(".swatch-row");
    if (!row) return;
    if (e.target.classList.contains("sw-color")) {
      syncSwatch(row);
    } else if (e.target.classList.contains("sw-hex")) {
      if (normHex(e.target.value)) row.querySelector(".sw-color").value = normHex(e.target.value).toLowerCase();
      syncSwatch(row, true);
    }
  });
  $("colorRoles").addEventListener("click", (e) => {
    if (!e.target.closest(".sw-del")) return;
    e.target.closest(".swatch-row").remove();
    refreshColorRolesEmpty();
  });

  // Only design-system fields are rewritten here — content fields are left alone.
  function applySpecFromTemplate(value) {
    const style = value ? DESIGN_TEMPLATES[value] : null;
    const owned = ["styleRefs", "typeRoles", "layoutSpec", "readingMode", "iconLib", "imageStrategy"];
    if (!style) {
      owned.forEach((id) => { $(id).value = ""; });
      setColorRoles("");
      return;
    }
    const brief = style.brief || "";
    const icons = (briefPart(brief, "Icons").toLowerCase().match(/tabler-outline|tabler-filled|chunk-filled|none/) || [""])[0];
    const head = brief.split(",")[0] || "";
    const print = /A4 Print/i.test(head);
    const social = /Story\/Vertical|Moments\/Instagram|wechat|小红书/i.test(head);
    // Some briefs carry no Layout key; their composition lives in Mode/visual style.
    const layout = (briefPart(brief, "Layout") || briefPart(brief, "Mode/visual style"))
      .replace(/^Patterns:\s*/i, "");
    const spacing = briefPart(brief, "Spacing anchors");

    $("styleRefs").value = briefPart(brief, "Style");
    setColorRoles(briefPart(brief, "Palette"));
    $("typeRoles").value = briefPart(brief, "Type");
    $("layoutSpec").value = [layout, spacing].filter(Boolean).join(" · ");
    $("iconLib").value = icons;
    $("imageStrategy").value = imageStrategyFromSpec(briefPart(brief, "Images"));
    $("readingMode").value = print ? "read in full, 5-10 minutes" : social ? "skimmed in 60 seconds" : "";
    toast("Advanced design spec filled from “" + style.label + "”.");
  }

  // Selecting a template implies the template route.
  function setTemplate(value) {
    $("template").value = value;
    syncTemplateTrigger();
    if (value) $("route").value = "template";
    applySpecFromTemplate(value);
    $("templateBody").querySelectorAll(".tpl-card").forEach((c) => {
      c.setAttribute("aria-pressed", c.dataset.value === value ? "true" : "false");
    });
  }

  $("templateTrigger").addEventListener("click", () => {
    buildTemplateDialog();
    $("templateDialog").showModal();
  });
  $("templateClose").addEventListener("click", () => $("templateDialog").close());
  $("templateDialog").addEventListener("click", (e) => {
    // close only when the click lands outside the dialog box (backdrop)
    if (e.target !== e.currentTarget) return;
    const r = e.currentTarget.getBoundingClientRect();
    const outside =
      e.clientX < r.left || e.clientX > r.right ||
      e.clientY < r.top || e.clientY > r.bottom;
    if (outside) e.currentTarget.close();
  });
  syncTemplateTrigger();
  setColorRoles("");

  $("specReset").addEventListener("click", () => {
    document.querySelector('input[name="canvas"][value="ppt169"]').checked = true;
    $("autoCanvas").checked = false; syncCanvasEnabled();
    $("slideCount").value = "10";
    document.querySelectorAll("#slideCountPresets .chip").forEach((c) => c.classList.toggle("active", c.dataset.n === "10"));
    document.querySelector('input[name="framework"][value="auto"]').checked = true;
    syncFrameworkHint();
    setTemplate("");
    $("tone").value = "";
    $("language").value = "en-US";
    $("notes").value = "";
    ["styleRefs", "typeRoles", "layoutSpec"].forEach((id) => { $(id).value = ""; });
    ["readingMode", "iconLib", "imageStrategy"].forEach((id) => { $(id).value = ""; });
    setColorRoles("");
    if ($("route").value === "template") $("route").value = "create";
    toast("Design spec reset to defaults.");
  });

  // Build the structured design spec from the form.
  function readSpec() {
    const autoCanvas = $("autoCanvas").checked;
    return {
      canvas_format: autoCanvas ? "auto" : selectedCanvas(),
      canvas_label: autoCanvas ? "" : CANVAS_LABELS[selectedCanvas()],
      page_count: $("slideCount").value.trim(),
      template: $("template").value,
      framework: selectedFramework(),
      tone: $("tone").value,
      language: $("language").value,
      notes: $("notes").value.trim(),
      // advanced design-spec fields
      reading_mode: $("readingMode").value,
      icon_library: $("iconLib").value,
      style_refs: $("styleRefs").value.trim(),
      color_roles: readColorRoles(),
      type_roles: $("typeRoles").value.trim(),
      layout_spec: $("layoutSpec").value.trim(),
      image_strategy: $("imageStrategy").value,
    };
  }

  // Fold the spec into the natural-language prompt so the agent receives it.
  function composePrompt(base, spec) {
    const lines = [base.trim()];
    const reqs = [];
    const style = spec.template ? DESIGN_TEMPLATES[spec.template] : null;
    // A design style carries its own native canvas (16:9, 4:3, A4, vertical, square,
    // banner), so it wins over the canvas picker instead of contradicting the brief.
    if (style) reqs.push("- Slide size: use the canvas named in the design system below");
    else if (spec.canvas_format === "auto") reqs.push("- Slide size: choose the most appropriate canvas for the content");
    else reqs.push("- Slide size: " + spec.canvas_label + " (canvas format `" + spec.canvas_format + "`)");
    if (spec.page_count) reqs.push("- Number of slides: " + spec.page_count);
    reqs.push("- Deck structure: every deck opens with a dedicated cover page (deck title, subtitle, presenter/organisation, date) before any content slide; the requested slide count includes the cover.");
    const fw = FRAMEWORKS[spec.framework] || FRAMEWORKS.auto;
    if (spec.framework && spec.framework !== "auto") {
      reqs.push("- Story framework: " + fw.label + " (" + fw.flow + "). Shape the outline and the slide order around these sections. " + fw.desc);
    } else {
      reqs.push("- Story framework: let the planner choose the most fitting framework (SCQA, Pyramid Principle, Problem–Agitate–Solve, What–So What–Now What, Past–Present–Future, Hook–Context–Core Message–CTA, Technical Paper/IMRaD, or Policy Analysis/Options Appraisal) and follow it.");
    }
    if (spec.template) {
      if (style && style.deck) {
        // Native template: the SVG layouts already live in design-specs/<deck>/.
        reqs.push("- Template: use the registered \"" + spec.template + "\" template in `design-specs/" + spec.template + "/` (templates/*.svg plus design_spec.md, spec_lock.md and animations.json). Reuse its layouts as-is; do not redesign the visual system.");
        reqs.push("- Design system: " + style.brief);
      } else if (style) {
        reqs.push("- Template: " + style.label + " design style (distilled from the ppt-master-examples design spec)");
        reqs.push("- Design system: " + style.brief);
      } else {
        reqs.push("- Template: use the registered \"" + spec.template + "\" template");
      }
    } else {
      reqs.push("- Template: free design (no template)");
    }
    if (spec.tone) reqs.push("- Tone: " + spec.tone);
    if (spec.language && spec.language !== "auto") reqs.push("- Language: " + spec.language);
    else if (spec.language === "auto") reqs.push("- Language: match the source files");
    // advanced design-spec fields — the detail that turns a thin spec into a
    // full design contract (project info, theme, type, layout, icons, images).
    if (spec.reading_mode) reqs.push("- Reading mode: " + spec.reading_mode);
    if (spec.style_refs) reqs.push("- Visual style references: " + spec.style_refs);
    if (spec.color_roles) reqs.push("- Colour roles: " + spec.color_roles);
    if (spec.type_roles) reqs.push("- Typography roles & size hierarchy: " + spec.type_roles);
    if (spec.layout_spec) reqs.push("- Layout & spacing anchors: " + spec.layout_spec);
    if (spec.icon_library) reqs.push("- Icon library: " + spec.icon_library);
    if (spec.image_strategy) reqs.push("- Image strategy: " + spec.image_strategy);
    if (spec.notes) reqs.push("- Additional constraints: " + spec.notes);
    reqs.push("- Write the design spec at full reference depth: cover all sections I–XI "
      + "(project information, canvas, visual theme with 10-12 colour roles, typography "
      + "system with a font plan and size hierarchy, layout principles with spacing anchors, "
      + "icon usage, visualization references, image resources, content outline, speaker "
      + "notes, technical constraints). Fill every section for this deck — no placeholders.");
    lines.push("", "Design spec requirements:", ...reqs);
    return lines.join("\n");
  }
