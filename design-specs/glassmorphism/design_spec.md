# glassmorphism_demo - Design Spec

> Human-readable design narrative — rationale, audience, style, color choices. Read once by downstream roles for context.
>
> Machine-readable execution contract: `spec_lock.md`. Executor re-reads `spec_lock.md` before every SVG page.

## I. Project Information

| Item | Value |
| ---- | ----- |
| **Project Name** | glassmorphism_demo |
| **Canvas Format** | PPT 16:9 (1280×720) |
| **Page Count** | 12 |
| **Design Style** | B) General Consulting + Glassmorphism SaaS |
| **Target Audience** | AI product managers / engineering leads / technical decision-makers |
| **Use Case** | Tech sharing / internal training / product launch |
| **Created Date** | 2026-05-17 |

---

## II. Canvas Specification

| Property | Value |
| -------- | ----- |
| **Format** | PPT 16:9 |
| **Dimensions** | 1280×720 |
| **viewBox** | `0 0 1280 720` |
| **Margins** | 60px left/right / 50px top/bottom |
| **Content Area** | 1160×620 (excluding margins) |

---

## III. Visual Theme

### Theme Style

- **Style**: B) General Consulting + Glassmorphism SaaS
- **Theme**: Dark theme (dark glass + flowing neon)
- **Tone**: Futuristic, techy, light and floating, professional

### Color Scheme

| Role | HEX | Purpose |
| ---- | --- | ------- |
| **Background** | `#0A0E27` | Deep-space blue main base |
| **Secondary bg** | `#1A2150` | Glass panel translucent layering base (actual fill-opacity 0.4-0.6) |
| **Primary** | `#5B8DEF` | Flowing blue — title decoration / main icons / primary charts |
| **Accent** | `#A26BFA` | Flowing purple — key data / gradient endpoints |
| **Secondary accent** | `#3DDDFC` | Neon cyan — highlights, glowing connectors |
| **Body text** | `#E8ECFF` | Pale blue-white main text |
| **Secondary text** | `#A8B0D0` | Soft gray-blue annotations |
| **Tertiary text** | `#6B7299` | Footer, supporting |
| **Border/divider** | `#2E3672` | Glass stroke (actual stroke-opacity 0.4-0.6) |
| **Success** | `#4ADE80` | Mint green |
| **Warning** | `#FB7185` | Neon pink |

> 60-30-10: deep-space base 60% / glass + text 30% / neon accent 10%.

### AI Image Strategy

- **Image Rendering**: glassmorphism
- **Image Palette**: tech-neon

### Gradient Scheme

```xml
<!-- Main title gradient (blue→purple→cyan) -->
<linearGradient id="titleGradient" x1="0%" y1="0%" x2="100%" y2="0%">
  <stop offset="0%" stop-color="#5B8DEF"/>
  <stop offset="50%" stop-color="#A26BFA"/>
  <stop offset="100%" stop-color="#3DDDFC"/>
</linearGradient>

<!-- Glass panel gradient -->
<linearGradient id="glassPanel" x1="0%" y1="0%" x2="100%" y2="100%">
  <stop offset="0%" stop-color="#5B8DEF" stop-opacity="0.18"/>
  <stop offset="100%" stop-color="#A26BFA" stop-opacity="0.08"/>
</linearGradient>

<!-- Background glow radial -->
<radialGradient id="bgGlow" cx="80%" cy="20%" r="60%">
  <stop offset="0%" stop-color="#5B8DEF" stop-opacity="0.25"/>
  <stop offset="100%" stop-color="#5B8DEF" stop-opacity="0"/>
</radialGradient>

<radialGradient id="bgGlow2" cx="20%" cy="80%" r="55%">
  <stop offset="0%" stop-color="#A26BFA" stop-opacity="0.2"/>
  <stop offset="100%" stop-color="#A26BFA" stop-opacity="0"/>
</radialGradient>

<!-- Glass panel highlight line -->
<linearGradient id="glassEdge" x1="0%" y1="0%" x2="100%" y2="0%">
  <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0"/>
  <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.35"/>
  <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
</linearGradient>
```

