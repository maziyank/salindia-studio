<!-- ppt-master-schema: design-spec/v1 -->
# Apple FY2025 Operating Review - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | apple_fy2025_review |
| Canvas Format | ppt169 (1280×720) |
| Page Count | 14 |
| Primary Language | zh-CN |
| Target Audience | Apple management and institutional investors; already familiar with the business and segment bases, and do not need the company introduced again |
| Communication Intent | First give the overall conclusion for FY2025, then explain the source of each major change item by item; expose the two structural contractions in the same position as growth; finally hand over three questions that management must answer. Reporting and exposing risk come first, and the decision request comes last |
| Desired Audience Outcome | After reading, viewers can state the true source of FY2025 growth (Services contributed 51.7% of the revenue increase and 77.6% of the gross profit increase), can point out the base effect in the +19.5% net income, can locate the two contractions in Greater China and Wearables, and have a judgment of their own on each of the three open questions |
| Core Message / Ask / Action | FY2025 is healthy in total (revenue $416,161 million, +6.43%), and quality has genuinely improved (gross margin 46.91%), but growth and gross profit are both concentrating toward Services, while risk concentrates in the two locatable areas of Greater China and Wearables; a substantial part of the +19.5% net income is a base effect caused by the FY24 one-time tax item, and excluding it gives +7.72% |
| Delivery Context | A management operating review meeting, mainly led by the presenter reading through; after the meeting, distributed as a retainable document that can be read offline |
| Artifact Afterlife | Reviewed and archived, and reused as the baseline for later quarterly reviews with the same page shapes |
| Reading Mode | balanced |
| Content Strategy | Faithful to the two source files, introducing no external facts; all ratios, growth rates, and shares are calculated in two or three steps from the source-table numbers, with their formulas written in the notes; any causality not covered by the source tables is marked "not determinable with the current basis" |
| Design Style | Ledger-style data review: neutral paper-white field, hairline grid, monospace table figures, and status colors that encode status only |
| AI Image Acquisition Path | not applicable |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — workflow default (final Stage-2 proactive policy keeps the default true) |
| Custom Animations | enabled — the user explicitly required animations.json to be written and ≥2 Morph pairs |
| Narration Audio | disabled — workflow default; the user did not request voiceover |
| Created Date | 2026-09-05 |

- **Template Application**: Mounts the operating-review Style method template and takes only its Direction / method section: it adopts the "result → variance → cause → commitment" review skeleton, fixed zones read by position (status zone / number zone / explanation zone), the page discipline of change amounts before original values, and the wording discipline of "omissions are as prominent as achievements, and if the basis is not traceable, state that it is undetermined"; tables use a fixed column contract (current / prior / change / change rate), and charts draw a comparison baseline where change is the point. The identity layer (colors, fonts, icons) is determined by this project itself; the template's Fallback palette serves only as a starting point for status mapping and is tightened to WCAG AA. This project has no "plan values"—the prior year's same period is always used as the comparison baseline and is labeled on every page; the owners and dates required by the template do not exist in the source data, so the "corrective actions" page is downgraded to an "open questions" page, without fabricating owner or date.

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | ppt169 |
| Dimensions | 1280 × 720 |
| viewBox | `0 0 1280 720` |
| Margins | 64px on all sides |
| Content Area | x 64–1216, y 64–656 (1152 × 592) |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Mode References**: briefing, pyramid
- **Mode Behavior**: Opens in briefing style—gives the current period's result directly, without restating background the audience already has; then closes each major change in pyramid fashion: what the variance is, which single cause explains most of it, where the evidence is, and what remains undetermined. Depth follows importance rather than layout symmetry: stable metrics get a single line, while moved metrics get the full chain. Page shapes stay stable across periods, so returning audiences can compare directly rather than re-learning the way around.
- **Visual style**: custom
- **Visual Style References**: data-journalism, swiss-minimal
- **Visual Style Behavior**: Ledger-style grid. On the paper-white field, hairline rules (rather than cards and shadows) divide the zones, columns and baselines are strictly aligned, and the page looks like a ledger you can audit cell by cell; each page fixes three zones—the assertion sentence at the top, the number/chart body in the middle, and the source-and-basis line at the bottom—whose positions do not change across pages. Zero decoration: no gradients, glow, rounded KPI cards, or dashboard shells, and status is double-encoded by color + shape/label. All numbers use the monospace family and are right-aligned, and columns are grouped by alignment rather than by containers. Whitespace is used to separate "result" from "explanation", not to dilute density.
- **Theme**: An auditable annual ledger—every number can be traced back to a specific row and column in the source table
- **Tone**: Restrained, direct, and does not soften bad numbers

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #FFFFFF | Neutral paper-white field for all pages |
| Secondary background | #F4F6F8 | Table grouping bands, scorecard cells, zone underlays |
| Primary | #1E293B | Primary text, titles, hairlines, and key figures |
| Accent | #2B6CB0 | The metric or driver currently under discussion (focus color) |
| Secondary accent | #2E7D5B | Achieved/improved status (on plan) |
| Body text | #1E293B | Body text |
| Secondary text | #64748B | Annotations, footnotes, source lines, axis labels |
| Divider | #D8DEE6 | Zone-dividing hairlines and table horizontal rules |

