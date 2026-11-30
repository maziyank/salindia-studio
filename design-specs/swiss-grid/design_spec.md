# swiss_grid_systems — Design Spec

> Human-readable design narrative for a Swiss International Typographic Style lecture deck. Machine-readable contract: `spec_lock.md`.

## I. Project Information

| Item | Value |
| ---- | ----- |
| **Project Name** | swiss_grid_systems |
| **Canvas Format** | PPT 16:9 (1280×720) |
| **Page Count** | 14 |
| **Design Style** | A) General Versatile + Swiss International Typographic Style / minimalist grid / Müller-Brockmann hommage |
| **Target Audience** | Designers / design students / cultural-institution event attendees |
| **Use Case** | ~25-minute small lecture on design history |
| **Created Date** | 2026-05-17 |

---

## II. Canvas Specification

| Property | Value |
| -------- | ----- |
| **Format** | PPT 16:9 |
| **Dimensions** | 1280×720 |
| **viewBox** | `0 0 1280 720` |
| **Margins** | left/right 64px, top/bottom 56px (4×16 module) |
| **Content Area** | 1152×608 (strict 4-column grid: column width 264px, gutter 32px) |

---

## III. Visual Theme

### Theme Style

- **Style**: Swiss International Typographic Style, pure white paper + black type + vermilion accents
- **Theme**: Light theme
- **Tone**: Restrained, rational, readable, poster impact; the grid is the skeleton, whitespace is the language

### Color Scheme

| Role | HEX | Purpose |
| ---- | --- | ------- |
| **Background** | `#FFFFFF` | Paper white base, mostly whitespace |
| **Secondary bg** | `#F4F4F4` | Very pale gray, only for distinguishing blocks on P10/P11 |
| **Primary** | `#1A1A1A` | Text, primary geometry, poster black |
| **Accent** | `#D9251D` | Swiss vermilion (accent / red circle / ruler) |
| **Secondary accent** | `#1A4FA0` | Print Klein blue (backup, section differentiation only) |
| **Body text** | `#1A1A1A` | Main body text |
| **Secondary text** | `#666666` | Annotations, subheads, years |
| **Tertiary text** | `#999999` | Page numbers, footer |
| **Border/divider** | `#E8E8E8` | Very pale grid lines / dividers |
| **Success** | `#1A4FA0` | (Backup; this deck needs no status colors, blue substitutes to avoid color pollution) |
| **Warning** | `#D9251D` | (Backup, shared with Accent) |

> 60-30-10 strictly enforced: white (≥60%) + black (~30%) + red (≤10%). Blue is backup only for section/category differentiation, appearing at most 1-2 times in the whole deck.

### AI Image Strategy

- **Image Rendering**: `minimalist-swiss`
- **Image Palette**: `mono-ink`

> Locked once, all three AI images follow it: paper white 60-70% + near-black 25-30% + vermilion <10%.

### Gradient Scheme

No gradients. One core tenet of Swiss minimalism is rejecting gradients and shadows; all color is solid blocks.

---

## IV. Typography System

**Typography direction**: A single family (Arial family, the Windows equivalent of Helvetica) builds hierarchy through weight + size. The core type grammar of Swiss International Style.

| Role | Chinese | English | Fallback tail |
| ---- | ------- | ------- | ------------- |
| **Title** | `"Microsoft YaHei"` | `"Arial Black"` | `sans-serif` |
| **Body** | `"Microsoft YaHei"` | `Arial` | `sans-serif` |
| **Emphasis** | `"Microsoft YaHei"` | `Arial` (weight 700) | `sans-serif` |
| **Code** | — | `Consolas, "Courier New"` | `monospace` |

**Per-role font stacks**:

- Title: `"Arial Black", "Microsoft YaHei", sans-serif`
- Body: `Arial, "Microsoft YaHei", sans-serif`
- Emphasis: `Arial, "Microsoft YaHei", sans-serif` (with `font-weight="700"`)
- Code: `Consolas, "Courier New", monospace`

### Font Size Hierarchy

**Baseline**: Body = **18px** (lecture info density medium-dense, true Swiss "dense yet clear")

| Purpose | Ratio to body | Example @ body=18 | Weight |
| ------- | ------------- | ----------------- | ------ |
| Cover title (hero headline) | 2.5-5x | 60-90px | Bold/Heavy |
| Chapter / section opener | 2-2.5x | 36-45px | Bold |
| Page title | 1.5-2x | 27-36px | Bold |
| Hero number | 1.5-2x | 27-36px | Bold |
| Subtitle | 1.2-1.5x | 22-27px | SemiBold |
| **Body** | **1x** | **18px** | Regular |
| Annotation / caption | 0.7-0.85x | 13-15px | Regular |
| Page number / footnote | 0.5-0.65x | 9-12px | Regular |

---

## V. Layout Principles

### Page Structure

- **Header area**: no title within the top 56px (Swiss style often sets the page number / section number flush-left at top, with the title pressed to the top edge of the content area)
- **Content area**: free placement within the 64px margins; multi-page layouts use the 4-column 264×608 grid
- **Footer area**: 32px tall at bottom, left side "page number / 14" right-aligned, center / right empty