---

## IV. Typography System

**Typography direction**: modern CJK sans, same family weight contrast (heavy title / regular body)

| Role | Chinese | English | Fallback tail |
| ---- | ------- | ------- | ------------- |
| **Title** | `"Microsoft YaHei", "PingFang SC"` | — | `sans-serif` |
| **Body** | `"Microsoft YaHei", "PingFang SC"` | `Arial` | `sans-serif` |
| **Emphasis** | `"Microsoft YaHei", "PingFang SC"` | — | `sans-serif` |
| **Code** | — | `Consolas, "Courier New"` | `monospace` |

**Per-role font stacks**:

- Title: `"Microsoft YaHei", "PingFang SC", sans-serif` (font-weight: 900)
- Body: `"Microsoft YaHei", "PingFang SC", Arial, sans-serif` (font-weight: 400)
- Emphasis: same as Body (font-weight: 600)
- Code: `Consolas, "Courier New", monospace`

### Font Size Hierarchy

**Baseline**: Body font size = **20px** (medium-density SaaS deck)

| Purpose | Ratio to body | Example @ body=20 | Weight |
| ------- | ------------- | ------------------ | ------ |
| Cover title (hero headline) | 2.5-5x | 60-100px | 900 |
| Chapter / section opener | 2-2.5x | 40-50px | 900 |
| Page title | 1.5-2x | 30-40px | 900 |
| Hero number (KPI) | 1.5-2x | 30-40px | 900 |
| Subtitle | 1.2-1.5x | 24-30px | 600 |
| **Body content** | **1x** | **20px** | 400 |
| Annotation / caption | 0.7-0.85x | 14-17px | 400 |
| Page number / footnote | 0.5-0.65x | 10-13px | 400 |

---

## V. Layout Principles

### Page Structure

- **Header area**: 60px top margin + 50px page title = ~110px at the top
- **Content area**: ~500px in the middle (glass panels / charts / images)
- **Footer area**: 40px at the bottom (page number + project mark)

### Layout Pattern Library

| Pattern | Suitable Scenarios |
| ------- | ----------------- |
| **Single column centered** | Cover, closing (P01/P12) |
| **Symmetric split (5:5)** | Mode comparison (P05) |
| **Three/four column cards** | Trilemma status / KPI dashboard (P03/P08) |
| **Matrix grid (2×2)** | Failure modes (P10) |
| **Top-bottom split** | Hero transition (P02) |
| **Center-radiating** | Context engineering hub_spoke (P07) |
| **Layered horizontal** | Agent architecture layered (P04) |
| **Z-pattern / waterfall** | Tool orchestration numbered_steps (P06) |
| **Negative-space-driven** | breathing pages (P02/P12) |
| **Image-as-canvas + native overlay** | All pages with AI images (P01/P02/P04/P06/P07/P08/P10/P12) |

### Spacing Specification

**Universal**:

| Element | Value |
| ------- | ----- |
| Safe margin from canvas edge | 50-60px |
| Content block gap | 28px |
| Icon-text gap | 12px |

**Card-based (glass panels)**:

| Element | Value |
| ------- | ----- |
| Card gap | 24px |
| Card padding | 24-28px |
| Card border radius | 16px |
| Card stroke | `#FFFFFF` stroke-width 1, stroke-opacity 0.18 |
| Card fill | `url(#glassPanel)` or `#1A2150` with fill-opacity 0.5 |

**Non-card / breathing**:

- Line-height 1.5x body
- Full-bleed text inset 80px+; with #29 two-stop scrim to ensure legibility

---

## VI. Icon Usage Specification

### Source

- **Library**: `phosphor-duotone` (double-layer backplate resonates with the glassmorphism layering language)
- **Usage**: `<use data-icon="phosphor-duotone/<name>" .../>`

### Recommended Icon List