Additional reused semantic roles (deck-level anchors like the table above, projected into spec_lock):

| Role | HEX | Purpose |
| --- | --- | --- |
| Surface | #F4F6F8 | Same value as Secondary background, used as a panel lift |
| Grid | #E8EDF2 | Chart grid lines, lighter than Divider |
| Positive | #2E7D5B | Improvement/growth (same value as Secondary accent) |
| Warning | #8A5A12 | Watch items; the template Fallback's #B7791F darkened to 5.76:1 on white to meet AA |
| Negative | #B4342C | Contraction/decline; fixed mapping to the two contraction series, Greater China and Wearables |
| Series alt | #7BA7D4 | Second blue for categorical encoding, derived from Accent, used only in multi-series charts |

Status mapping is fixed throughout the deck: improvement = Positive + up triangle + `+` sign; watch = Warning + hollow square; contraction = Negative + down triangle + `−` sign. Color always appears paired with a shape or symbol, so it stays readable in grayscale printing.

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Compact neutral sans-serif, hierarchy built by weight and alignment | Microsoft YaHei | Microsoft YaHei | none |
| Body | Same family, neutral body text | Microsoft YaHei | Microsoft YaHei | none |
| Data | True monospace; table figures equal width and height, columns align digit by digit | Consolas | Consolas | none |
| KPI hero | Large figures, same family as Data to stay consistent with in-table figures | Consolas | Consolas | none |

- **Title stack**: `Microsoft YaHei`
- **Body stack**: `Microsoft YaHei`
- **Data stack**: `Consolas`
- **KPI hero stack**: `Consolas`
- **Role rationale**: Titles and body sharing one family is an explicit requirement of operating-review §V Typography Character (use one compact neutral sans-serif, with hierarchy coming from weight and alignment rather than containers); the second family `Data` exists separately because this deck has 9 native data objects and over a hundred numbers that need digit-by-digit alignment, and `Consolas` provides true monospace table figures. Chinese labels always use the Body family, while the `Data` family carries only numbers, percent signs, currency symbols, and Latin abbreviations. Both families use a single specific name, not a comma-separated stack.

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 24 |
| Title | 44 |
| Subtitle | 30 |
| Annotation | 18 |
| Cover title | 72 |
| Lead | 28 |
| KPI hero | 64 |
| Data | 24 |
| Footnote | 16 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: Top-down—the assertion sentence at the top lands the conclusion first, the middle puts the number supporting it at the largest size, and the bottom gives the basis and sources; horizontally, the "change amount" is placed further left than or larger than the "original value".
- **Composition tendency**: One dominant fact + a set of auditable supporting numbers per page; the chart occupies the main middle zone with its own comparison baseline, and explanatory text runs as a narrow column along the right side or bottom.
- **Cross-page continuity**: The top assertion-sentence band, the bottom source line, and the status-color mapping do not change across pages; the two carry-over objects—the Greater China color block and "416,161"—keep the same shape and color between adjacent pages.
- **Spacing posture**: variable by page rhythm—scorecard and question pages breathe, chart and detail pages are dense, and the cover and conclusion pages anchor.
- **Spacing anchors**: page margin 64px; block spacing 32px; column gutter 24px; corner radius 0px; body line height 1.55.

