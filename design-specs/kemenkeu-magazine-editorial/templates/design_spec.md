---
deck_id: kemenkeu-magazine-editorial
kind: deck
category: government
summary: Magazine-style feature deck for the Indonesian Ministry of Finance, built on a white canvas with a navy running head, gold hairline rules, a serif lead voice, and text pages that read like a printed long-form feature.
keywords:
  - kemenkeu
  - ministry of finance
  - government
  - magazine
  - editorial
  - feature
  - rich text
  - long form
  - pull quote
primary_color: "#005FAC"
canvas_format: ppt169
canvas_width: 1280
canvas_height: 720
canvas_viewbox: "0 0 1280 720"
replication_mode: standard
native_structure_mode: structured
page_count: 8
---

# Kemenkeu Magazine Editorial

## I. Template Overview

| Application context | Detail |
| --- | --- |
| Purpose | Long-form reports, policy features, programme reviews, and narrative briefings where text is the main content and not a caption for charts. |
| Audience | Senior leadership, analysts, external stakeholders, and public readers who read closely rather than skim. |
| Occasion | Annual features, special editions, reform narratives, and research digests. |
| Tone | Editorial, confident, and readable. The page behaves like a magazine spread: a masthead, a numbered feature, a lead, and quiet footers. |

Design tone:

- White canvas with a 44 px navy running head, a 3 px gold rule beneath it, and a quiet footer hairline on every body page.
- Magazine rhythm: 48 px side margins, a single dominant text measure (720 px), an optional sidebar column pushed into a tinted gold panel.
- Variative by composition: a cover with a masthead band, an index, a numbered feature opening with a gold separator rule, a feature page with an inset pull quote, a lead page with a gold drop cap, a sidebar spread, a full pull-quote page, and a colophon.
- Georgia carries headlines, standfirst, lead, drop cap, and pull quotes; Arial carries standfirst labels, body copy, captions, sidebar text, and folio numbers. Gold is only a rule, band, or block; navy marks the institution.

## II. Color Scheme

All three brand colors are used at 100 / 80 / 60 / 40 / 20 percent strength. Tints are mixed over white.

| Role | Hex | Usage |
| --- | --- | --- |
| Canvas | `#FFFFFF` | Page background on all pages. |
| Primary | `#005FAC` | Blue 100. Running head, headline rules, section labels, folio marks, sidebar labels. |
| Primary 80 | `#337FBD` | Secondary blue fills and emphasis strokes. |
| Primary 60 | `#669FCD` | Muted blue rules and supporting marks. |
| Primary 40 | `#99BFDE` | Supporting dividers. |
| Primary 20 | `#CCDFEE` | Oversized quote-mark ornament, light text on blue. |
| Accent | `#FAB715` | Yellow 100. Masthead foot band, gold rules, drop-cap block, sidebar edge. |
| Accent 80 | `#FBC544` | Secondary yellow fills. |
| Accent 60 | `#FCD473` | Soft highlight bands. |
| Accent 40 | `#FDE2A1` | Tinted blocks behind black text. |
| Accent 20 | `#FEF1D0` | Sidebar panel surface. |
| Ink | `#000000` | Headlines, body text, rules. |
| Ink 80 | `#333333` | Body copy and captions. |
| Ink 60 | `#666666` | Section kickers, attribution, folio lines. |
| Ink 40 | `#999999` | Index page numbers and quiet labels. |
| Ink 20 | `#CCCCCC` | Dividers and footer rules. |
| On primary | `#FFFFFF` | Text and logo on navy. |

Contrast rules:

- Body text is `#000000` or `#333333` on white, or `#FFFFFF` / `#CCDFEE` on `#005FAC`.
- Never set yellow text on white. Yellow appears as a band, a rule, or a block behind black text.
- The serif voice is always `#000000` or `#FFFFFF`; never set the serif in yellow.

## III. Typography

| Level | Family | Weight | Size | Notes |
| --- | --- | --- | --- | --- |
| Cover title | Georgia | 700 | 56 | Up to two lines, left aligned. |
| Cover standfirst | Georgia | 400 | 17 | Two to three lines under the title. |
| Cover issue mark | Georgia | 700 | 48 | Right aligned, blue. |
| Feature number | Georgia | 700 | 88 | Blue, in the left column of the feature opening. |
| Feature headline | Georgia | 700 | 52 | Up to two lines. |
| Feature standfirst | Georgia | 400 | 20 | Three to four lines. |
| Page title | Georgia | 700 | 38 | Single line above the head rule. |
| Lead | Georgia | 400 | 20 | The opening paragraph in the main measure. |
| Drop cap | Georgia | 700 | 48 | Black on a 72 px gold block, above the lead paragraph. |
| Pull quote | Georgia | 400 | 24–32 | Inline pull quote is 24; full-page quote is 32. |
| Section label | Arial | 700 | 12 | Uppercase, 3 px tracking, blue. |
| Standfirst label | Arial | 700 | 12 | Uppercase, 2 px tracking, blue. |
| Body | Arial | 400 | 13 | 1.5 line height, single measure. |
| Sidebar body | Arial | 400 | 12 | Tinted panel, secondary facts only. |
| Attribution / context | Arial | 400 | 12–13 | Below quotes, in grey. |
| Folio line / page number | Arial | 400 | 10 | Footer zone only. |

