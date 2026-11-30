<!-- ppt-master-schema: design-spec/v1 -->
# The Next Stop for EV Growth - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | The Next Stop for EV Growth: 2026–2028 OEM Market Priority Decisions |
| Canvas Format | PPT 16:9 (1280 × 720) |
| Page Count | 14 |
| Primary Language | zh-CN |
| Target Audience | EV makers' executive teams and heads of overseas business/strategy; they know their home market well but have only fragmented impressions of each overseas market's real growth rates and structural shifts |
| Communication Intent | First give the judgment—the global EV increment is shifting from Europe and the US toward emerging markets, and PHEV is the ice-breaker product for low-penetration markets—then prove it point by point with IEA data, and finally ask management to decide on market priorities and product-portfolio rhythm for 2026–2028 |
| Desired Audience Outcome | Management accepts the three factual judgments of "the US stalls, Europe diverges, emerging markets accelerate", approves the three-tier market priorities and the PHEV-first product rhythm, and assigns the three things to deliver this quarter |
| Core Message / Ask / Action | Global EVs reached 21 million units in 2025 with a 25% penetration rate, but the increment structure has changed: US sales fell for the first time, Europe rebounded on the UK and Germany, and emerging markets outside China surpassed Europe in increment for the first time. Incremental investment for 2026–2028 should be tiered as "cultivate China, select Europe, grab the beachhead in Southeast Asia/Latin America/India, hold the line in the US", with PHEV opening low-penetration markets |
| Delivery Context | Primarily a management discussion document read ahead: circulated as pre-reading before the meeting, then walked through page by page by the strategy lead and discussed live; each page must stand on its own |
| Artifact Afterlife | Archived as a decision record and updatable quarterly with same-basis data; the figures and sources must withstand interrogation |
| Reading Mode | text (document density: 14px body, consulting-document convention) |
| Content Strategy | All facts and numbers come from the imported IEA workbook; conclusions, tiers and the roadmap are derived from these numbers, with derivation formulas written in the notes; no facts beyond the workbook are introduced |
| Design Style | McKinsey-style consulting decision document: pyramid argument + a restrained Swiss-grid layout, with action titles, numbered charts, a source line on every page, a tracker and page numbers |
| AI Image Acquisition Path | not applicable |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — workflow default (proactive policy true); the notes carry derivation formulas and presentation conventions |
| Custom Animations | enabled — explicit user instruction (the example library requires custom animations in every example); object-level animation + Morph hand-offs |
| Narration Audio | disabled — workflow default |
| Created Date | 2026-09-05 |

- **Template Application**: Uses the installed mbb-consulting method template (inheriting its argument method from consulting-decision, with visuals changed to the document-density convention): an answer-first argument chain (answer → key supports → page message → evidence), keeping fact/assumption/inference/recommendation as four separate statement types, and one action title per page; its swiss-minimal visual seed is extended here into a consulting-document convention (see §III), with pages as freely designed flat structures and no template prototypes or native structures introduced.

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | PPT 16:9 |
| Dimensions | 1280 × 720 |
| viewBox | `0 0 1280 720` |
| Margins | Top 56 / bottom 48 / left 56 / right 56 |
| Content Area | x 56–1224, y 56–648; title zone y 56–120, body zone y 140–620, footer (source line + page number) y 656–690 |

## III. Visual Theme

### Theme Style