## VI. Icon Usage Specification

- **Primary bundled library**: tabler-outline
- **Stroke Width**: 2
- **Brand-logo library**: simple-icons (only for Apple's own brand marks)

| Icon Path | Suitable Scenarios |
| --- | --- |
| tabler-outline/trending-up | Improvement direction marker |
| tabler-outline/trending-down | Contraction direction marker |
| tabler-outline/chart-bar | Category hint for data/chart zones |
| tabler-outline/world | Pages related to geographic segments |
| tabler-outline/device-mobile | Pages related to hardware categories |
| tabler-outline/cloud | Pages related to the Services business |
| tabler-outline/coin | Pages related to profit and tax |
| tabler-outline/alert-triangle | Watch items and open questions |
| tabler-outline/target | Conclusions and action implications |
| tabler-outline/file-text | Sources and basis |
| tabler-outline/link | External link marker |
| tabler-outline/calendar-stats | Quarterly rhythm and seasonality |
| simple-icons/apple | Company mark on the cover and footer |

## VII. Visualization Reference List

| Page | Family | Template | Usage |
| --- | --- | --- | --- |
| P02 | table | metric_table | Gives the current-period standing of the nine core metrics for the full year at once, using the fixed column contract (FY2025 / FY2024 / change / change rate) |
| P03 | chart | waterfall_chart | Decomposes the total revenue increase into the two contributions of Products and Services, and closes the first and last values to the source-table total |
| P04 | chart | column_chart | Shows the absolute level of net sales across eight quarters and the Q1 peak rhythm |
| P05 | chart | column_chart | Eight-quarter column series of Services net sales, with the FY25 column labeled year-over-year, proving the growth is continuous rather than one-off |
| P05 | chart | line_chart | Two lines of Services and Products quarterly gross margin, making the order-of-magnitude gap visible at a glance |
| P05 | chart | stacked_bar_chart | Two 100% bars of revenue increase and gross profit increase, giving Services' share of the increase |
| P06 | chart | grouped_bar_chart | Side-by-side comparison of the five categories for FY2025 and FY2024, exposing the only contracting item |
| P07 | chart | stacked_bar_chart | Composition and total of the five regions across eight quarters, both readable at once |
| P08 | chart | line_chart | The Greater China trend across eight quarters, to judge whether it is a direction or a fluctuation |
| P09 | table | comparison_matrix | Metrics × eight quarters of P&L summary, letting rate values be compared column by column across periods |
| P11 | chart | line_chart | The relative movement of the R&D and SG&A expense-rate lines across eight quarters |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

This deck has `image_usage: none`. The user explicitly required no AI-generated images and no web-image search; all evidence is numeric, and no page presents a real subject, venue, product, or on-site state as evidence, so there is not a single row of image resources to prepare. Decorative lettering candidates are likewise zero—the user's "no AI-generated images" is an explicit prohibition, so that rule is not activated.

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Filename**: match each SVG filename under `notes/`
- **Content**: Each page's notes explain three things—what this page establishes, the formula and intermediate numbers for every calculated value on the page (for example "Services share of increase = 12,989 ÷ 25,126 = 51.7%"), and which row of which sheet the page's numbers come from. For any causality that the source tables cannot support, the notes explicitly state "not determinable with the current basis". Do not restate the page text.
- **Total duration**: about 18–22 minutes (14 pages, averaging 80–95 seconds each)
- **Notes style**: formal
- **Presentation purpose**: First give the overall conclusion for FY2025, then explain the source of each major change item by item; expose the two structural contractions; finally hand over three questions that management must answer