### Layout Pattern Library

This deck mainly uses the following patterns:

| Pattern | Used in pages |
| ------- | ------------- |
| **Single column centered** | P14 Closing |
| **Asymmetric split (2:8 / 3:7)** | P02 Introduction / P09 Modular diagram |
| **Three/four column cards** | P05 Figures / P07 Typefaces / P11 Applications |
| **Matrix grid (2×2)** | P08 Four grid types |
| **Top-bottom split** | P03 Origins / P06 Biography / P12 Digital era |
| **Negative-space-driven** | P10 Whitespace as structure |
| **Full-bleed + floating text** | P01 Cover / P14 Closing |
| **Vertical list** | P04 Eight principles |
| **Icon-grid** | P13 Contemporary brands |

### Spacing Specification

**Universal**:

| Element | Range | This deck |
| ------- | ----- | --------- |
| Safe margin | 40-60px | **64px** (4×16 module) |
| Content block gap | 24-40px | **32px** |
| Icon-text gap | 8-16px | **12px** |

**Cards** (P05 / P07 / P11 / P13):

| Element | Range | This deck |
| ------- | ----- | --------- |
| Card gap | 20-32px | **32px** |
| Card padding | 20-32px | **24px** |
| Card border radius | 8-16px | **0** (Swiss minimalism strictly avoids rounding) |
| Three-column card width | 360-380px | **361px** (three columns merged in the 4-column grid) |

**Non-card containers** (P02 / P09 / P10 / P14):
- Line-height = 1.5 × body
- Full-width whitespace-driven; text blocks separated by large gaps, not dependent on divider lines

---

## VI. Icon Usage Specification

### Source

- **Generic library**: `tabler-outline` (stroke-width **1.5**) — used only for the occasional accent
- **Brand library**: `simple-icons` (only for the P13 contemporary brand wall)

> Swiss minimalism is inherently about removing decoration; most of this deck does not rely on icons to carry information; icons act only on P13 as brand identifiers. Other pages are built from pure type + geometry + whitespace.

### Recommended Icon List

| Purpose | Icon Path | Page |
| ------- | --------- | ---- |
| Quotation mark (optional) | `tabler-outline/blockquote` | P02 |
| Grid diagram | `tabler-outline/grid-3x3` | P08 (small mark) |
| Apple logo | `simple-icons/apple` | P13 |
| Google logo | `simple-icons/google` | P13 |
| Spotify logo | `simple-icons/spotify` | P13 |
| Airbnb logo | `simple-icons/airbnb` | P13 |
| IBM logo | `simple-icons/ibm` | P13 |
| Lufthansa logo | `simple-icons/lufthansa` | P13 |

---

## VII. Visualization Reference List

Catalog read: 71 templates

| Page | Template | Path | Summary-quote (verbatim) | Usage |
| ---- | -------- | ---- | ------------------------- | ----- |
| P03 | timeline | `templates/charts/timeline.svg` | "Pick for 3-8 milestone events on a horizontal time axis (no duration). Skip for tasks with start/end ranges (use gantt_chart) or vertical layout (use roadmap_vertical)." | Swiss style's twin-source dated milestones (1896 Akzidenz / 1908 Basel / 1918 Keller / 1936 JMB / 1957 Helvetica) |
| P04 | vertical_list | `templates/charts/vertical_list.svg` | "Pick for 3-6 numbered key points each with a short description — design principles, core tenets, action items, key takeaways, recommendations, executive summary points. Skip for icon-style cards (use icon_grid) or sequential steps (use numbered_steps)." | Eight core principles (8-item numbered list + very short descriptions) |
| P05 | team_roster | `templates/charts/team_roster.svg` | "Pick for 3-12 leadership/team profile cards (photo + name + title + short bio). Skip for reporting hierarchy (use top_down_tree)." | Key figures group (8 representative designer cards; no photos, use name + birth-death years + one-line contribution) |
| P06 | timeline | `templates/charts/timeline.svg` | "Pick for 3-8 milestone events on a horizontal time axis (no duration). Skip for tasks with start/end ranges (use gantt_chart) or vertical layout (use roadmap_vertical)." | Müller-Brockmann life milestones (1914 / 1936 / 1950 / 1957 / 1958 / 1981 / 1996) |
| P07 | comparison_columns | `templates/charts/comparison_columns.svg` | "Pick for 2-4 pricing/service tier cards in side-by-side columns (marketing layout). Skip for dense feature comparison (use comparison_table)." | Three typefaces compared (Akzidenz-Grotesk / Helvetica / Univers) as cards |
| P08 | quadrant_text_bullets | `templates/charts/quadrant_text_bullets.svg` | "Pick for any 2×2 framework where each quadrant holds a titled bullet list — SWOT (Strengths/Weaknesses/Opportunities/Threats, internal-external × helpful-harmful), Ansoff (Existing/New Markets × Existing/New Products), or any named two-axis matrix with text content. Skip for items plotted as points (use matrix_2x2) or bubble-sized portfolios (use quadrant_bubble_scatter)." | Four grid types 2×2 (manuscript / column / modular / hierarchical) |
| P11 | icon_grid | `templates/charts/icon_grid.svg` | "Pick for 4-9 parallel features/capabilities/services as icon cards — feature grid, service lineup, benefits matrix, brand values, product highlights. Skip for sequential ordering (use numbered_steps) or hierarchical layers (use pyramid_chart)." | Four quadrants of output: corporate VI / airport signage / publishing / education (text here rather than colored icons) |
| P12 | numbered_steps | `templates/charts/numbered_steps.svg` | "Pick for 3-6 horizontal sequential steps with numeric emphasis — how-it-works section, getting-started guide, methodology overview, implementation phases. Skip if steps need connector arrows (use process_flow) or named output artifacts (use pipeline_with_stages)." | The digital-era continuation (four stages: 960 Grid → Bootstrap 12 → CSS Grid → Design Systems) |
| P13 | icon_grid | `templates/charts/icon_grid.svg` | (same as P11) | Contemporary brand presence (six-brand logo grid) |

