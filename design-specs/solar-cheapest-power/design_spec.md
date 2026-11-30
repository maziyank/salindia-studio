<!-- ppt-master-schema: design-spec/v1 -->
# Why Solar Became the Cheapest Electricity - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | Why Solar Became the Cheapest Electricity |
| Canvas Format | PPT 16:9 (1280×720) |
| Page Count | 15 |
| Primary Language | zh-CN |
| Target Audience | Decision-makers in energy, power, and industrial investment and their staff: familiar with the term LCOE, but most hold pricing views frozen at 2018–2020, and need to make judgments on project initiation, procurement, and grid-connection sequencing |
| Communication Intent | Correct outdated price perceptions with one conclusion first, then explain with structured evidence where the cheapness comes from; then proactively expose two counter-facts — the cost curve bottomed out and turned up in 2021, and the real constraint lies on the grid side; finally push decision-makers to shift attention and budget from "buying cheap modules" to "buying dispatchability and grid-connection location". Persuasion and decision first, information completeness second |
| Desired Audience Outcome | Decision-makers can state the causal mechanism of the cost decline (learning rate), can point out that the cost center has shifted away from modules, can explain why LCOE actually rose after 2021, and accept the judgment that "the constraint is grid connection and consumption, not price", and thus rank grid-connection location and dispatchability ahead of module price in their next investment prioritization |
| Core Message / Ask / Action | Solar is already the cheapest new power source in most markets, but it will not automatically keep getting cheaper; what now determines project value is no longer module price, but grid-connection location and dispatchability |
| Delivery Context | Primarily a live 25-minute decision-meeting presentation with a speaker; secondarily a judgment memo for independent reading after the meeting |
| Artifact Afterlife | Retained as the judgment basis for investment and procurement prioritization discussions; its data conventions can be directly cited and reviewed |
| Reading Mode | balanced |
| Content Strategy | No user materials; all facts come from the imported research pair; conflicting conventions are written side by side, with no averaging and no cross-convention conversion; missing data is written as NO DATA |
| Design Style | pyramid × swiss-minimal: conclusion-first consulting-style argument, paired with a strict Swiss grid, a single accent color, and large, precise typography |
| AI Image Acquisition Path | not applicable |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — workflow default (final Stage-2 proactive value `true`, no later explicit instruction) |
| Custom Animations | enabled — explicitly required by the user in the brief ("custom animations must be done: at least 2 groups of Morph with hand-off objects; entrances follow the reading path; framework consistent across the whole deck") |
| Narration Audio | disabled — workflow default (final Stage-2 proactive value `false`, user did not request voiceover) |
| Created Date | 2026-09-04 |

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | PPT 16:9 |
| Dimensions | 1280 × 720 |
| viewBox | `0 0 1280 720` |
| Margins | 72px on all sides (grid outer margin) |
| Content Area | x 72–1208, y 72–648 (1136 × 576) |

## III. Visual Theme

### Theme Style

- **Mode**: pyramid
- **Visual style**: swiss-minimal
- **Theme**: A cost argument built on a twelve-column grid. The whole deck uses the same module (12 columns × 84px column width + 24px gutter) as its compositional skeleton, with two pages drawing the grid lines themselves as visible structure; each page carries its visual weight with one large, precise geometric plane or one architectural-scale number, and red serves only as punctuation.
- **Tone**: Restrained, precise, with no room for decoration; the voice is a consultant delivering a judgment in a boardroom, not a popular-science explainer.

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #FFFFFF | Main field, nearly all white across the deck; negative space carries the same weight as content |
| Secondary background | #F2F2F2 | Grid-block fill, also serving as the panel background for charts and tables (this deck defines no separate surface role, to avoid two grays of nearly equal value) |
| Primary | #111111 | Near-black: titles, large geometric planes, primary data series — the true "primary color" in a Swiss deck |
| Accent | #C8102E | The sole accent color: key numbers, inflection points, a single 4px rule line; used as punctuation, not decoration |
| Secondary accent | #6E6E6E | Mid-gray: comparison series, secondary data, the side being compared |
| Body text | #1A1A1A | Body text and labels |
| Secondary text | #6E6E6E | Annotations, source lines, footers, captions |
| Divider | #D4D4D4 | Separating rule lines and table rules |
| Grid | #E8E8E8 | Chart gridlines and visible grid module lines, lighter than divider |

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Neo-grotesque: neutral, precise, sans-serif, with hierarchy opened up through weight and scale | Microsoft YaHei | Arial | sans-serif |
| Body | Regular weight of the same family, small and precise | Microsoft YaHei | Arial | sans-serif |
| Display | Heavy grotesque at architectural scale, reserved for numbers and section ordinals | Arial Black | Arial Black | sans-serif |
| Numeral | Same as Display, used for large section ordinals | Arial Black | Arial Black | sans-serif |
| Data | Tabular lining figures, keeping chart scales and table values legible | Arial | Arial | sans-serif |

