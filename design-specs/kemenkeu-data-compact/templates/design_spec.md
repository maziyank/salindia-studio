---
deck_id: kemenkeu-data-compact
kind: deck
category: government
summary: Data-dense compact deck for the Indonesian Ministry of Finance, built on a white canvas with a blue header rule, tinted data panels, and a strict 40 px grid.
keywords:
  - kemenkeu
  - ministry of finance
  - government
  - data report
  - compact
  - clean
  - dashboard
primary_color: "#005FAC"
canvas_format: ppt169
canvas_width: 1280
canvas_height: 720
canvas_viewbox: "0 0 1280 720"
replication_mode: standard
native_structure_mode: structured
page_count: 7
---

# Kemenkeu Data Compact

## I. Template Overview

| Application context | Detail |
| --- | --- |
| Purpose | Performance reports, budget realisation updates, and indicator reviews that need to show numbers and charts on one page. |
| Audience | Directorate analysts, budget officers, and leadership teams who read figures before they read prose. |
| Occasion | Monthly performance reporting, dashboard walk-throughs, and data-backed decision meetings. |
| Tone | Precise, dense, and analytical. Every element earns its space; white space is used to separate, not to decorate. |

Design tone:

- White canvas with a 4 px blue top rule; the header zone stays shallow so the data area starts at y = 184.
- Compact rhythm: 40 px side margins and a 30 px page title free roughly 450 px of vertical space for content.
- Variative but systematic: banded chapter opener, dense content page, table page with a tinted summary rail, and chart page with an insight rail share one header geometry.
- Yellow is a marker, blue is the structure, black is the reading color. Tinted panels carry data, never long prose.

## II. Color Scheme

All three brand colors are used at 100 / 80 / 60 / 40 / 20 percent strength. Tints are mixed over white.

| Role | Hex | Usage |
| --- | --- | --- |
| Canvas | `#FFFFFF` | Page background on all body pages. |
| Primary | `#005FAC` | Blue 100. Top rule, header band, section labels, KPI values, summary rail rule. |
| Primary 80 | `#337FBD` | Secondary blue fills and emphasis strokes. |
| Primary 60 | `#669FCD` | Muted blue rules and chart strokes. |
| Primary 40 | `#99BFDE` | Agenda ordinals, dividers, supporting marks. |
| Primary 20 | `#CCDFEE` | Quiet panel fills and closing-page text. |
| Accent | `#FAB715` | Yellow 100. Signal rules, band edges, chapter numbers, insight rail rule. |
| Accent 80 | `#FBC544` | Secondary yellow fills. |
| Accent 60 | `#FCD473` | Soft highlight bands. |
| Accent 40 | `#FDE2A1` | Card tints behind black text. |
| Accent 20 | `#FEF1D0` | Data panel and insight rail surface. |
| Ink | `#000000` | Titles and primary body text on light surfaces. |
| Ink 80 | `#333333` | Body copy and captions. |
| Ink 60 | `#666666` | Source lines and secondary metadata. |
| Ink 40 | `#999999` | Disabled marks, agenda page numbers, hairlines. |
| Ink 20 | `#CCCCCC` | Footer rules and table separators. |
| On primary | `#FFFFFF` | Text and logo card on blue. |

Contrast rules:

- Body text is `#000000` or `#333333` on white, or `#FFFFFF` on `#005FAC`.
- Never set yellow text on white. Yellow appears as a fill, a rule, or a block behind black text.
- Yellow 20 panels always carry blue 100 or black text; never white text on `#FEF1D0`.

## III. Typography

| Level | Family | Weight | Size | Notes |
| --- | --- | --- | --- | --- |
| Cover title | Arial | 700 | 54 | Two lines maximum, left aligned. |
| Page title | Arial | 700 | 30 | Single line inside the header zone. |
| Chapter number | Arial | 700 | 72 | Yellow on blue band. |
| Chapter title | Arial | 700 | 46 | Black on white. |
| Section label | Arial | 700 | 12 | Uppercase, 3 px tracking. |
| Body | Arial | 400 | 15–16 | 1.45 line height. |
| Caption / source | Arial | 400 | 11 | Footer zone only. |
| Data value | Arial | 700 | 34 | Blue 100 on tinted panel. |
| Insight text | Arial | 400 | 15 | Black on tinted rail. |

## IV. Signature Design Elements

1. **Blue top rule** — a 4 px `#005FAC` bar spans the full width at the top of every body page.
2. **Banded chapter opener** — a 224 px blue band with a 8 px yellow edge carries the chapter number and kicker.
3. **Signal rule** — a 56 px, 4 px yellow rule sits above the page title on every content page.
4. **Tinted data rail** — a `#FEF1D0` panel with a blue or yellow top rule holds KPI values or insights, separated from the main area.
5. **Quiet footer** — a `#CCCCCC` hairline at y = 672, with source at the left and page number at the right.

## V. Page Roster

| File | Layout name | Placeholders | Purpose |
| --- | --- | --- | --- |
| `01_cover.svg` | Cover | `{{TITLE}}`, `{{SUBTITLE}}`, `{{DATE}}` | Report cover with blue side panel and logo card. |
| `02_toc.svg` | Agenda | none | Two-column agenda under a blue header band. |
| `03_chapter.svg` | Chapter Band | `{{NUM}}`, `{{CHAPTER_TITLE}}`, `{{CHAPTER_DESC}}` | Section divider with full-width blue band. |
| `04_content.svg` | Content Dense | `{{SECTION_NAME}}`, `{{PAGE_TITLE}}`, `{{CONTENT_AREA}}`, `{{SOURCE}}`, `{{PAGE_NUM}}` | Dense single-area content page. |
| `04a_content_table.svg` | Data Table | `{{SECTION_NAME}}`, `{{PAGE_TITLE}}`, `{{VALUE_1}}`, `{{LABEL_1}}`, `{{VALUE_2}}`, `{{LABEL_2}}`, `{{VALUE_3}}`, `{{LABEL_3}}`, `{{TABLE_AREA}}`, `{{SOURCE}}`, `{{PAGE_NUM}}` | Table or list with a tinted summary rail. |
| `04b_content_chart.svg` | Chart Focus | `{{SECTION_NAME}}`, `{{PAGE_TITLE}}`, `{{CHART_AREA}}`, `{{INSIGHT_ONE}}`, `{{INSIGHT_TWO}}`, `{{SOURCE}}`, `{{PAGE_NUM}}` | Wide chart with an insight rail. |
| `05_ending.svg` | Closing | `{{CLOSING_MESSAGE}}`, `{{CONTACT_LINE}}` | Closing statement and contact line on blue. |

## VI. Assets

| Asset | Path | Usage |
| --- | --- | --- |
| Kemenkeu logo (color) | `images/kemenkeu_logo.svg` | Cover logo card and closing logo card. |
| Kemenkeu logo (mono) | `images/kemenkeu_logo_mono.svg` | Single-color reproduction on light surfaces. |

The logo is placed as an `<image>` on the layout layer, never as a slide placeholder, so it repeats on every page that uses the layout without becoming editable content.

## VII. Placeholder Overrides

None. Every page follows the standard placeholder convention.
