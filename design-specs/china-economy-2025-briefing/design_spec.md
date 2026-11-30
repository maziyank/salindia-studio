<!-- ppt-master-schema: design-spec/v1 -->
# nbs_2025_communique_briefing - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | nbs_2025_communique_briefing |
| Canvas Format | ppt169 (1280 × 720) |
| Page Count | 17 |
| Primary Language | zh-CN |
| Target Audience | Ordinary readers without a statistics background who want to understand "what China's economy looked like in 2025" within 15 minutes; they are familiar with news terms such as GDP, employment, and housing prices, but are unclear about the magnitude, caliber, and interrelationships of these figures |
| Communication Intent | Report and explain first: lay out the official figures from the "2025 Statistical Communiqué on National Economic and Social Development" in the order of "aggregate and structure → population and people → three faces of demand → external sector and energy → innovation and livelihood," so readers build a frame of reference; then let readers judge the direction for themselves, without drawing conclusions on their behalf |
| Desired Audience Outcome | After reading, the audience can state 5 key figures of China's economy in 2025 (total GDP and growth rate, total population and change, urbanization rate, household income, foreign trade volume) and 3 main trends (growth falling quarter by quarter yet reaching 5.0% for the year, population continuing to decline negatively while urbanization keeps advancing, investment contracting while consumption and foreign trade hold up) |
| Core Message / Ask / Action | In 2025, China's total economic output was 140,187.9 billion yuan, up 5.0% year on year; even as the population shrank by 3.39 million and fixed asset investment fell 3.8%, consumption, foreign trade, and new quality productive forces together supported this growth rate |
| Delivery Context | A reader-led self-reading briefing, mainly read on screen; it can be paged through as quick background material before a meeting, with no on-site presenter |
| Artifact Afterlife | Archived and shared; every figure must be traceable to the original communiqué, and the last page gives the official source link |
| Reading Mode | balanced |
| Content Strategy | Stay close to the source: all values, calibers, and units are fully consistent with the communiqué, with no rewriting, no unit conversion, and no extrapolation; figures absent from the communiqué are marked NO DATA. The page structure may be freely reorganized, rearranging the communiqué's twelve chapters into a reader-perspective narrative order |
| Design Style | Data-journalism briefing: publication-grade information density + a neutral declarative tone; serif titles carry authority, sans-serif body text and serif figures carry precision, and charts are the spine of the layout |
| AI Image Acquisition Path | not applicable |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — final Stage-2 proactive policy |
| Custom Animations | enabled — explicit user instruction (at least 2 Morph pairs + entrance-family entrances) |
| Narration Audio | disabled — final Stage-2 proactive policy |
| Created Date | 2026-09-04 |

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | ppt169 |
| Dimensions | 1280 × 720 |
| viewBox | `0 0 1280 720` |
| Margins | top 56 / bottom 52 / left and right 64 |
| Content Area | x 64–1216, y 56–668 (usable width 1152, usable height 612) |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Mode References**: briefing
- **Mode Behavior**: neutral, complete, scannable. Page titles state the subject rather than a thesis ("Three Industries: Structure and Contribution," not "Services Propped Up Growth"); each page's core message says what this page lays out, not what it proves. Facts at the same level are presented with equal weight, and a number is enlarged only when the communiqué itself singles it out. Chapters are grouped from the reader's perspective with group labels, so the order is predictable. The whole deck creates no turns, sets no suspense, and draws no conclusions for the reader; the only exception is the cover hook and the closing points, which restate rather than add judgments.
- **Visual style**: custom
- **Visual Style References**: data-journalism
- **Visual Style Behavior**: publication-grade density. A multi-column grid carries charts and data tables, and the chart is the spine of the page — the layout is arranged around the visualization rather than tucking charts into card boxes; hairline dividers replace heavy cards, and full-width rule lines drop into the statistical band; the sidebar cuts into the grid to carry calibers and annotations; small-multiple strips replace a single large chart. Decoration is limited to one accent rule line and restrained annotations. Numbers are colored by meaning (up / down / focus), and charts use a single-hue scale rather than a rainbow. The overall look is flat, with no glow and no decorative shadows.
- **Theme**: the paper-print feel of an official statistical communiqué — warm white paper ground, deep ink-blue body text, brick red marking key points and declines, deep green marking increases; a thin source footnote line in the bottom-right corner of each page forms the cross-page motif.
- **Tone**: calm, restrained, verifiable.

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #F4F1EA | Warm white publication paper ground, the large-area field of the full page |
| Secondary background | #FFFFFF | Raised surfaces of data tables, sidebars, and statistical bands |
| Primary | #123B57 | Deep ink blue: titles, main chart series, body emphasis |
| Accent | #C0392B | Brick red: key numbers, declines and contraction values, the single accent rule line |
| Secondary accent | #2E6F4E | Deep green: increase values, second data series |
| Body text | #1F2A30 | Body text and table text |
| Secondary text | #5F6B72 | Explanations, axis labels, captions |
| Divider | #CFC7B8 | Hairline dividers, table row lines, page rule lines |
| Surface | #FFFFFF | Panel raised (same value as Secondary background, different semantics: surface is used for chart bases) |
| Grid | #E4DED0 | Chart grid lines, lighter than the divider |
| Positive | #2E6F4E | Semantic color for growth and improvement |
| Warning | #C98B2E | Neutrally concerning quantities (flat, caliber adjustments) |
| Negative | #C0392B | Semantic color for decline and contraction |

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Serif / publication authority | SimSun | Times New Roman | none |
| Body | Sans-serif / on-screen precision | Microsoft YaHei | Segoe UI | none |
| Display | Serif tabular figures / hero numbers of statistical publications | Times New Roman | Times New Roman | none |
| Data | Sans-serif tabular figures / aligned table and axis values | Arial | Arial | none |
| Annotation | Sans-serif / small-print explanations | Microsoft YaHei | Segoe UI | none |
| Footnote | Sans-serif / source lines | Microsoft YaHei | Segoe UI | none |

