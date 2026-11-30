# LoRA: Low-Rank Adaptation of Large Language Models - Design Spec

> Paper-explainer presentation · Source document: Hu et al., 2021, Microsoft (arXiv:2106.09685v2). The design narrative is in this document; the machine-readable execution contract is in `spec_lock.md` (spec_lock wins on conflict).

## I. Project Information

| Item | Value |
| ---- | ----- |
| **Project Name** | lora_hu_2021 |
| **Canvas Format** | PPT 16:9 (1280×720) |
| **Page Count** | 15 |
| **Design Style** | B) General Consulting (data clarity first) + Academic technical minimalism |
| **Target Audience** | ML researchers / engineers; paper sharing sessions, group meetings, technical defenses |
| **Use Case** | Chinese-language explanation of an English paper (terminology kept in English) |
| **Created Date** | 2026-05-23 |

---

## II. Canvas Specification

| Property | Value |
| -------- | ----- |
| **Format** | PPT 16:9 |
| **Dimensions** | 1280×720 |
| **viewBox** | `0 0 1280 720` |
| **Margins** | Left/right 64px, top/bottom 56px |
| **Content Area** | 1152×608 (safe zone) |

---

## III. Visual Theme

### Theme Style

- **Style**: Academic technical minimalism — blueprint-like structure, restrained whitespace, data and formulas speak
- **Theme**: Light theme (white base)
- **Tone**: Rigorous, credible, engineered, analytical

### Color Scheme

| Role | HEX | Purpose |
| ---- | --- | ------- |
| **Background** | `#FFFFFF` | Page base |
| **Secondary bg** | `#F4F7FA` | Card / block backgrounds |
| **Primary** | `#1B3A5C` | Deep academic blue — titles, structural lines, chart axes, icons |
| **Accent** | `#E8743B` | Warm orange — key numbers (10000×, zero latency), highlights, LoRA branch |
| **Secondary accent** | `#3E7CB1` | Mid blue — secondary data series, supporting structure |
| **Body text** | `#1D2733` | Main body text |
| **Secondary text** | `#5B6776` | Annotations, subtitles |
| **Tertiary text** | `#8A94A1` | Footnotes, page numbers |
| **Border/divider** | `#D8DEE6` | Card edges, dividers |
| **Success** | `#2E7D32` | Better-than-baseline indicator (LoRA wins) |
| **Warning** | `#C62828` | Cost / drawback indicator (full fine-tuning overhead, added latency) |

**Color rules**: 60-30-10 (white 60% / deep blue 30% / warm orange ≤10%); body contrast ≥ 4.5:1; ≤ 4 colors per page.

### AI Image Strategy

- **Image Rendering**: blueprint
- **Image Palette**: cool-corporate

> blueprint × cool-corporate is ✓✓ in the compatibility matrix. All deck AI images share this rendering and palette; `text_policy: embedded`, images may contain text (terms in English, notes may be in Chinese), validate output after generation. HEX is the source of truth; the palette only dictates the 60-30-10 usage.

### Gradient Scheme

```xml
<linearGradient id="titleGradient" x1="0%" y1="0%" x2="100%" y2="0%">
  <stop offset="0%" stop-color="#1B3A5C"/>
  <stop offset="100%" stop-color="#3E7CB1"/>
</linearGradient>
<radialGradient id="bgDecor" cx="85%" cy="15%" r="55%">
  <stop offset="0%" stop-color="#1B3A5C" stop-opacity="0.06"/>
  <stop offset="100%" stop-color="#1B3A5C" stop-opacity="0"/>
</radialGradient>
```

---

## IV. Typography System

### Font Plan

**Typography direction**: Uniform sans-serif (the technical-paper slides convention); code / dimension symbols use monospace.

| Role | Chinese | English | Fallback tail |
| ---- | ------- | ------- | ------------- |
| **Title** | `"Microsoft YaHei"` | `Arial` | `sans-serif` |
| **Body** | `"Microsoft YaHei"` | `Arial` | `sans-serif` |
| **Emphasis** | `"Microsoft YaHei"` | `Arial` | `sans-serif` (weight contrast, not a font switch) |
| **Code** | — | `Consolas, "Courier New"` | `monospace` |