| Purpose | Icon Path | Page |
| ------- | --------- | ---- |
| Performance / latency pain point | `phosphor-duotone/gauge` | P03, P08 |
| Cost pain point | `phosphor-duotone/coin` | P03, P08, P10 |
| Quality / error pain point | `phosphor-duotone/bug` | P03, P10 |
| Perception layer | `phosphor-duotone/eye` | P04 |
| Reasoning layer | `phosphor-duotone/brain` | P04 |
| Action layer | `phosphor-duotone/lightning` | P04 |
| Memory layer | `phosphor-duotone/database` | P04, P07 |
| Workflow mode | `phosphor-duotone/flow-arrow` | P05 |
| Agent mode | `phosphor-duotone/robot` | P05 |
| Multi-Agent mode | `phosphor-duotone/users-three` | P05 |
| Parsing tasks | `phosphor-duotone/magnifying-glass` | P06, P07 |
| Tool selection | `phosphor-duotone/target` | P06 |
| Invocation | `phosphor-duotone/plug` | P06 |
| Verification | `phosphor-duotone/check-circle` | P06, P08 |
| Retry / loop | `phosphor-duotone/arrows-clockwise` | P06, P10 |
| Aggregation | `phosphor-duotone/stack` | P06 |
| Context core | `phosphor-duotone/cube` | P07 |
| Reranking / filtering | `phosphor-duotone/funnel` | P07 |
| Truncation / balancing | `phosphor-duotone/scales` | P07 |
| Tool description | `phosphor-duotone/gear` | P07 |
| System prompt | `phosphor-duotone/code-block` | P07 |
| Reliability | `phosphor-duotone/shield-check` | P08 |
| Hallucination | `phosphor-duotone/sparkle` | P10 |
| Prototype stage | `phosphor-duotone/crosshair` | P11 |
| Engineering stage | `phosphor-duotone/gear-six` | P11 |
| Scaling stage | `phosphor-duotone/chart-line-up` | P11 |
| Production stage | `phosphor-duotone/rocket` | P11, P12 |
| Call for partnership | `phosphor-duotone/handshake` | P12 |

---

## VII. Visualization Reference List

Catalog read: 71 templates

| Page | Template | Path | Summary-quote (verbatim from `charts_index.json`) | Usage |
| ---- | -------- | ---- | ------------------------------------------------- | ----- |
| P03 | vertical_pillars | `templates/charts/vertical_pillars.svg` | "Pick for 1×3 / 1×4 / 1×5 vertical column layout where each pillar = one independent category with title + bullets — PEST (Political/Economic/Social/Technological), four-pillar strategy overview, side-by-side independent categories. Skip for 2×2 quadrant (use quadrant_text_bullets), pricing tiers (use comparison_columns), or 2×2 parallel aspects (use labeled_card)." | Three pain points shown side by side |
| P04 | layered_architecture | `templates/charts/layered_architecture.svg` | "Pick for 3-4 horizontal architecture layers (presentation/service/data), 2-4 module cards per layer, each card = title + 1-line description (description required, even if source brief). Skip if no per-module descriptions (use icon_grid) or no horizontal layering (use module_composition)." | Agent four-layer architecture (Perception/Reasoning/Action/Memory) |
| P05 | comparison_columns | `templates/charts/comparison_columns.svg` | "Pick for 2-4 pricing/service tier cards in side-by-side columns (marketing layout). Skip for dense feature comparison (use comparison_table)." | Workflow vs Agent vs Multi-Agent three-mode comparison |
| P06 | numbered_steps | `templates/charts/numbered_steps.svg` | "Pick for 3-6 horizontal sequential steps with numeric emphasis — how-it-works section, getting-started guide, methodology overview, implementation phases. Skip if steps need connector arrows (use process_flow) or named output artifacts (use pipeline_with_stages)." | Six-step tool orchestration |
| P07 | hub_spoke | `templates/charts/hub_spoke.svg` | "Pick for 1 core capability + 4-8 surrounding capabilities (platform/ecosystem); each spoke = title or title + 1-2 line description. Skip if center is a system containing parts with their own descriptions (use module_composition), or surroundings exert inward pressure on the center (use hub_inward_arrows)." | Context engineering — 1 core + 6 capabilities |
| P08 | kpi_cards | `templates/charts/kpi_cards.svg` | "Pick for 4-8 standalone numeric metrics shown as overview cards (2x2 or 1x4) — exec summary opener, dashboard headline, quarterly recap, results-at-a-glance. Skip if metrics have target baselines (use bullet_chart) or single hero number (use gauge_chart)." | 4 KPI cards (Accuracy/Latency/Cost/Reliability) |
| P09 | line_chart | `templates/charts/line_chart.svg` | "Pick for 1-3 time-series on a continuous axis showing direction. Skip if cumulative volume matters (use area_chart) or different units (use dual_axis_line_chart)." | 12-week post-launch accuracy + cost dual-line trend |
| P10 | quadrant_text_bullets | `templates/charts/quadrant_text_bullets.svg` | "Pick for any 2×2 framework where each quadrant holds a titled bullet list — SWOT (Strengths/Weaknesses/Opportunities/Threats, internal-external × helpful-harmful), Ansoff (Existing/New Markets × Existing/New Products), or any named two-axis matrix with text content. Skip for items plotted as points (use matrix_2x2) or bubble-sized portfolios (use quadrant_bubble_scatter)." | Four failure-mode quadrants (tool errors / infinite loops / hallucination / runaway costs) |
| P11 | roadmap_vertical | `templates/charts/roadmap_vertical.svg` | "Pick for 4-8 milestones on a vertical timeline with status indicators. Skip for horizontal time emphasis (use timeline) or tasks with durations (use gantt_chart)." | Four-stage rollout roadmap |

