---
deck_id: kemenkeu-dark-institutional
kind: deck
category: government
summary: Dark institutional deck for the Indonesian Ministry of Finance, using a black canvas, blue structural panels, and yellow signal marks for board-level briefings.
keywords:
  - kemenkeu
  - ministry of finance
  - government
  - dark
  - institutional
  - board briefing
  - compact
primary_color: "#005FAC"
canvas_format: ppt169
canvas_width: 1280
canvas_height: 720
canvas_viewbox: "0 0 1280 720"
replication_mode: standard
native_structure_mode: structured
page_count: 7
---

# Kemenkeu Dark Institutional

## I. Template Overview

| Application context | Detail |
| --- | --- |
| Purpose | Board-level briefings, risk reviews, and confidential readouts that read better on a dark stage than on white paper. |
| Audience | Directors, steering committees, and internal decision forums meeting in a dim room or on a projected screen. |
| Occasion | Quarterly reviews, budget gates, transformation updates, and closed-door sessions. |
| Tone | Serious, quiet, and authoritative. Blue carries structure, yellow marks attention, white carries the reading. |

Design tone:

- Black canvas with a 6 px yellow top edge and a single hairline footer; no gradients, no shadows.
- Compact rhythm: 40 px side margins, but every block is anchored to a visible panel edge so dense pages still read quickly.
- Variative by composition: a split cover, a two-column index, a blue chapter panel, a dense content page, a four-tile KPI row, and a comparison matrix.
- Tints are the three brand colors mixed over black, so the deck stays inside the Kemenkeu palette while remaining legible in low light.

## II. Color Scheme

Brand colors are used at 100 / 80 / 60 / 40 / 20 percent strength. On this deck the lower strengths are mixed over black; light blue text uses the blue tint mixed over white.

| Role | Hex | Usage |
| --- | --- | --- |
| Canvas | `#000000` | Page background on all pages. |
| Primary | `#005FAC` | Blue 100. Structural panels, header bands, cover spine, closing block. |
| Primary 20 over black | `#001322` | Quiet panel fill for content and KPI tiles. |
| Primary 40 over black | `#00263D` | Stronger inset panel for the insight strip. |
| Primary 40 over white | `#99BFDE` | Small blue labels and section names on black. |
| Accent | `#FAB715` | Yellow 100. Top edge, signal rules, numerals, chapter accents. |
| Accent 20 over black | `#322504` | Reserved tint for future yellow panels. |
| On dark | `#FFFFFF` | Headlines, KPI values, primary text. |
| Ink 80 | `#CCCCCC` | Body copy on black. |
| Ink 60 | `#999999` | Meta lines, labels, footer source. |
| Hairline | `#262626` | Dividers and table rules on black. |
| Row | `#0A0A0A` | Alternating table row fill. |

Contrast rules:

- Body text is `#FFFFFF`, `#CCCCCC`, or `#999999` on black, and `#FFFFFF` or `#CCDFEE` on blue.
- Blue 100 is never used for small text on black; use `#99BFDE` instead.
- Yellow on black is reserved for numerals, signal rules, and short labels. Yellow on blue is allowed only at display sizes of 44 px and above.
- No yellow body copy.

## III. Typography

| Level | Family | Weight | Size | Notes |
| --- | --- | --- | --- | --- |
| Cover title | Arial | 700 | 58 | Up to three lines, left aligned. |
| Page title | Arial | 700 | 30 | Single line above the signal rule. |
| Chapter number | Arial | 700 | 140 | White on the blue panel. |
| Chapter title | Arial | 700 | 46 | White on black, up to two lines. |
| KPI value | Arial | 700 | 42 | White inside each tile. |
| Section label | Arial | 700 | 11 | Uppercase, 3 px tracking, `#99BFDE`. |
| Body | Arial | 400 | 14–16 | 1.45 line height. |
| Table cell | Arial | 400 | 14 | `#CCCCCC` on row fills. |
| Caption / source | Arial | 400 | 11 | Footer zone only. |

## IV. Signature Design Elements

1. **Yellow top edge** — a 6 px `#FAB715` rule across the top of every page, including cover and closing.
2. **Blue structural panel** — a solid `#005FAC` field with a 6 px yellow edge; used as the cover spine and the chapter panel.
3. **Signal rule** — a 56 × 4 px yellow mark sitting just above every page title.
4. **Inset data panel** — a `#001322` block with a 6 px blue left edge that holds the content object or the KPI tiles.
5. **Quiet hairline footer** — a `#262626` rule at y = 676 with source left and page number right.

## V. Page Roster

| File | Layout name | Placeholders | Purpose |
| --- | --- | --- | --- |
| `01_cover.svg` | Cover | `{{TITLE}}`, `{{SUBTITLE}}`, `{{DATE}}` | Split cover with blue spine and white logo plate. |
| `02_toc.svg` | Contents Index | none | Six-entry index in two columns with yellow numerals. |
| `03_chapter.svg` | Chapter Panel | `{{CHAPTER_TITLE}}`, `{{CHAPTER_DESC}}`, `{{NUM}}` | Divider with title on black and number on blue. |
| `04_content.svg` | Content Dense | `{{SECTION_NAME}}`, `{{PAGE_TITLE}}`, `{{CONTENT_AREA}}`, `{{SOURCE}}`, `{{PAGE_NUM}}` | Dense content page inside an inset panel. |
| `04a_content_stats.svg` | KPI Quartet | `{{SECTION_NAME}}`, `{{PAGE_TITLE}}`, `{{VAL_1}}`, `{{LABEL_1}}`, `{{VAL_2}}`, `{{LABEL_2}}`, `{{VAL_3}}`, `{{LABEL_3}}`, `{{VAL_4}}`, `{{LABEL_4}}`, `{{INSIGHT_TEXT}}`, `{{SOURCE}}`, `{{PAGE_NUM}}` | Four KPI tiles over an insight strip. |
| `04b_content_matrix.svg` | Comparison Matrix | `{{SECTION_NAME}}`, `{{PAGE_TITLE}}`, `{{COL_1}}`, `{{COL_2}}`, `{{COL_3}}`, `{{COL_4}}`, `{{ROW_1}}`, `{{ROW_2}}`, `{{ROW_3}}`, `{{CELL_11}}`, `{{CELL_12}}`, `{{CELL_13}}`, `{{CELL_21}}`, `{{CELL_22}}`, `{{CELL_23}}`, `{{CELL_31}}`, `{{CELL_32}}`, `{{CELL_33}}`, `{{SOURCE}}`, `{{PAGE_NUM}}` | Four-column comparison matrix with three data rows. |
| `05_ending.svg` | Closing | `{{CLOSING_MESSAGE}}`, `{{CONTACT_LINE}}` | Closing statement over a blue block. |

## VI. Assets

| Asset | Path | Usage |
| --- | --- | --- |
| Kemenkeu logo (color) | `images/kemenkeu_logo.svg` | White plate on cover and closing page. |
| Kemenkeu logo (mono) | `images/kemenkeu_logo_mono.svg` | Single-color reproduction where a plate is not available. |

The logo always sits on a white plate so the full-color mark keeps its contrast on the black canvas. It is a layout-layer image, not a slide placeholder.

## VII. Placeholder Overrides

None. Every page follows the standard placeholder convention.