**Per-role font stacks**:

- Title: `"Microsoft YaHei", Arial, sans-serif`
- Body: `"Microsoft YaHei", Arial, sans-serif`
- Emphasis: same as Body (contrast via font-weight 700/900)
- Code: `Consolas, "Courier New", monospace`

### Font Size Hierarchy

**Baseline**: Body = 18px (dense — data tables + formulas + multi-point content).

| Purpose | Ratio | px | Weight |
| ------- | ----- | -- | ------ |
| Cover title | 3.3x | 60 | Heavy |
| Hero number (10000× etc.) | 3.1x | 56 | Heavy |
| Page title | 1.8x | 32 | Bold |
| Subtitle | 1.3x | 24 | SemiBold |
| **Body** | **1x** | **18** | Regular |
| Annotation / caption | 0.78x | 14 | Regular |
| Chart annotation | 0.72x | 13 | Regular |
| Page number / footnote | 0.61x | 11 | Regular |

---

## V. Layout Principles

### Page Structure

- **Header area**: ~96px tall — header title + thin color bar + page index
- **Content area**: ~520px tall — main content (charts / diagrams / formulas / cards)
- **Footer area**: ~40px tall — source citation (LoRA, Hu et al. 2021) + page number

### Layout Pattern Library (combined by information weight)

Used per page: single column centered (cover/conclusion), asymmetric columns (diagram vs. key points), three/four column cards (advantages/KPIs), image-as-canvas + native overlay (method diagram), negative-space-driven (breathing concept pages). Not every page is made into the same card grid.

### Spacing Specification

**Universal**: safe margin 64px; content block gap 28px; icon-text gap 10px.
**Card-based**: card gap 24px; card padding 24px; corner radius 12px; four-column card width ~264px.
**Non-card (breathing)**: line-height 1.5×; zoning by whitespace and dividers.

---

## VI. Icon Usage Specification

### Source

- Library: `tabler-outline` (linear, light, tech on-screen), `stroke_width: 2`, no other libraries mixed within the deck.
- Usage: `<use data-icon="tabler-outline/<name>" stroke-width="2" .../>`

### Recommended Icon List

| Purpose | Icon Path | Page |
| ------- | --------- | ---- |
| Frozen weights | `tabler-outline/snowflake` / `tabler-outline/lock` | P03/P06 |
| Deployment cost | `tabler-outline/building-bank` / `tabler-outline/server-2` | P03 |
| Limitation warning | `tabler-outline/alert-triangle` | P04 |
| Low-rank insight | `tabler-outline/bulb` / `tabler-outline/layers-subtract` | P05 |
| Method / formula | `tabler-outline/math-function` / `tabler-outline/transform` | P06/P07 |
| Branch A/B | `tabler-outline/arrows-split` | P06 |
| Transformer structure | `tabler-outline/sitemap` / `tabler-outline/topology-star` | P08 |
| Shareable | `tabler-outline/share-2` / `tabler-outline/git-branch` | P09 |
| Efficient training | `tabler-outline/bolt` | P09 |
| Zero inference latency | `tabler-outline/gauge` | P09/P10 |
| Orthogonally stackable | `tabler-outline/puzzle` | P09 |
| Experiments | `tabler-outline/flask` / `tabler-outline/database` | P11 |
| Results | `tabler-outline/chart-bar` | P10/P12 |
| Meets / beats | `tabler-outline/circle-check` | P12/P13 |
| Conclusion | `tabler-outline/target` | P15 |

---

## VII. Visualization Reference List

Catalog read: 71 templates