**Runners-up considered** (3 entries minimum):

- `pyramid_chart` | rejected for P04: the Agent architecture needs horizontal multi-layer × multiple module cards per layer; pyramid is vertical single-element layering and cannot carry a 2-3 module description structure per layer
- `icon_grid` | rejected for P03: each of the three pain points needs title + 2-3 lines of bullet description; icon_grid only suits title + short subhead, not enough depth
- `mind_map` | rejected for P07: context engineering is a focused fixed structure of 1 core + 6 capabilities; hub_spoke is more symmetric and steady than mind_map (which leans toward brainstorming / asymmetric fan shapes)

---

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Layout pattern | Acquire Via | Status | Reference | text_policy | page_role |
| -------- | --------- | ----- | ------- | ---- | -------------- | ----------- | ------ | --------- | ----------- | --------- |
| 01_cover_aurora.jpg | 1280×720 | 1.78 | Cover flowing-light main background | Background | #1 full-bleed background with floating title + #29 two-stop scrim + #28 radial gradient vignette | ai | Pending | Deep space backdrop, drifting frosted glass shards in soft orbit, neon blue-purple-cyan light beams streaming horizontally, calm center band reserved for title overlay, no figures or text | none | hero_page |
| 02_hero_transition.jpg | 1280×720 | 1.78 | "Demo → Production" transition atmosphere | Background | #12 faded image as backdrop with oversized overlay text + #28 radial vignette + #30 flat semi-transparent overlay | ai | Pending | Wide cinematic horizon: a glowing data city rising from violet mist, distant translucent towers and floating glass platforms, sense of crossing from small workshop to large infrastructure, low-contrast central area for hero title | none | hero_page |
| 04_agent_topology.jpg | 1280×720 | 1.78 | Agent topology neural-network background | Background | #44 background image + native network/architecture diagram + #28 radial vignette + #30 flat overlay | ai | Pending | Abstract agent topology background: glowing neural mesh with constellation nodes connected by thin luminous filaments, soft depth-of-field, frosted glass tiles floating quietly, dark deep-space field with low-contrast working zone, no labels or text | none | local |
| 06_pipeline_flow.jpg | 1280×720 | 1.78 | Tool-invocation flowing-light pipeline | Background | #39 background image + flow nodes drawn over the scene + #30 flat overlay + #21 rounded rectangle crop | ai | Pending | Translucent data pipelines flowing horizontally behind frosted glass, glowing liquid light traveling through tubes, scattered floating cubes catching reflections, low-detail center band, dark cosmic backdrop | none | local |
| 07_context_sphere.jpg | 1280×720 | 1.78 | Context knowledge sphere / RAG metaphor | Background | #42 background image + glassmorphism UI panels + #28 radial vignette + #30 overlay | ai | Pending | Large luminous sphere of light filaments suspended in deep space, fine threads of information radiating outward, smaller glass shards in orbit, slight chromatic aberration, calm dark surrounding for overlay panels | none | local |
| 08_dashboard_bokeh.jpg | 1280×720 | 1.78 | Defocused dashboard bokeh | Background | #40 background image + floating KPI metric cards + #34 gaussian blur backdrop baked-in + #30 overlay | ai | Pending | Out-of-focus dashboard scene: rows of soft neon bokeh circles in blue, purple, cyan against deep-space dark, hint of translucent interface panels in the distance, no readable text or numbers | none | local |
| 10_failure_glow.jpg | 1280×720 | 1.78 | Failure-mode warning atmosphere | Background | #12 faded image as backdrop with oversized overlay text + #31 color-tinted overlay + #28 radial vignette | ai | Pending | Dark moody field washed with neon pink and violet, fractured glass shards scattered with subtle distortion, faint warning halos, deep-space backdrop, calm working zone in the center | none | local |
| 12_cta_horizon.jpg | 1280×720 | 1.78 | CTA closing distant horizon | Background | #1 full-bleed background with floating title + #66 image fading into solid background + #29 two-stop scrim | ai | Pending | Distant glowing horizon at dawn of the data era, floating glass platforms drifting toward the light, soft particulate atmosphere, deep navy field grading into warm blue-purple toward horizon, no figures or text | none | hero_page |

