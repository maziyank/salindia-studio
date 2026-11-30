# global_ai_capital_2026 - Design Spec

## I. Project Information

| Item | Value |
| ---- | ----- |
| **Project Name** | global_ai_capital_2026 |
| **Canvas Format** | PPT 16:9 (1280×720) |
| **Page Count** | 18 |
| **Design Style** | B) General Consulting + Bloomberg/Economist news infographic style |
| **Target Audience** | Tech/finance industry researchers, AI practitioners, venture capital circles, media editors |
| **Use Case** | Industry insight sharing / investment briefings / media analysis columns |
| **Created Date** | 2026-05-16 |

---

## II. Canvas Specification

| Property | Value |
| -------- | ----- |
| **Format** | PPT 16:9 |
| **Dimensions** | 1280×720 |
| **viewBox** | `0 0 1280 720` |
| **Margins** | Left/right 60px / top/bottom 50px |
| **Content Area** | 1160×620 (header 80 + body 560 + footer 30) |

---

## III. Visual Theme

### Theme Style

- **Style**: B) General Consulting + Bloomberg/Economist news infographic style
- **Theme**: Dark theme
- **Tone**: Calm, restrained, publication-grade, data-driven; not keynote punch but the contemplative feel of a long financial read at night

### Color Scheme

| Role | HEX | Purpose |
| ---- | --- | ------- |
| **Background** | `#0E1116` | Deep graphite black (not pure black) |
| **Secondary bg** | `#1A1F26` | Card / section base color |
| **Primary** | `#E8E6E1` | Newspaper warm white — main text, titles |
| **Accent** | `#E63946` | Financial red — risk, alerts, key numbers |
| **Secondary accent** | `#F4A261` | Amber gold — secondary emphasis (China / second-tier companies) |
| **Body** | `#C9C5BE` | Warm gray-white — body copy |
| **Secondary text** | `#8A857E` | Annotations / footer |
| **Tertiary text** | `#5C5852` | Very light info / source lines |
| **Border** | `#2A2F36` | Very thin dividers |
| **Success** | `#52B788` | Positive trend (green up) |
| **Warning** | `#E63946` | Reuses accent |

### AI Image Strategy

- **Image Rendering**: editorial
- **Image Palette**: dark-cinematic

### Gradient Scheme

```xml
<linearGradient id="scrim_v" x1="0%" y1="0%" x2="0%" y2="100%">
  <stop offset="0%" stop-color="#0E1116" stop-opacity="0.3"/>
  <stop offset="100%" stop-color="#0E1116" stop-opacity="0.92"/>
</linearGradient>

<linearGradient id="accentLine" x1="0%" y1="0%" x2="100%" y2="0%">
  <stop offset="0%" stop-color="#E63946" stop-opacity="1"/>
  <stop offset="100%" stop-color="#E63946" stop-opacity="0"/>
</linearGradient>
```

---

## IV. Typography System

**Typography direction**: Newspaper editorial school — Western serif Cambria carries titles and large hero numbers, Chinese uses Microsoft YaHei, body Latin uses Arial for numeric precision

| Role | Chinese | English | Fallback tail |
| ---- | ------- | ------- | ------------- |
| **Title** | `"Microsoft YaHei"` | `Cambria` | `serif` |
| **Body** | `"Microsoft YaHei", "PingFang SC"` | `Arial` | `sans-serif` |
| **Emphasis** | `"Microsoft YaHei"` | `Georgia` | `serif` |
| **Code** | — | `Consolas, "Courier New"` | `monospace` |

**Per-role font stacks**:

- Title: `Cambria, "Microsoft YaHei", serif`
- Body: `"Microsoft YaHei", "PingFang SC", Arial, sans-serif`
- Emphasis: `Georgia, "Microsoft YaHei", serif`
- Code: `Consolas, "Courier New", monospace`

### Font Size Hierarchy

**Baseline**: Body font size = **16px** (chart-heavy, high density)

| Purpose | Ratio to body | Px @ 16 | Weight |
| ------- | ------------- | ------- | ------ |
| Cover title (hero headline) | 4-5x | 64-80px | Bold |
| Chapter / section opener | 2.5-3x | 40-48px | Bold |
| Page title | 1.5-2x | 24-32px | Bold |
| Hero number (big numerals) | 4-6x | 64-96px | Bold (Cambria) |
| Subtitle | 1.2-1.5x | 19-24px | SemiBold |
| **Body content** | **1x** | **16px** | Regular |
| Annotation / caption | 0.7-0.85x | 11-14px | Regular |
| Page number / footnote | 0.6-0.7x | 10-11px | Regular |

---

## V. Layout Principles

### Page Structure

- **Header area**: top 50px — chapter number + chapter name (left-aligned, 11px tertiary) + very thin divider
- **Content area**: middle 560px — main visualization / hero number / chart
- **Footer area**: bottom 30px — page number + Sources footnote + very thin top divider

### Layout Pattern Library