| Page | Template | Path | Summary-quote (verbatim from `charts_index.json`) | Usage |
| ---- | -------- | ---- | ------------------------------------------------- | ----- |
| P02 | agenda_list | `templates/charts/agenda_list.svg` | "Pick for table of contents, meeting agendas, or presentation roadmap — numbered items + brief description + duration / owner per row." | Presentation roadmap (6 sections) |
| P04 | vertical_list | `templates/charts/vertical_list.svg` | "Pick for 3-6 numbered key points each with a short description — design principles, core tenets, action items, key takeaways, recommendations, executive summary points." | 3 limitations of existing methods |
| P09 | icon_grid | `templates/charts/icon_grid.svg` | "Pick for 4-9 parallel features/capabilities/services as icon cards — feature grid, service lineup, benefits matrix, brand values, product highlights." | LoRA's four key advantages |
| P10 | grouped_bar_chart | `templates/charts/grouped_bar_chart.svg` | "Pick for 2-4 series side-by-side across the same categories (e.g. YoY/QoQ)." | Inference latency increase by method |
| P11 | basic_table | `templates/charts/basic_table.svg` | "Pick for plain tabular text/number grid, 3-8 columns." | Model × benchmark × task experiment matrix |
| P12 | consulting_table | `templates/charts/consulting_table.svg` | "Pick for high-density tables with embedded micro bar visuals (consulting/financial reports)." | GLUE results (parameter count + Avg micro bar) |
| P13 | kpi_cards | `templates/charts/kpi_cards.svg` | "Pick for 4-8 standalone numeric metrics shown as overview cards (2x2 or 1x4) — exec summary opener, dashboard headline, quarterly recap, results-at-a-glance." | GPT-3 175B four key metrics |
| P14 | basic_table | `templates/charts/basic_table.svg` | "Pick for plain tabular text/number grid, 3-8 columns." | Adapted weights (Table 5) + optimal rank (Table 6) |
| P15 | vertical_list | `templates/charts/vertical_list.svg` | "Pick for 3-6 numbered key points each with a short description — design principles, core tenets, action items, key takeaways, recommendations, executive summary points." | Conclusion takeaways |

**Runners-up considered**:

- `numbered_steps` | rejected for P02: the presentation TOC is parallel sections rather than sequential steps, and agenda_list's built-in duration/section columns fit better.
- `pros_cons_chart` | rejected for P04: the limitations of existing methods are a "single-sided list of drawbacks (latency / sequence length / quality-efficiency tradeoff)", not a left-right symmetric pros vs cons.
- `bar_chart` | rejected for P10: latency compares two variants, AdapterL / AdapterH, × sequence scenarios, i.e. multiple series side-by-side; grouped_bar is more accurate.
- `comparison_table` | rejected for P12: for GLUE we want the Avg micro bar to reinforce "fewer params, higher score"; consulting_table's embedded micro-bar beats a plain text comparison table.
- `gauge_chart` | rejected for P13: GPT-3 has multiple metrics (param ratio / VRAM / throughput / accuracy), not a single hero metric, so kpi_cards fits.

