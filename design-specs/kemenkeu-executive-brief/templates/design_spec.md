---
deck_id: kemenkeu-executive-brief
kind: deck
category: government
summary: Clean executive brief deck for the Indonesian Ministry of Finance, built on a white canvas with a blue institutional spine, yellow signal rules, and a compact editorial grid.
keywords:
  - kemenkeu
  - ministry of finance
  - government
  - executive brief
  - clean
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

# Kemenkeu Executive Brief

## I. Template Overview

| Application context | Detail |
| --- | --- |
| Purpose | Executive briefings, budget reviews, and policy progress updates delivered inside the Ministry of Finance. |
| Audience | Senior officials, directorate leads, and cross-ministry working groups who already know the subject. |
| Occasion | Weekly leadership meetings, quarterly budget reviews, and pre-decision alignment sessions. |
| Tone | Calm, factual, institutional. The design carries authority without decoration; the speaker carries the argument. |

Design tone:

- White canvas with a single blue spine and one yellow signal rule per page; nothing competes with the content.
- Compact rhythm: 40 px side margins, a 36 px page title, and a body area that starts at y = 232 so dense material still fits.
- Variative but disciplined: full-bleed blue opener, chapter block, standard content, two-column, and KPI cards share the same header geometry.
- Yellow is a signal, never a surface for text. Blue is the structural color. Black is the reading color.

## II. Color Scheme

All three brand colors are used at 100 / 80 / 60 / 40 / 20 percent strength. Tints are mixed over white; darker surfaces in other variants are shades over black.

| Role | Hex | Usage |
| --- | --- | --- |
| Canvas | `#FFFFFF` | Page background on all body pages. |
| Primary | `#005FAC` | Blue 100. Chapter block, header rules, section labels, KPI values. |
| Primary 80 | `#337FBD` | Secondary blue fills and hover-like emphasis. |
| Primary 60 | `#669FCD` | Muted blue rules and chart strokes. |
| Primary 40 | `#99BFDE` | Ordinals, dividers, supporting marks. |
| Primary 20 | `#CCDFEE` | Panel fills and quiet backgrounds. |
| Accent | `#FAB715` | Yellow 100. Signal rules, chapter numbers, highlight blocks. |
| Accent 80 | `#FBC544` | Secondary yellow fills. |
| Accent 60 | `#FCD473` | Soft highlight bands. |
| Accent 40 | `#FDE2A1` | Card tints behind black text. |
| Accent 20 | `#FEF1D0` | KPI card surface. |
| Ink | `#000000` | Titles and primary body text on light surfaces. |
| Ink 80 | `#333333` | Body copy and captions. |
| Ink 60 | `#666666` | Source lines and secondary metadata. |
| Ink 40 | `#999999` | Disabled marks and hairlines. |
| Ink 20 | `#CCCCCC` | Footer rules and table separators. |
| On primary | `#FFFFFF` | Text and logo card on blue. |

Contrast rules:

- Body text is `#000000` or `#333333` on white, or `#FFFFFF` on `#005FAC`.
- Never set yellow text on white. Yellow appears as a fill, a rule, or a block behind black text.
- Yellow 20 and 40 are surfaces only; they always carry black or blue 100 text.

## III. Typography

| Level | Family | Weight | Size | Notes |
| --- | --- | --- | --- | --- |
| Cover title | Arial | 700 | 50 | Two lines maximum, left aligned. |
| Page title | Arial | 700 | 36 | Single line inside the header band. |
| Chapter number | Arial | 700 | 84 | Yellow, left block. |
| Chapter title | Arial | 700 | 44 | Black on white. |
| Section label | Arial | 700 | 13 | Uppercase, 2 px tracking. |
| Body | Arial | 400 | 17 | 1.45 line height. |
| Caption / source | Arial | 400 | 12 | Footer zone only. |
| KPI value | Arial | 700 | 50 | Blue 100. |

## IV. Signature Design Elements

1. **Yellow spine** — an 8 px `#FAB715` bar runs the full height of the left canvas edge on every body page.
2. **Blue chapter block** — a full-height 420 px `#005FAC` block that carries the chapter number in yellow.
3. **Signal rule** — a 56–72 px, 5–6 px yellow rule sits directly under each page title and above each column.
4. **Tri-color tick** — three 10 px squares in blue, yellow, and black mark the lower-left corner of the cover.
5. **Quiet footer** — a `#CCCCCC` hairline at y = 664, with source at the left and page number at the right.

## V. Page Roster

| File | Layout name | Placeholders | Purpose |
| --- | --- | --- | --- |
| `01_cover.svg` | Cover | `{{TITLE}}`, `{{SUBTITLE}}`, `{{DATE}}` | Report cover with blue brand panel and logo card. |
| `02_toc.svg` | Agenda | none | Two-column agenda with numbered rows. |
| `03_chapter.svg` | Chapter Opener | `{{NUM}}`, `{{CHAPTER_TITLE}}`, `{{CHAPTER_DESC}}` | Section divider with blue block. |
| `04_content.svg` | Title and Content | `{{SECTION_NAME}}`, `{{PAGE_TITLE}}`, `{{CONTENT_AREA}}`, `{{SOURCE}}`, `{{PAGE_NUM}}` | Standard single-area content page. |
| `04a_content_two_col.svg` | Two Column Content | `{{SECTION_NAME}}`, `{{PAGE_TITLE}}`, `{{LEFT_TITLE}}`, `{{LEFT_BODY}}`, `{{RIGHT_TITLE}}`, `{{RIGHT_BODY}}`, `{{SOURCE}}`, `{{PAGE_NUM}}` | Comparison or cause-and-effect page. |
| `04b_content_kpi.svg` | KPI Cards | `{{SECTION_NAME}}`, `{{PAGE_TITLE}}`, `{{KPI_1}}`, `{{KPI_1_LABEL}}`, `{{KPI_2}}`, `{{KPI_2_LABEL}}`, `{{KPI_3}}`, `{{KPI_3_LABEL}}`, `{{SOURCE}}`, `{{PAGE_NUM}}` | Three headline indicators. |
| `05_ending.svg` | Closing | `{{CLOSING_MESSAGE}}`, `{{CONTACT_LINE}}` | Closing statement and contact line. |

## VI. Assets

| Asset | Path | Usage |
| --- | --- | --- |
| Kemenkeu logo (color) | `images/kemenkeu_logo.svg` | Cover logo card and light surfaces. |
| Kemenkeu logo (mono) | `images/kemenkeu_logo_mono.svg` | Single-color reproduction on light surfaces. |

The logo is placed as an `<image>` on the layout layer, never as a slide placeholder, so it repeats on every page that uses the layout without becoming editable content.

## VII. Placeholder Overrides

None. Every page follows the standard placeholder convention.
