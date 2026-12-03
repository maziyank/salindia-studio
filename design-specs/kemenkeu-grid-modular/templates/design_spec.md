---
deck_id: kemenkeu-grid-modular
kind: deck
category: government
summary: Modular grid deck for the Indonesian Ministry of Finance, built on a white canvas with black hairline frames, yellow module marks, and four interchangeable content structures.
keywords:
  - kemenkeu
  - ministry of finance
  - government
  - modular grid
  - cards
  - timeline
  - clean
primary_color: "#005FAC"
canvas_format: ppt169
canvas_width: 1280
canvas_height: 720
canvas_viewbox: "0 0 1280 720"
replication_mode: standard
native_structure_mode: structured
page_count: 7
---

# Kemenkeu Grid Modular

## I. Template Overview

| Application context | Detail |
| --- | --- |
| Purpose | Programme updates, reform roadmaps, and policy options that need several independent blocks on one page. |
| Audience | Working-level teams, programme owners, and decision committees who compare options side by side. |
| Occasion | Coordination meetings, roadmap reviews, and option-selection sessions. |
| Tone | Systematic, neutral, and orderly. The grid carries the structure so the argument can move freely between blocks. |

Design tone:

- White canvas framed by a black hairline header rule and a quiet footer rule; the grid is visible but never heavy.
- Compact rhythm: 40 px side margins and a 32 px page title keep the body area open from y = 216.
- Variative by construction: the same header geometry supports a dense page, a 2×2 card grid, and a four-step timeline.
- Yellow marks position, blue marks structure, black marks reading. Blocks are separated by hairlines rather than shadows.

## II. Color Scheme

All three brand colors are used at 100 / 80 / 60 / 40 / 20 percent strength. Tints are mixed over white.

| Role | Hex | Usage |
| --- | --- | --- |
| Canvas | `#FFFFFF` | Page background on all body pages. |
| Primary | `#005FAC` | Blue 100. Header rules, module marks, card rules, timeline nodes, KPI emphasis. |
| Primary 80 | `#337FBD` | Secondary blue fills and emphasis strokes. |
| Primary 60 | `#669FCD` | Muted blue rules and chart strokes. |
| Primary 40 | `#99BFDE` | Fourth card rule and supporting marks. |
| Primary 20 | `#CCDFEE` | Quiet panel fills and closing-page text. |
| Accent | `#FAB715` | Yellow 100. Module marks, signal rules, chapter square, final timeline node. |
| Accent 80 | `#FBC544` | Secondary yellow fills. |
| Accent 60 | `#FCD473` | Soft highlight bands. |
| Accent 40 | `#FDE2A1` | Tinted blocks behind black text. |
| Accent 20 | `#FEF1D0` | Quiet panel surface. |
| Ink | `#000000` | Titles, header rules, third card rule, primary body text. |
| Ink 80 | `#333333` | Body copy and captions. |
| Ink 60 | `#666666` | Source lines and secondary metadata. |
| Ink 40 | `#999999` | Disabled marks and hairlines. |
| Ink 20 | `#CCCCCC` | Card outlines, dividers, footer rules. |
| On primary | `#FFFFFF` | Text and logo card on blue. |

Contrast rules:

- Body text is `#000000` or `#333333` on white, or `#FFFFFF` on `#005FAC`.
- Never set yellow text on white. Yellow appears as a fill, a rule, or a block behind black text.
- Hairlines use `#CCCCCC` on white and `#FFFFFF` at 20 percent strength on blue; never a mid-grey on yellow.

## III. Typography