---

## X. Speaker Notes Requirements

One file per page, saved to `notes/`:

- **Filename**: match SVG name (e.g., `01_cover.md`)
- **Total duration**: 12-15 minutes
- **Style**: conversational + tech sharing
- **Purpose**: inform + persuade (convince decision-makers to put Agent engineering on the agenda)

---

## XI. Technical Constraints Reminder

### SVG Generation Must Follow:

1. viewBox: `0 0 1280 720`
2. Background uses `<rect>` elements
3. Text wrapping uses `<tspan>` (`<foreignObject>` FORBIDDEN)
4. Transparency defaults to `fill-opacity` / `stroke-opacity`; `rgba()` remains converter-compatible
5. FORBIDDEN: `mask`, `<style>`, `class`, `foreignObject`, `textPath`, `animate*`, `script`
6. Text characters: raw Unicode (`—`, `→`, `©`, NBSP); HTML named entities FORBIDDEN; XML reserved chars escape as `&amp; &lt; &gt; &quot; &apos;`
7. `clipPath` only applicable to `<image>` (rounded crops etc.)
8. Prefer opacity on each child; `<g opacity>` remains converter-compatible with an approximate-fidelity warning

### Glassmorphism implementation specifics

- Glass panel: `<rect fill="url(#glassPanel)" stroke="#FFFFFF" stroke-opacity="0.18" stroke-width="1" rx="16"/>`
- Glass stroke highlight line: `<rect ... fill="url(#glassEdge)" height="1"/>` placed on the panel's top edge
- `<feGaussianBlur>` is not allowed for frosted-glass blur (unstable in PPT export) — atmosphere is carried by AI images
- Flowing neon effects are simulated with translucent overlays `<rect fill="primary" fill-opacity="0.15-0.25"/>`
- Shadows, if needed, use `<feDropShadow>` only on decorative elements, not on main structure

### PPT Compatibility Rules

- Prefer descendant opacity; `<g opacity="...">` remains converter-compatible with an approximate-fidelity warning
- Image transparency via an overlay mask layer
- Inline styles only; no external CSS / `@font-face`