> Dominant layouts in this deck: **Asymmetric split (3:7 chart vs. annotation) / Single column centered (cover / chapter) / Three-column (KPI cards) / Top-bottom split (chart with hero band + footnote) / Full-bleed + floating text (3 atmospheric-image chapter pages)**. Z-pattern and Matrix grid appear on the quadrant_text_bullets page.

### Spacing Specification

**Universal**:

| Element | Range | This Deck |
| ------- | ----- | --------- |
| Safe margin | 40-60px | 60px |
| Content block gap | 24-40px | 28px |
| Icon-text gap | 8-16px | 10px |

**Card-based**:

| Element | Range | This Deck |
| ------- | ----- | --------- |
| Card gap | 20-32px | 24px |
| Card padding | 20-32px | 22px |
| Card border radius | 8-16px | 6px (restrained, not chubby) |

**Non-card** (breathing pages / atmospheric backdrops):
- Line-height: 1.5× body
- Full-bleed text uses the `scrim_v` gradient for legibility
- No forced column-width alignment; free inset like a newspaper lead

---

## VI. Icon Usage Specification

### Source

- **Library**: `tabler-outline` (stroke 1.5)
- **Brand-logo library**: `simple-icons` (for OpenAI / Anthropic / xAI / Nvidia / Google / Microsoft / Amazon / Meta / Oracle / SoftBank and other logo marks)
- **Usage**: `<use data-icon="library/icon-name" .../>`

### Recommended Icon List

| Purpose | Icon Path | Page |
| ------- | --------- | ---- |
| Trending up (capital inflow) | `tabler-outline/trending-up` | P04, P05, P11 |
| Currency dollar (valuation) | `tabler-outline/currency-dollar` | P04, P06, P09 |
| Building (company) | `tabler-outline/building` | P06, P09 |
| Chart bar (data) | `tabler-outline/chart-bar` | P05, P15 |
| Server (infrastructure) | `tabler-outline/server` | P14, P15 |
| Bolt (power) | `tabler-outline/bolt` | P05, P14 |
| Alert triangle (risk) | `tabler-outline/alert-triangle` | P15, P16, P17 |
| Globe (global) | `tabler-outline/globe` | P04, P09 |
| Cpu (chip) | `tabler-outline/cpu` | P12, P13 |
| Trending down (decline) | `tabler-outline/trending-down` | P15, P16 |
| Arrow right (flow) | `tabler-outline/arrow-right` | P12, P14 |
| Bookmark (chapter marker) | `tabler-outline/bookmark` | Chapter pages |
| OpenAI brand | `simple-icons/openai` | P06, P08, P14 |
| Anthropic | `simple-icons/anthropic` | P06 |
| Nvidia | `simple-icons/nvidia` | P12, P13 |
| Google | `simple-icons/google` | P05, P06 |
| Microsoft | `simple-icons/microsoft` | P05 |
| Amazon | `simple-icons/amazon` | P05 |
| Meta | `simple-icons/meta` | P05 |
| Oracle | `simple-icons/oracle` | P14 |
| SoftBank | `simple-icons/softbank` | P14 |

---

## VII. Visualization Reference List

Catalog read: 71 templates

| Page | Template | Path | Summary-quote (verbatim) | Usage |
| ---- | -------- | ---- | ------------------------ | ----- |
| P04 | kpi_cards | `templates/charts/kpi_cards.svg` | "Pick for 4-8 standalone numeric metrics shown as overview cards (2x2 or 1x4) — exec summary opener, " | Four key Q1 VC KPIs (total VC / AI share / three mega-deals / concentration) |
| P05 | bar_chart | `templates/charts/bar_chart.svg` | "Pick for single-series category value comparison, 3-8 categories. Skip for >12 long-label items (use" | Capex comparison of Amazon / Microsoft / Google / Meta |
| P07 | dumbbell_chart | `templates/charts/dumbbell_chart.svg` | "Pick for before-vs-after or two-state difference across 5-10 items. Skip for single snapshot (use ba" | OpenAI/Anthropic/xAI valuation before vs. after (start of year vs. Q2) |
| P08 | bubble_chart | `templates/charts/bubble_chart.svg` | "Pick for 3-axis data (x position, y position, size). Skip for plain x-y correlation (use scatter_cha" | Big three scatter: valuation × ARR × number of investors |
| P09 | donut_chart | `templates/charts/donut_chart.svg` | "Pick for 3-6 part proportions where a center KPI/total deserves emphasis. Skip if no center value to" | OpenAI $122B investor composition (Amazon/Nvidia/SoftBank/MSFT/others) |
| P10 | horizontal_bar_chart | `templates/charts/horizontal_bar_chart.svg` | "Pick for ranking 5-12 items, especially with long labels. Skip if <=8 short-label items (use bar_cha" | China camp valuation ranking of 5 companies (DeepSeek/Zhipu/MiniMax/Moonshot/StepFun) |
| P11 | comparison_table | `templates/charts/comparison_table.svg` | "Pick for 2-4 plans/products compared across many feature rows (dense matrix). Skip for pricing-tier " | US vs. China AI capital paths, dual-track comparison (private fund size/IPO/government/peak valuation/exit route) |
| P12 | sankey_chart | `templates/charts/sankey_chart.svg` | "Pick for 3-stage flow with magnitude (sources -> nodes -> sinks). Skip for simple linear conversion " | Nvidia closed loop: equity investment → AI companies → chip purchasing flowing back |
| P13 | pareto_chart | `templates/charts/pareto_chart.svg` | "Pick for 80/20 contribution: descending bars + cumulative line. Skip if cumulative line is not t" | Nvidia customer concentration: 85% from 6 companies |
| P14 | hub_spoke | `templates/charts/hub_spoke.svg` | "Pick for 1 core capability + 4-8 surrounding capabilities (platform/ecosystem); each spoke = title o" | Stargate project hub + 7 data-center sites |
| P16 | dual_axis_line_chart | `templates/charts/dual_axis_line_chart.svg` | "Pick when 2 metrics with different units/scales must be compared over time. Skip if both metrics sha" | 2020-2026 Capex (left axis $B) vs. Enterprise AI Revenue (right axis $B) scissors gap |
| P17 | quadrant_text_bullets | `templates/charts/quadrant_text_bullets.svg` | "Pick for any 2×2 framework where each quadrant holds a titled bullet list — SWOT (Strengths/Weakness" | Four risk quadrants: capital divide / enterprise ROI / customer concentration / financing structure |