| Level | Family | Weight | Size | Notes |
| --- | --- | --- | --- | --- |
| Cover title | Arial | 700 | 56 | Two lines maximum, left aligned. |
| Page title | Arial | 700 | 32 | Single line above the signal rule. |
| Chapter number | Arial | 700 | 68 | Black inside the yellow square. |
| Chapter title | Arial | 700 | 44 | Black on white. |
| Section label | Arial | 700 | 12 | Uppercase, 3 px tracking. |
| Body | Arial | 400 | 14–16 | 1.45 line height. |
| Caption / source | Arial | 400 | 11 | Footer zone only. |
| Card title | Arial | 700 | 18 | Black, one line. |
| Timeline year | Arial | 700 | 22 | Blue 100 above the axis. |

## IV. Signature Design Elements

1. **Hairline frame** — a 2 px `#000000` rule at y = 112 opens the header; a `#CCCCCC` hairline at y = 676 closes the page.
2. **Yellow module mark** — a 10 px `#FAB715` square leads every agenda entry, with the ordinal in blue beside it.
3. **Chapter square** — a 280 px `#FAB715` square holds the chapter number in black, set hard against the left margin.
4. **Card rules** — each card carries a 6 px top rule in blue, yellow, black, or blue 40; the outline stays a `#CCCCCC` hairline.
5. **Timeline axis** — a `#CCCCCC` line with 16 px square nodes, the last node in yellow.

## V. Page Roster

| File | Layout name | Placeholders | Purpose |
| --- | --- | --- | --- |
| `01_cover.svg` | Cover | `{{TITLE}}`, `{{SUBTITLE}}`, `{{DATE}}` | Cover with a full-height yellow block and blue logo header. |
| `02_toc.svg` | Agenda Grid | none | Six-module agenda on a 3 × 2 grid. |
| `03_chapter.svg` | Chapter Grid | `{{NUM}}`, `{{CHAPTER_TITLE}}`, `{{CHAPTER_DESC}}` | Section divider with a yellow number square. |
| `04_content.svg` | Content Grid | `{{SECTION_NAME}}`, `{{PAGE_TITLE}}`, `{{CONTENT_AREA}}`, `{{SOURCE}}`, `{{PAGE_NUM}}` | Dense single-area content page. |
| `04a_content_cards.svg` | Card Grid | `{{SECTION_NAME}}`, `{{PAGE_TITLE}}`, `{{CARD_1_TITLE}}`, `{{CARD_1_BODY}}`, `{{CARD_2_TITLE}}`, `{{CARD_2_BODY}}`, `{{CARD_3_TITLE}}`, `{{CARD_3_BODY}}`, `{{CARD_4_TITLE}}`, `{{CARD_4_BODY}}`, `{{SOURCE}}`, `{{PAGE_NUM}}` | Four independent blocks in a 2 × 2 grid. |
| `04b_content_timeline.svg` | Timeline | `{{SECTION_NAME}}`, `{{PAGE_TITLE}}`, `{{YEAR_1}}`, `{{YEAR_2}}`, `{{YEAR_3}}`, `{{YEAR_4}}`, `{{STEP_1_TITLE}}`, `{{STEP_2_TITLE}}`, `{{STEP_3_TITLE}}`, `{{STEP_4_TITLE}}`, `{{STEP_1_BODY}}`, `{{STEP_2_BODY}}`, `{{STEP_3_BODY}}`, `{{STEP_4_BODY}}`, `{{SOURCE}}`, `{{PAGE_NUM}}` | Four-milestone roadmap on a horizontal axis. |
| `05_ending.svg` | Closing | `{{CLOSING_MESSAGE}}`, `{{CONTACT_LINE}}` | Closing statement over a blue lower band. |

## VI. Assets

| Asset | Path | Usage |
| --- | --- | --- |
| Kemenkeu logo (color) | `images/kemenkeu_logo.svg` | Cover logo card and closing page. |
| Kemenkeu logo (mono) | `images/kemenkeu_logo_mono.svg` | Single-color reproduction on light surfaces. |

The logo is placed as an `<image>` on the layout layer, never as a slide placeholder, so it repeats on every page that uses the layout without becoming editable content.

## VII. Placeholder Overrides

None. Every page follows the standard placeholder convention.