- **Title stack**: SimSun
- **Body stack**: Microsoft YaHei
- **Display stack**: Times New Roman
- **Data stack**: Arial
- **Annotation stack**: Microsoft YaHei
- **Footnote stack**: Microsoft YaHei
- **Role rationale**: Display and Data leave the body family because the whole deck's 10 charts + 3 data tables + each page's hero number are pure digit strings: hero numbers use Times New Roman to keep the serif sense of authority, while tables and axes use Arial; both are lining figures, and Georgia's old-style figures vary in height and are hard to read, so it has been abandoned; the two differ by more than 3× in size, so each needs its own anchor. The Data role carries only pure digits and Latin labels, while labels containing Chinese go to Annotation.

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 24 |
| Title | 42 |
| Subtitle | 32 |
| Annotation | 18 |
| Cover title | 84 |
| Display (hero number) | 72 |
| Lead | 30 |
| Data | 20 |
| Footnote | 16 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: the title and subject label in the top-left corner land first, the gaze travels down-right along the grid to the main visualization, and ends at the source footnote line in the bottom-right corner.
- **Composition tendency**: the chart as the spine — first fix the main column occupied by the visualization, then let text flow along its edge; hero numbers are sized to a full column; full-width rule lines cut the page into an upper narrative band and a lower statistical band; sidebars cut into the grid to carry calibers.
- **Cross-page continuity**: the source footnote line in the bottom-right corner recurs on every page; the subject label in the top-left corner (primary industry/population/consumption...) keeps the same position and font size; the deep ink-blue main series and brick-red key values stay stable throughout.
- **Spacing posture**: on the dense side, but constrained by the grid; the reading guide page and the key points page provide breathing room.
- **Spacing anchors**: page margin 64px, block gap 32px, column gutter 24px, corner radius 0px, body line height 36px.

## VI. Icon Usage Specification

- **Primary bundled library**: tabler-outline
- **Stroke Width**: 2

| Icon Path | Suitable Scenarios |
| --- | --- |
| icons/tabler-outline/chart-bar.svg | |
| icons/tabler-outline/chart-line.svg | |
| icons/tabler-outline/chart-pie.svg | |
| icons/tabler-outline/building-factory-2.svg | |
| icons/tabler-outline/plant-2.svg | |
| icons/tabler-outline/building-store.svg | |
| icons/tabler-outline/users.svg | |
| icons/tabler-outline/home.svg | |
| icons/tabler-outline/briefcase.svg | |
| icons/tabler-outline/coin.svg | |
| icons/tabler-outline/shopping-cart.svg | |
| icons/tabler-outline/building-bridge-2.svg | |
| icons/tabler-outline/ship.svg | |
| icons/tabler-outline/world.svg | |
| icons/tabler-outline/bolt.svg | |
| icons/tabler-outline/leaf.svg | |
| icons/tabler-outline/bulb.svg | |
| icons/tabler-outline/cpu.svg | |
| icons/tabler-outline/school.svg | |
| icons/tabler-outline/heartbeat.svg | |
| icons/tabler-outline/shield-check.svg | |
| icons/tabler-outline/file-text.svg | |
| icons/tabler-outline/link.svg | |
| icons/tabler-outline/trending-up.svg | |
| icons/tabler-outline/trending-down.svg | |

## VII. Visualization Reference List

| Page | Family | Template | Usage |
| --- | --- | --- | --- |
| P03 | chart | line_chart | The trajectory of year-on-year GDP growth across the four quarters along the time axis |
| P04 | chart | donut_chart | The shares of value added by the three industries in GDP |
| P05 | chart | waterfall_chart | How the percentage points contributed by each of the three demands add up to 5.0% |
| P06 | table | hierarchical_table | Year-end total population broken down layer by layer by urban/rural, gender, and age |
| P07 | chart | column_chart | Comparison of the absolute birth and death populations |
| P08 | chart | horizontal_bar_chart | Ranking of per capita disposable income across the five quintile income groups of national residents |
| P09 | chart | stacked_bar_chart | Total retail sales of consumer goods split two ways, by consumption type and by place of business |
| P10 | chart | horizontal_bar_chart | Positive and negative distribution of fixed asset investment growth by industry |
| P11 | chart | grouped_bar_chart | Export and import values placed side by side across four trade measures |
| P12 | table | metric_table | Export and import values of major countries and regions, with their growth rates and shares |
| P13 | chart | pie_chart | Composition of annual electricity generation by power source type |
| P14 | chart | column_chart | Ranking of growth rates of new quality productive forces-related industries and products |
| P15 | table | metric_table | Year-end number of participants in five social insurance programs and their increase over the previous year |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Filename**: match each SVG filename under `notes/`
- **Content**: one plain paragraph per page: first say what this page lays out, then read the numbers on the page in order, and finally state the caliber limitations. Numbers must be exactly consistent with the page, with no rounding, no conversion, and no facts beyond the communiqué; for pages marked NO DATA, explain in the notes why the figure is not given.
- **Total duration**: about 15 minutes (17 pages, averaging around 50 seconds each)
- **Notes style**: formal
- **Presentation purpose**: report and explain the official figures in the communiqué first, so readers build a frame of reference and judge the direction themselves