**Runners-up considered**:

- `donut_chart` | rejected for P04: KPI cards better present 4 independent metrics side by side; donut emphasizes proportional splits rather than reading individual values
- `stacked_bar_chart` | rejected for P05: a single metric (capex amount) comparison with no internal grouping structure
- `grouped_bar_chart` | rejected for P07: dumbbell better tells the "two-state difference" story; grouped bar suits multi-category YoY
- `treemap_chart` | rejected for P09: OpenAI investors are only 5-6 independent shares, and donut can show the total $122B at the center, while treemap emphasizes hierarchy
- `radar_chart` | rejected for P10: a single-metric (valuation) ranking of 5 companies; radar suits multi-dimensional capability
- `hub_inward_arrows` | rejected for P12: only sankey can express "amount flow"; hub_inward only gives direction with no magnitude
- `bar_chart` | rejected for P13: pareto shows both individual contribution + cumulative share, while bar only shows the former
- `process_flow` | rejected for P14: hub_spoke expresses the "one hub + multiple peripheral sites" Stargate topology; process_flow implies linearity

---

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Layout pattern | Acquire Via | Status | Reference | text_policy | page_role |
| -------- | --------- | ----- | ------- | ---- | -------------- | ----------- | ------ | --------- | ----------- | --------- |
| cover_atmosphere.jpg | 1280×720 | 1.78 | Cover atmospheric backdrop | Background | #1 full-bleed background with floating title + #29 two-stop scrim | ai | Pending | Abstract nighttime aerial of a vast data-center campus, faint server-rack lights forming a constellation pattern; quiet wide-angle composition with reserved dark sky for title overlay; sense of capital flowing through silent infrastructure | none | hero_page |
| nvidia_circular.jpg | 1280×720 | 1.78 | Part V Nvidia closed-loop chapter anchor | Background | #1 full-bleed background with floating title + #29 two-stop scrim | ai | Pending | Abstract macro shot of a circular wafer-like geometry with subtle red glow at the rim suggesting circulation; central dark void reserved for chapter title; metallic finish but no recognizable logos | none | hero_page |
| bubble_tension.jpg | 1280×720 | 1.78 | Part VI bubble thesis chapter anchor | Background | #1 full-bleed background with floating title + #29 two-stop scrim | ai | Pending | Abstract atmospheric image of a single iridescent soap-bubble suspended in deep dark space, surface tension catching a faint warning-red highlight; quiet composition with negative space; sense of fragile inflation | none | hero_page |

---

## X. Speaker Notes Requirements

- File naming: same as the SVG (`01_cover.svg` → `notes/01_cover.md`)
- 100-150 characters per page, in an editorial-lead voice — neither salesy nor instructional
- Whole-deck target duration: 15-20 minutes

---

## XI. Technical Constraints Reminder

### SVG Generation Must Follow:

1. viewBox: `0 0 1280 720`
2. Background uses `<rect>`
3. Text wrap uses `<tspan>`
4. Transparency uses `fill-opacity` / `stroke-opacity`
5. FORBIDDEN: `mask`, `<style>`, `class`, `foreignObject`, `textPath`, `animate*`, `script`, custom `<symbol>`+`<use>`
   - Transparency defaults to explicit alpha attributes; `rgba()` and `<g opacity>` remain converter-compatible, with group opacity carrying an approximate-fidelity warning.
6. HTML named entities forbidden; write raw Unicode
7. `marker-start` / `marker-end` only `<marker>` in `<defs>` with orient="auto"
8. `clipPath` only applies to `<image>`, and with a single shape child

### PPT Compatibility:

- Inline styles only
- Set opacity separately for each element
- End every font stack with a preinstalled font
