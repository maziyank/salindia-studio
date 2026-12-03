---
deck_id: kemenkeu-editorial-statement
kind: deck
category: government
summary: Editorial statement deck for the Indonesian Ministry of Finance, built on a white canvas with a serif voice, a yellow masthead band, and narrow margins that keep the text measure tight.
keywords:
  - kemenkeu
  - ministry of finance
  - government
  - editorial
  - statement
  - pull quote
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

# Kemenkeu Editorial Statement

## I. Template Overview

| Application context | Detail |
| --- | --- |
| Purpose | Keynote statements, reform narratives, and policy speeches that need a strong written voice rather than dense data. |
| Audience | Senior leadership, external stakeholders, and public audiences who will read the message as much as hear it. |
| Occasion | Opening remarks, reform launches, annual narratives, and closing statements. |
| Tone | Composed, literary, and confident. Type does the work; decoration stays at the edges of the page. |

Design tone:

- White canvas with a 10 px yellow masthead band, a single black hairline under the running head, and a quiet footer rule.
- Compact rhythm: 40 px side margins, but text blocks are kept short so the page reads like a printed page, not a slide.
- Variative by composition: a split cover, an index list, a blue statement divider, a dense content page, a pull quote, and a two-column spread.
- Serif carries the voice (Georgia); sans-serif carries the data (Arial). Yellow marks the edge of the page, blue marks the institution.

## II. Color Scheme

All three brand colors are used at 100 / 80 / 60 / 40 / 20 percent strength. Tints are mixed over white.

| Role | Hex | Usage |
| --- | --- | --- |
| Canvas | `#FFFFFF` | Page background on all body pages. |
| Primary | `#005FAC` | Blue 100. Masthead block, statement panel, section labels, side headings. |
| Primary 80 | `#337FBD` | Secondary blue fills and emphasis strokes. |
| Primary 60 | `#669FCD` | Muted blue rules and chart strokes. |
| Primary 40 | `#99BFDE` | Supporting marks and dividers. |
| Primary 20 | `#CCDFEE` | Quiet panel fills and closing-page text. |
| Accent | `#FAB715` | Yellow 100. Masthead band, quote mark, chapter edge, rules. |
| Accent 80 | `#FBC544` | Secondary yellow fills. |
| Accent 60 | `#FCD473` | Soft highlight bands. |
| Accent 40 | `#FDE2A1` | Tinted blocks behind black text. |
| Accent 20 | `#FEF1D0` | Quiet panel surface. |
| Ink | `#000000` | Headlines, hairlines, primary body text. |
| Ink 80 | `#333333` | Body copy and captions. |
| Ink 60 | `#666666` | Kickers, attributions, source lines. |
| Ink 40 | `#999999` | Index page numbers and hairlines. |
| Ink 20 | `#CCCCCC` | Dividers and footer rules. |
| On primary | `#FFFFFF` | Text and logo on blue. |

Contrast rules:

- Body text is `#000000` or `#333333` on white, or `#FFFFFF` on `#005FAC`.
- Never set yellow text on white. Yellow appears as a band, a rule, or a block behind black text.
- The serif voice is always `#000000` or `#FFFFFF`; never set the serif in yellow.

## III. Typography

| Level | Family | Weight | Size | Notes |
| --- | --- | --- | --- | --- |
| Cover title | Georgia | 700 | 64 | Two lines maximum, left aligned. |
| Page title | Georgia | 700 | 40 | Single line above the body rule. |
| Chapter number | Georgia | 700 | 88 | White on the blue panel. |
| Chapter title | Georgia | 700 | 48 | Black, up to two lines. |
| Pull quote | Georgia | 400 | 32 | Up to three lines, left aligned. |
| Section label | Arial | 700 | 11 | Uppercase, 3 px tracking. |
| Body | Arial | 400 | 14–18 | 1.45 line height. |
| Caption / source | Arial | 400 | 11 | Footer zone only. |
| Attribution | Arial | 400 | 15 | Grey, below the quote. |

## IV. Signature Design Elements

1. **Yellow masthead** — a 10 px `#FAB715` band across the top of the cover and closing pages.
2. **Running head hairline** — a 1 px `#000000` rule at y = 52 on every body page, with the kicker above it.
3. **Blue statement panel** — a full-height 520 px `#005FAC` panel with a 10 px yellow edge carries the chapter number.
4. **Quote mark** — a 64 px yellow rule above the pull quote replaces a decorative quotation mark.
5. **Quiet footer** — a `#CCCCCC` hairline at y = 676, with source at the left and page number at the right.

## V. Page Roster

| File | Layout name | Placeholders | Purpose |
| --- | --- | --- | --- |
| `01_cover.svg` | Cover | `{{TITLE}}`, `{{SUBTITLE}}`, `{{DATE}}` | Editorial cover with yellow masthead and blue lower band. |
| `02_toc.svg` | Contents Index | none | Five-entry contents list with serif labels. |
| `03_chapter.svg` | Statement Divider | `{{NUM}}`, `{{CHAPTER_TITLE}}`, `{{CHAPTER_DESC}}` | Section divider with blue statement panel. |
| `04_content.svg` | Editorial Content | `{{SECTION_NAME}}`, `{{PAGE_TITLE}}`, `{{CONTENT_AREA}}`, `{{SOURCE}}`, `{{PAGE_NUM}}` | Dense content page under a serif headline. |
| `04a_content_quote.svg` | Pull Quote | `{{SECTION_NAME}}`, `{{PAGE_TITLE}}`, `{{QUOTE_TEXT}}`, `{{ATTRIBUTION}}`, `{{SIDE_TITLE}}`, `{{SIDE_BODY}}`, `{{SOURCE}}`, `{{PAGE_NUM}}` | Pull quote with a side note column. |
| `04b_content_columns.svg` | Two Columns | `{{SECTION_NAME}}`, `{{PAGE_TITLE}}`, `{{LEFT_TITLE}}`, `{{LEFT_BODY}}`, `{{RIGHT_TITLE}}`, `{{RIGHT_BODY}}`, `{{SOURCE}}`, `{{PAGE_NUM}}` | Two-column editorial spread. |
| `05_ending.svg` | Closing | `{{CLOSING_MESSAGE}}`, `{{CONTACT_LINE}}` | Closing statement with masthead band. |

## VI. Assets

| Asset | Path | Usage |
| --- | --- | --- |
| Kemenkeu logo (color) | `images/kemenkeu_logo.svg` | Cover masthead and closing page. |
| Kemenkeu logo (mono) | `images/kemenkeu_logo_mono.svg` | Single-color reproduction on light surfaces. |

The logo is placed as an `<image>` on the layout layer, never as a slide placeholder, so it repeats on every page that uses the layout without becoming editable content.

## VII. Placeholder Overrides

None. Every page follows the standard placeholder convention.
