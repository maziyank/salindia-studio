// design.js — Design form handlers + template picker
// Loaded as a classic script; files share one global scope (see index.html).
"use strict";

  function selectedCanvas() {
    const el = document.querySelector('input[name="canvas"]:checked');
    return el ? el.value : "ppt169";
  }

  // canvas card radios: keep enabled state consistent with the auto checkbox
  function syncCanvasEnabled() {
    const auto = $("autoCanvas").checked;
    document.querySelectorAll('input[name="canvas"]').forEach((r) => { r.disabled = auto; });
    $("canvasGrid").style.opacity = auto ? ".45" : "1";
  }
  $("autoCanvas").addEventListener("change", syncCanvasEnabled);

  // slide-count preset chips
  $("slideCountPresets").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    $("slideCount").value = chip.dataset.n;
    document.querySelectorAll("#slideCountPresets .chip").forEach((c) => c.classList.toggle("active", c === chip));
  });
  $("slideCount").addEventListener("input", () => {
    const v = $("slideCount").value.trim();
    document.querySelectorAll("#slideCountPresets .chip").forEach((c) => c.classList.toggle("active", c.dataset.n === v));
  });

  // story-framework picker
  document.querySelectorAll('input[name="framework"]').forEach((r) =>
    r.addEventListener("change", syncFrameworkHint));
  syncFrameworkHint();

  // -------- template picker ----------
  // Thumbnails are painted from each template's real palette: design styles
  // carry an explicit Palette block in their brief, brand identities are read
  // off their descriptor ("orange on deep navy").
  const BRAND_COLORS = {
    "near-black": "#141210", black: "#141210", charcoal: "#26241f",
    "deep navy": "#12233d", navy: "#12233d", "deep-blue": "#12233d",
    "electric blue": "#2b6cb0", "corporate blue": "#1f4e79", blue: "#2b6cb0",
    gray: "#8a857e", grey: "#8a857e", "forest green": "#254d32", green: "#2f6b3f",
    "signature green": "#76b900", scarlet: "#c0392b", crimson: "#c0392b", red: "#c0392b",
    "warm coral": "#d97757", coral: "#e2731f", orange: "#e2731f", amber: "#e0a02e",
    gold: "#c9a227", violet: "#6d28d9", purple: "#6d28d9", magenta: "#c026a3",
    rose: "#e0559a", teal: "#2e8b8b", cyan: "#22a6c4", lime: "#8fbf3f",
    spectrum: "#3b82f6", white: "#ffffff",
  };
  const DARK_KEYS = ["near-black", "black", "charcoal", "deep navy", "navy", "dark"];

  function paletteFromBrief(brief) {
    if (!brief) return null;
    const scope = (brief.match(/Palette:\s*([^.]+)/) || [, brief])[1];
    const pick = (key) => {
      const m = scope.match(new RegExp(key + "[^#]*?(#[0-9A-Fa-f]{3,8})"));
      return m ? m[1] : null;
    };
    return {
      bg: pick("Background") || "#ffffff",
      primary: pick("Primary") || "#1f2933",
      accent: pick("Accent") || "#c0392b",
    };
  }

  function paletteFromBrand(label) {
    const desc = (label.includes("—") ? label.split("—").pop() : label).toLowerCase();
    const keys = Object.keys(BRAND_COLORS).sort((a, b) => b.length - a.length);
    const on = desc.match(/\bon\s+([a-z\- ]+)/);
    const bgKey = on ? keys.find((k) => on[1].startsWith(k)) : null;
    const isDark = bgKey ? DARK_KEYS.includes(bgKey) : DARK_KEYS.some((d) => desc.includes(d));
    const bg = bgKey ? BRAND_COLORS[bgKey] : (isDark ? "#141210" : "#ffffff");
    const accentKey = keys.find((k) => k !== bgKey && desc.includes(k) && BRAND_COLORS[k] !== bg);
    return { bg, primary: isDark ? "#f1ece1" : "#1c1a17", accent: BRAND_COLORS[accentKey] || "#c4572e" };
  }

  function templatePalette(value, label) {
    if (!value) return null;
    const style = DESIGN_TEMPLATES[value];
    return style ? paletteFromBrief(style.brief) : paletteFromBrand(label);
  }

  function templateThumb(palette) {
    const t = document.createElement("span");
    t.className = "tpl-thumb";
    if (!palette) {
      t.classList.add("plain");
      t.style.background = "var(--paper-2)";
      const mark = document.createElement("span");
      mark.className = "tt-mark";
      mark.textContent = "✦";
      t.appendChild(mark);
      return t;
    }
    t.style.background = palette.bg;
    t.innerHTML =
      '<span class="tt-title" style="background:' + palette.primary + '"></span>'
      + '<span class="tt-line a" style="background:' + palette.primary + '"></span>'
      + '<span class="tt-line b" style="background:' + palette.primary + '"></span>'
      + '<span class="tt-accent" style="background:' + palette.accent + '"></span>';
    return t;
  }

  function templateGroup(title, cards, id) {
    const g = document.createElement("div");
    g.className = "tpl-group";
    if (id) g.id = id;
    if (title) {
      const h = document.createElement("div");
      h.className = "tpl-group-title";
      h.textContent = title;
      g.appendChild(h);
    }
    const grid = document.createElement("div");
    grid.className = "tpl-grid";
    cards.forEach((c) => grid.appendChild(c));
    g.appendChild(grid);
    return g;
  }

  function templateCard(option) {
    const value = option.value;
    const label = option.textContent.trim();
    const parts = label.split("—");
    const name = value ? parts[0].trim() : "Free design";
    const desc = value ? parts.slice(1).join("—").trim() : "no template";

    const card = document.createElement("button");
    card.type = "button";
    card.className = "tpl-card";
    card.dataset.value = value;
    card.setAttribute("aria-pressed", value === $("template").value ? "true" : "false");
    card.title = value ? name + (desc ? " — " + desc : "") : name;
    card.appendChild(templateThumb(templatePalette(value, label)));
    const n = document.createElement("span");
    n.className = "tpl-card-name";
    n.textContent = name;
    const d = document.createElement("span");
    d.className = "tpl-card-desc";
    d.textContent = desc;
    card.append(n, d);
    card.addEventListener("click", () => {
      setTemplate(value);
      $("templateDialog").close();
    });
    return card;
  }

  // Long labels such as "Design styles · 16:9 — Data & reports" are shortened
  // for the filter chips: the category after the dash, or the canvas size.
  function templateNavLabel(label) {
    if (label.includes("—")) return label.split("—").pop().trim();
    return label.replace(/^Design styles · /, "");
  }

  function buildTemplateDialog() {
    const body = $("templateBody");
    if (body.childElementCount) return;
    const groups = [];
    [...$("template").children].forEach((node) => {
      if (node.tagName === "OPTGROUP") {
        groups.push({ title: node.label, cards: [...node.children].map(templateCard) });
      } else if (node.tagName === "OPTION") {
        groups.push({ title: "", cards: [templateCard(node)] });
      }
    });

    const groupEls = groups.map((group, i) =>
      templateGroup(group.title, group.cards, "tpl-group-" + i));

    // Chips filter the list: pick one group to show, or "All" to reset.
    const nav = document.createElement("nav");
    nav.className = "tpl-nav";
    nav.setAttribute("aria-label", "Filter templates by group");
    const chips = [];

    function applyFilter(index) {
      groupEls.forEach((el, i) => { el.hidden = index !== -1 && i !== index; });
      chips.forEach((chip) => {
        chip.setAttribute("aria-pressed", Number(chip.dataset.group) === index ? "true" : "false");
      });
    }

    function addChip(label, index) {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "tpl-nav-chip";
      chip.dataset.group = String(index);
      chip.textContent = label;
      chip.setAttribute("aria-pressed", index === -1 ? "true" : "false");
      chip.addEventListener("click", () => {
        // Re-clicking the active chip clears the filter.
        const next = chip.getAttribute("aria-pressed") === "true" ? -1 : index;
        applyFilter(next);
      });
      chips.push(chip);
      nav.appendChild(chip);
    }

    addChip("All", -1);
    groups.forEach((group, i) => { if (group.title) addChip(templateNavLabel(group.title), i); });

    body.append(nav, ...groupEls);
  }

  function syncTemplateTrigger() {
    const value = $("template").value;
    const swatch = $("templateTriggerSwatch");
    swatch.innerHTML = "";
    let name = "Free design";
    let sub = "no template";
    let palette = null;
    if (value) {
      const opt = [...$("template").options].find((o) => o.value === value);
      const label = opt ? opt.textContent.trim() : value;
      const parts = label.split("—");
      name = parts[0].trim();
      sub = parts.slice(1).join("—").trim();
      palette = templatePalette(value, label);
    }
    swatch.appendChild(templateThumb(palette));
    $("templateTriggerName").textContent = name;
    $("templateTriggerSub").textContent = sub;
  }