---

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Layout pattern | Acquire Via | Status | Reference | text_policy | page_role |
| -------- | --------- | ----- | ------- | ---- | -------------- | ----------- | ------ | --------- | ----------- | --------- |
| cover_hero.jpg | 1280x720 | 1.78 | Cover key visual (Slide 01) | Illustration | #1 full-bleed background with floating title + #29 two-stop scrim | ai | Pending | A frozen matrix of large pretrained weights locked in place, with a trainable branch injected via a bypass made of two slim low-rank matrices (down-projection A, up-projection B) whose lines converge at the output; blueprint schematic, leaving a quiet zone at the bottom for the SVG title | embedded | hero_page |
| cost_explosion.jpg | 860x720 | 1.19 | Full fine-tuning deployment cost (Slide 03) | Diagram | #4 right image bleeding off the canvas edge + #32 multi-stop scrim with hue shift | ai | Pending | The same 175B giant model replicated in full into multiple heavy server racks, one per downstream task, emphasizing the high storage/deployment cost of "a full-parameter copy per task" | embedded | local |
| lowrank_insight.jpg | 1280x720 | 1.78 | Low-rank intrinsic dimension insight (Slide 05) | Illustration | #19 image floating in whitespace with thin frame and caption + #21 rounded rectangle crop | ai | Pending | A high-dimensional weight-update cloud collapsing onto a thin low-dimensional subspace sheet, with a few principal directions carrying most of the information; conceptual schematic, ample whitespace | embedded | local |
| reparam_diagram_cropped.jpg | 1280x531 | 2.41 | LoRA reparameterization diagram (Slide 06) | Diagram | #44 background image + native network/architecture diagram + #41 measurement lines and module tags (engineering overlay) | ai | Pending | Input x enters both the frozen pretrained weights W and a parallel low-rank bypass: first through down-projection matrix A to the rank-r bottleneck, then through up-projection matrix B, and the two outputs are summed to h; clear arrows, bottleneck dimension r labeled | embedded | local |
| attention_apply.jpg | 530x580 | 0.91 | Applied to Transformer attention (Slide 08) | Diagram | #2 left-third image + right text body + #21 rounded rectangle crop | ai | Pending | A Transformer self-attention module with four projection matrices Wq/Wk/Wv/Wo, where Wq and Wv each carry a highlighted low-rank LoRA bypass, and the MLP module is marked frozen; blueprint structure | embedded | local |
| subspace_heatmap.jpg | 1024x1024 | 1.0 | Subspace similarity heatmap (Slide 14) | Diagram | #3 right-third image + left text body + #21 rounded rectangle crop | ai | Pending | A square heatmap: normalized subspace similarity at row i, column j, with high intensity near the top-left corner (top singular directions) and the rest fading fast, crisp grid cells, blue-orange intensity scale | embedded | local |
| formula_001.png | 688x44 | 15.64 | Forward pass formula (Slide 06) | Latex Formula | formula-block | formula | Rendered | `h = W_0 x + \Delta W x = W_0 x + B A x` — forward pass modified by LoRA | | |
| formula_002.png | 1280x55 | 23.27 | Low-rank decomposition and constraints (Slide 06) | Latex Formula | formula-block | formula | Rendered | `W_0 + \Delta W = W_0 + BA, B∈R^{d×r}, A∈R^{r×k}, r≪min(d,k)` — low-rank decomposition | | |
| formula_003.png | 220x91 | 2.42 | Scaling factor (Slide 07) | Latex Formula | formula-block | formula | Rendered | `\Delta W x · α/r` — scaling of ΔWx | | |
| formula_004.png | 604x60 | 10.07 | Trainable parameter count (Slide 08) | Latex Formula | formula-block | formula | Rendered | `|Θ| = 2 × L_LoRA × d_model × r` — LoRA trainable parameter count | | |

> In-image text is judged by "needs to be editable" (baked raster → validate after generation); P06 uses image-as-canvas (#44) to satisfy the image-as-canvas coverage requirement — exact formulas and rewritable labels go through SVG overlays, while the image itself carries the structural atmosphere. All AI images share blueprint × cool-corporate; HEX is never written into the image as literal text.

---

## X. Speaker Notes Requirements

- One per page, stored in `notes/total.md` (main doc uses `#` heading lines, filenames match SVGs)
- Total duration: ~18-22 minutes; style: explanatory (conversational-professional); purpose: inform + instruct
- Spoken in Chinese, terminology kept in English

---

## XI. Technical Constraints Reminder

### SVG Generation Must Follow:
1. viewBox `0 0 1280 720`; background uses `<rect>`
2. Text wrapping uses `<tspan>`; `<foreignObject>` forbidden
3. Transparency defaults to `fill-opacity` / `stroke-opacity`; `rgba()` stays converter-compatible
4. Forbidden: `mask`, `<style>`, `class`, `foreignObject`, `textPath`, `animate*`, `script`
5. Characters are written as raw Unicode (`—`, `→`, `×`, `≪`); HTML entities forbidden; `& < >` escaped as `&amp; &lt; &gt;`
6. `clipPath` only for `<image>` (rounded crops etc.)

### PPT Compatibility Rules:
- Set opacity per child element by default; `<g opacity>` is convertible but triggers an approximate-fidelity warning
- Use an overlay mask layer for semi-transparent images
- Inline styles only; external CSS / `@font-face` forbidden