- **Title stack**: `"Microsoft YaHei", Arial, sans-serif`
- **Body stack**: `"Microsoft YaHei", Arial, sans-serif`
- **Display stack**: `"Arial Black", "Microsoft YaHei", sans-serif`
- **Numeral stack**: `"Arial Black", "Microsoft YaHei", sans-serif`
- **Data stack**: `Arial, "Microsoft YaHei", sans-serif`
- **Role rationale**: Display / Numeral use Arial Black, because the swiss-minimal "architectural-scale huge number" is a recurring compositional skeleton in this deck (cover comparison numbers, three section ordinals, five hero numbers), a role the neutral body family cannot carry; Data leads with Arial because the scales, values, and years of eight native charts and one native table are all Latin numerals, requiring tabular lining figures rather than the digit forms of a CJK family.

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 24 |
| Title | 44 |
| Subtitle | 32 |
| Lead | 30 |
| Annotation | 18 |
| Footnote | 16 |
| Display | 96 |
| Numeral | 160 |
| Data | 20 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: Each page is read from the assertion title in the top-left, then handed down or right to a geometry-led plane that dominates the layout (chart, table, huge number); red punctuation marks the single value on that page meant to be remembered.
- **Composition tendency**: Asymmetric division with content aligned to the same axis; exactly one architectural-scale element per page (large geometric plane / huge number / full-width chart); pages intentionally leaving 40–60% negative space alternate with information-dense pages.
- **Cross-page continuity**: Titles are always top-left aligned at x=72; a 4px accent rule line recurs beneath the title and varies in length by page role; section ordinals use the same Numeral role; the footer source line is always left-aligned at y≈672.
- **Spacing posture**: Varied: anchor and breathing pages have generous white space, while dense pages are compact within the grid but never cross the gutters.
- **Spacing anchors**: page margin 72px; block gap 32px; column gutter 24px; corner radius 0px (Swiss square corners — a radius of 0 is this deck's identity); body leading 36px.

## VI. Icon Usage Specification

- **Primary bundled library**: tabler-outline
- **Stroke Width**: 1.5
- **Brand-logo library**: none (no companies, products, or services requiring real brand marks appear in the content)

| Icon Path | Suitable Scenarios |
| --- | --- |
| icons/tabler-outline/solar-panel.svg | Solar panel itself, generation-side theme marker |
| icons/tabler-outline/building-factory-2.svg | Manufacturing, capacity, supply chain |
| icons/tabler-outline/battery-3.svg | Storage, battery costs |
| icons/tabler-outline/plug-connected.svg | Grid connection, hookup, grid interconnection |
| icons/tabler-outline/clock.svg | Wait time, queueing, time cost |
| icons/tabler-outline/trending-down.svg | Falling costs, price decline |
| icons/tabler-outline/trending-up.svg | Cost rebound, reverse trend |
| icons/tabler-outline/alert-triangle.svg | Boundary conditions, metric caveats, counter-facts |
| icons/tabler-outline/link.svg | Source links |
| icons/tabler-outline/arrow-narrow-right.svg | Pointer from judgment to recommendation |

## VII. Visualization Reference List

| Page | Family | Template | Usage |
| --- | --- | --- | --- |
| P02 | chart | line_chart | Show seventeen years of year-by-year change in solar LCOE and the 2021 inflection point |
| P03 | chart | horizontal_bar_chart | Compare the cost ranges of ten new power sources under the same convention |
| P06 | chart | area_chart | Show the magnitude of module price collapse by year |
| P09 | chart | stacked_bar_chart | Compare the five line-item components of system cost in 2010 and 2024 |
| P10 | chart | line_chart | Show the range trajectory of storage levelized cost of energy, 2020–2026 |
| P12 | chart | column_chart | Compare median grid-connection wait times across three years |
| P13 | chart | grouped_bar_chart | Compare year-over-year change in same-month negative-price hours across four European markets |
| P14 | table | comparison_matrix | Side-by-side comparison of four institutions' LCOE conventions by region, subsidy, unit, and latest value |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Filename**: match each SVG filename under `notes/`
- **Content**: Open each page with that page's judgment sentence, then add supporting facts in flowing prose; state the data conventions (which institution, which region, whether subsidies are included, which year's dollars) clearly in speech, and fill in the qualifications not written on the page through the narration; introduce no facts beyond the source texts; read percentages and currency expansively in spoken Chinese style
- **Total duration**: About 25 minutes, 15 pages averaging 90–110 seconds each; anchor and breathing pages shorter, data pages longer
- **Notes style**: Conclusion-driven, restrained, with authority — the tone of a consultant delivering a judgment at a decision meeting
- **Presentation purpose**: First correct outdated price perceptions and explain the mechanism of the cost decline, then proactively expose the cost-curve turn and grid-side constraints, and finally push decision-makers to shift budget from module price toward grid-connection location and dispatchability