## IV. Signature Design Elements

1. **Navy running head + gold rule** — a 44 px `#005FAC` band with a 3 px `#FAB715` rule at y = 44 on every body page and the cover.
2. **Masthead band** — the cover carries "Kementerian Keuangan" in white Georgia inside the navy band, with the logo below it.
3. **Numbered feature opening** — an 88 px blue serif chapter number in its own left column, separated from the headline by a 96 px gold rule.
4. **Gold short rule** — a 96–120 px `#FAB715` bar that marks every kicker and pull-quote attribution.
5. **Drop cap** — a 72 px gold block with a black serif capital opens the lead page, sitting above the lead paragraph.
6. **Tinted sidebar** — the spread page pushes secondary facts into a `#FEF1D0` panel with a 6 px gold edge, keeping the main measure clean.
7. **Quiet footer** — a `#CCCCCC` hairline at y = 672 with the folio line at the left and the page number at the right.

## V. Page Roster

| File | Layout name | Placeholders | Purpose |
| --- | --- | --- | --- |
| `01_cover.svg` | Magazine Cover | `{{TITLE}}`, `{{STANDFIRST}}`, `{{DATE}}`, `{{ISSUE}}` | Cover with navy masthead and gold foot band. |
| `02_toc.svg` | Contents | `{{TOC_LABEL_01..04}}`, `{{TOC_NOTE_01..04}}`, `{{TOC_PAGE_01..04}}` | Four-entry contents list with serif labels, a one-line note, a page number, and static gold numerals. |
| `03_feature.svg` | Feature Opening | `{{NUM}}`, `{{CHAPTER_TITLE}}`, `{{STANDFIRST}}`, `{{TEASER_LABEL}}`, `{{FOLIO_LINE}}`, `{{PAGE_NUM}}` | Numbered feature opening: chapter number left, headline and standfirst right, gold separator rule. |
| `04_content.svg` | Feature Page | `{{SECTION_NAME}}`, `{{PAGE_TITLE}}`, `{{BODY_TEXT}}`, `{{PULL_QUOTE}}`, `{{ATTRIBUTION}}`, `{{FOLIO_LINE}}`, `{{PAGE_NUM}}` | Dense text page with an inset pull quote. |
| `04a_content_lead.svg` | Lead Page | `{{SECTION_NAME}}`, `{{PAGE_TITLE}}`, `{{DROP_CAP}}`, `{{LEAD_TEXT}}`, `{{SIDE_TITLE}}`, `{{SIDE_BODY}}`, `{{FOLIO_LINE}}`, `{{PAGE_NUM}}` | Lead paragraph with drop cap and a narrow side note. |
| `04b_content_spread.svg` | Sidebar Spread | `{{SECTION_NAME}}`, `{{PAGE_TITLE}}`, `{{MAIN_BODY}}`, `{{SIDE_TITLE}}`, `{{SIDE_BODY}}`, `{{SIDE_NOTE}}`, `{{FOLIO_LINE}}`, `{{PAGE_NUM}}` | Full-width headline under a full-width head rule, wide main column, and a tinted sidebar panel starting below the rule, with a source note pinned to the panel foot. |
| `04c_content_quote.svg` | Pull Quote | `{{SECTION_NAME}}`, `{{QUOTE_TEXT}}`, `{{ATTRIBUTION}}`, `{{CONTEXT}}`, `{{FOLIO_LINE}}`, `{{PAGE_NUM}}` | Full-page pull quote with a gold side rule. |
| `05_ending.svg` | Colophon | `{{CLOSING_MESSAGE}}`, `{{CONTACT_LINE}}`, `{{CREDIT_LINE}}` | Closing colophon with masthead band and navy foot band. |

## VI. Assets

| Asset | Path | Usage |
| --- | --- | --- |
| Kemenkeu logo (color) | `images/kemenkeu_logo.png` | Cover masthead and colophon. |
| Kemenkeu logo (SVG source) | `images/kemenkeu_logo.svg` | Source for the PNG; not placed directly. |
| Kemenkeu logo (mono) | `images/kemenkeu_logo_mono.svg` | Optional single-color use on tinted panels. |

The logo is placed as an `<image>` on the layout layer, never as a slide placeholder, so it repeats on every page that uses the layout without becoming editable content.

## VII. Placeholder Overrides

None. Every page follows the standard placeholder convention.