- **Mode**: pyramid
- **Visual style**: custom
- **Visual Style References**: swiss-minimal
- **Visual Style Behavior**: A black-on-white consulting decision document, at document density rather than presentation density (14px body ≈ 10.5pt, consistent with the 11–12pt consulting convention). One action title of at most two lines (a declarative sentence stating the "so what") sits at the top of each page, followed by a gray unit/subtitle line and a dark thin horizontal rule; the top right holds the tracker and a "Discussion Draft" sticker, the footer carries numbered footnotes plus the source line, and the bottom right holds the page number; the left two-thirds of the body area holds two or three evidence panels side by side (each with a bold subtitle, unit line, direct labels and CAGR notes in parentheses), while the right third is a numbered "Key Messages" bullet column, with numbered dot callouts on the charts mapping to the bullets; all surfaces are perfectly flat, separated only by hairlines (1px gray) and white space, with no cards, rounded corners, shadows or gradients; color is purely semantic: navy for the main series and titles, electric blue only for the one number or series the page wants the reader to see, and gray for the rest; dark full-bleed appears only on the cover and chapter pages; tables are thin-rule tables with right-aligned figures in a monospaced face; the type hierarchy relies on weight and size, not decoration.
- **Theme**: A decision document with the answer in the title—reading only the 14 titles lets you restate the conclusion, and below them lies the page-by-page evidence
- **Tone**: Calm, precise, restrained; every sentence traces back to a cell or a formula in the workbook

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #FFFFFF | Page base color |
| Secondary background | #F2F2F2 | Alternating row fill in appendices and tables, light section fills on chapter pages |
| Primary | #051C2C | Titles, main series (China/global), cover and chapter-page full-bleed |
| Accent | #2251FF | The page's single emphasis: the number, series or table row under discussion |
| Secondary accent | #8FB8FF | Secondary series (Europe/PHEV etc.) and the light tint of the accent |
| Body text | #333333 | Body copy, table body text |
| Secondary text | #7F7F7F | Source lines, page numbers, tracker, axis labels, annotations |
| Divider | #B7B7B7 | Rule under the title, table header rules |
| Grid | #E3E3E3 | Chart gridlines, table row rules |
| Surface | #F7F7F7 | Chart backplates, conclusion boxes (surface only, no border) |
| Negative | #B3261E | The sole warning color for decline/risk (US sales decline, risk triggers) |

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Sans-serif / bold, for the authority of action titles | Microsoft YaHei | Arial | sans-serif |
| Body | Sans-serif / regular, compact and readable | Microsoft YaHei | Arial | sans-serif |
| Data | Sans-serif / tabular figures, aligned for right-justified columns | Arial | Arial | sans-serif |

- **Title stack**: Microsoft YaHei
- **Body stack**: Microsoft YaHei
- **Data stack**: Arial
- **Role rationale**: `data` is used for chart values, axis labels, table figure columns and hero numbers, since Arial's tabular figures align neatly in right-justified columns; Chinese labels still use Body.

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 14 |
| Title | 24 |
| Subtitle | 14 |
| Lead | 16 |
| Annotation | 12 |
| Footnote | 10 |
| Display | 40 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: Read the action title first, then the number or series marked in electric blue, and only then the rest of the chart and the source line
- **Composition tendency**: The title zone is fixed at the top of the page; the body area lays out one to three evidence blocks across the 12-column grid, with charts in large blocks and key-message bullets in a narrow column; conclusion and recommendation pages use numbered lists spanning the full width
- **Cross-page continuity**: The tracker, the rule under the title, the source line and the page number are the four fixed elements; chart numbering is continuous; region colors are fixed (China navy, Europe light blue, US gray, emerging markets electric blue); Morph hand-offs: the global bars on P03 carry into the regional stacked bars on P04, and the emerging-market bars on P07 carry into the first row of the priority table on P10
- **Spacing posture**: Evidence pages dense, conclusion and recommendation pages breathing, cover/chapter/appendix anchor
- **Spacing anchors**: page margin 48; block gap 20; column gutter 24; corner radius 0; body leading 20

## VI. Icon Usage Specification

- **Primary bundled library**: none

| Icon Path | Suitable Scenarios |
| --- | --- |

## VII. Visualization Reference List

| Page | Family | Template | Usage |
| --- | --- | --- | --- |
| P03 | chart | dual_axis_line_chart | Global EV sales 2015–2025 (bars, left axis) and penetration rate (line, right axis) |
| P04 | chart | stacked_bar_chart | Global sales 2020–2025 stacked by China/Europe/US/rest |
| P05 | chart | line_chart | Penetration trends in the US, Japan and Europe, 2019–2025 |
| P06 | chart | horizontal_bar_chart | 2025 penetration in major European countries and the two-year change |
| P07 | chart | grouped_bar_chart | Emerging-market penetration, 2023 vs 2025 |
| P08 | chart | stacked_area_chart | Global BEV and PHEV sales stacked, 2019–2025 |
| P09 | chart | waterfall_chart | STEPS-scenario increment from 2025→2035 broken down by region |
| P10 | table | comparison_matrix | Three-tier market priorities: each market's 2025 sales, penetration, 2035 scenario and entry mode |
| P12 | table | record_table | Risk register: risk, trigger indicator, impact, response |
| P14 | table | metric_table | Appendix: regional sales and penetration, 2020–2025 |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Filename**: match each SVG filename under `notes/`
- **Content**: Write three parts in each page's notes: the one sentence the reader should remember; the formula and source-table position (sheet/row/column) for every computed value on the page; and the transition line to use when presenting. Cite only facts from the workbook and add no outside information
- **Total duration**: 20 minutes (14 pages; 1.5 minutes each for evidence pages, 2 minutes each for conclusion and recommendation pages)
- **Notes style**: formal
- **Presentation purpose**: Give the judgment first and then prove it point by point, and finally ask management to decide on market priorities and product-portfolio rhythm for 2026–2028