**Runners-up considered**:

- `numbered_steps` | rejected for P04: the eight principles are not sequential steps, and vertical_list's "numbered + description card" form fits better, avoiding implying sequential dependency
- `concentric_circles` | rejected for P10: concentric circles concretize "whitespace as structure" yet destroy the negative-space-driven intent; P10 goes no-template with free whitespace
- `comparison_table` | rejected for P07: the three typefaces only need clean three-column cards; a feature-row matrix is too dense and breaks the "clear" boundary of "dense yet clear"

---

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Layout pattern | Acquire Via | Status | Reference | text_policy | page_role |
| -------- | --------- | ----- | ------- | ---- | -------------- | ----------- | ------ | --------- | ----------- | --------- |
| cover_bg.jpg | 1280×720 | 1.78 | Cover hero background | Background | #38 image-as-canvas with text-block inset + #1 full-bleed background with floating title | ai | Pending | A set of Swiss-grid geometric abstractions: horizontal and vertical thin black lines forming a 4×3 matrix on pure white, a single red circle suspended at the grid intersection of the third column, second row, a large pure-white area at lower-left reserved for the title overlay; strictly symmetrical and de-centered composition, geometry completely dominant | none | hero_page |
| negative_space.jpg | 1280×720 | 1.78 | P10 Whitespace as structure hero | Background | #46 image-as-canvas with caption-stripe overlay + #39 image-as-canvas with mega-headline | ai | Pending | A pure white canvas with an 80px-diameter solid red circle one-third from the center toward the left, and a 1px black horizontal baseline in the lower right spanning only 12% of the frame width; the other 90% pure white; implicit tension between the red circle and black line, the whole image is an argument for "whitespace" itself | none | hero_page |
| closing_grid.jpg | 1280×720 | 1.78 | P14 Closing hero | Background | #38 image-as-canvas with text-block inset + #29 two-stop scrim | ai | Pending | Fine black grid lines (16px spacing) tiling the whole frame, with some intersections highlighted as red dots forming a sparse star map, strictly geometric composition; the lower-left third reserves an 8% opaque white overlay for floating text | none | hero_page |

> All three images are `minimalist-swiss × mono-ink`; the rendering + palette come from §III AI Image Strategy; the Reference field does not repeat style words or HEX.

---

## X. Speaker Notes Requirements

- **Filename**: corresponding SVG filename (`01_cover.svg` → `notes/01_cover.md`)
- **Tone**: semi-formal lecture voice + occasional live examples (referring to on-stage visual elements)
- **Length per page**: 80-180 Chinese characters (~30-60 seconds of speaking)
- **Total presentation duration**: 25 minutes (14 pages averaging ~107 seconds/page)
- **Purpose**: teach + inspire, helping designers re-understand "the grid as a system, not decoration"

---

## XI. Technical Constraints Reminder

### SVG Generation Must Follow

1. viewBox: `0 0 1280 720`
2. Background uses `<rect>`
3. Text wrapping uses `<tspan>` (`<foreignObject>` forbidden)
4. Transparency defaults to `fill-opacity` / `stroke-opacity`; `rgba()` stays converter-compatible
5. Forbidden: `mask` / `<style>` / `class` / `foreignObject`
6. Forbidden: `textPath` / `animate*` / `script`
7. Characters use Unicode (`—` `–` `©` `®` `→` etc.), HTML entities forbidden
8. `marker-start` / `marker-end` only inside `<defs>` for triangle/diamond/circle and with `orient="auto"`
9. `clipPath` only for `<image>`, single shape child element

### Project-specific

- Strictly no rounding (rx = 0) — core of Swiss minimalism; the only exception is brand logos built into simple-icons
- Strictly no gradients — `linearGradient` / `radialGradient` never appear in the whole deck
- Strictly no shadows — `filter` never appears in the whole deck
- Only four colors — white / black / vermilion / light gray (border); each blue occurrence must self-check why red cannot substitute
