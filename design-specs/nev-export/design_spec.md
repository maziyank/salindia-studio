<!-- ppt-master-schema: design-spec/v1 -->
# nev_export_bilingual_zh_en - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | nev_export_bilingual_zh_en |
| Canvas Format | PPT 16:9 (1280×720) |
| Page Count | 15 |
| Primary Language | zh-CN |
| Target Audience | Half Chinese colleagues (industry research, sales and strategy) and half overseas partners (distributors and joint-venture parties); both sides know the auto industry but differ in their grasp of Chinese statistical conventions, corporate reporting conventions and policy details |
| Communication Intent | First use public data to explain the scale and structure of China's 2025 NEV exports overseas; then explain how tariffs and localization change the way of going overseas; finally align on the directions both sides can jointly assess for 2026. Reporting and explanation come first, no investment advice |
| Desired Audience Outcome | Chinese and foreign parties can describe the 2025 overseas landscape with the same clearly defined figures, can state the causal relationship between tariffs and building plants overseas, and reach consensus that "the increment's center of gravity shifts from whole-vehicle exports to overseas production" |
| Core Message / Ask / Action | China's 2025 NEV exports doubled to 2.615 million units (CAAM definition), but the growth pattern has shifted from "selling whole vehicles" to "building cars and networks locally"; 2026's increment depends on overseas capacity and the price-undertaking mechanism |
| Delivery Context | Primarily a 30-minute bilingual industry meeting presented live by a speaker (projection); secondarily briefing material both sides read independently after the meeting |
| Artifact Afterlife | Serves as the fact baseline shared by both sides and a citation resource for follow-up cooperation discussions; must be traceable to the source institution and year |
| Reading Mode | balanced |
| Content Strategy | Balanced default (user stated no preference on sourcing): reorganize the facts from the research supplement according to this briefing's communication goals, keeping all substantive content and definitional qualifications, without introducing facts beyond the research |
| Design Style | Direction 1 "Bilingual Gazette" — a data-journalism grid gazette, with Chinese primary lines and English secondary lines layered in pairs |
| AI Image Acquisition Path | auto |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — workflow default (Stage 2 proactive notes default to true, user did not object) |
| Custom Animations | enabled — user explicitly requested "custom animations and Morph" (object-level animation + inter-slide Morph transitions) |
| Narration Audio | disabled — workflow default (user did not request narration audio) |
| Created Date | 2026-09-12 |

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | PPT 16:9 |
| Dimensions | 1280 × 720 |
| viewBox | `0 0 1280 720` |
| Margins | Top 56 / Bottom 64 / Left and right 72; the bottom 64 includes the persistent source bar |
| Content Area | x 72–1208 (width 1136), y 56–656 (height 600) |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Mode References**: briefing, pyramid
- **Mode Behavior**: The opening slide of each part gives one quotable judgment sentence (pyramid's conclusion-first), the slides within a part lay out facts and definitions in briefing's equal-weight scannable manner, and titles are written as judgments rather than topic words; the ending distills the judgments of the four parts into issues both sides can use together, offering no investment advice.
- **Visual style**: custom
- **Visual Style References**: data-journalism, swiss-minimal, editorial
- **Visual Style Behavior**: data-journalism handles multi-column evidence density, micro captions and the persistent source bar; swiss-minimal handles the 12-column hard grid, generous whitespace and near-zero ornament, so that bilingual content on the same page is layered by grid and fine rule lines rather than color blocks; editorial handles the intertextual hierarchy of Chinese serif titles and Latin serif subtitles, fine rule lines and sidenotes. Chinese primary lines and English secondary lines are always paired one above the other, with the English line marked as the secondary layer by a smaller size, secondary text color and a 0.5px hairline on its left edge, never by a separate color block.
- **Theme**: Export yearbook — a gazette-style grid carries two languages, Chinese above and English below in the same column, with numbers and sources always present and citable
- **Tone**: Restrained, verifiable, citable by both sides; no triumphalist narrative, no downplaying of barriers

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #FFFFFF | Main page ground, gazette paper feel |
| Secondary background | #F2F4F7 | Ground for data panels, tables and definition boxes |
| Primary | #0E3A66 | Chinese titles, main grid lines, structural text |
| Accent | #D4541E | Key numbers, growth direction and the page's focal point (only one primary focus per page) |
| Secondary accent | #2E7D8F | Secondary data series, overseas capacity and network-related information |
| Body text | #1B2430 | Chinese body text |
| Secondary text | #5C6673 | English secondary lines, notes, captions |
| Divider | #D8DEE6 | Column hairlines, table borders |
| Surface | #FAFBFC | Raised panel layer, lighter than secondary background |
| Grid | #E8ECF1 | Chart grid and hairlines, lighter than divider |
| Positive | #2E7D32 | Year-on-year growth, positive change |
| Negative | #C62828 | Year-on-year decline, tariffs and barriers |
| Warning | #F57C00 | Mechanisms not yet in force, pending confirmation (price undertakings) |

### AI Image Strategy

- **Image Rendering**: custom
- **Image Rendering References**: editorial, minimalist-swiss
- **Visual**: Flat vector editorial illustration — simplified geometric blocks and 1.5px outlines portray the ro-ro terminal, plant and charging arrays; flat with no gradients, light-colored blocks under a single light direction, containing no real brand marks, logos or text
- **Mood**: Restrained industry-yearbook illustration, like the explanatory art beside an Economist chart page, not an advertiser's key visual
- **Image Rendering Behavior**: editorial handles the block distillation and explanatory composition of magazine infographics, while minimalist-swiss handles generous whitespace, hard edges and near-zero ornament; lines are uniform 1.5px dark-blue outlines, texture is flat color blocks with an 8% primary-color soft shadow, depth comes from overlapping blocks rather than gradients, material is uniformly matte paper, and the mood is quiet and citable.

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Serif / gazette authority | SimSun | Cambria | serif |
| Body | Sans-serif / readable on screen | Microsoft YaHei | Cambria | sans-serif |
| En title | Serif / Latin subtitle | Cambria | Cambria | serif |
| En body | Serif / Latin secondary lines and all numbers | Cambria | Cambria | serif |
| Display | Serif / cover and section display type | SimSun | Cambria | serif |

- **Typography upgrade (Reference)**: If the target machine is confirmed to have Source Han Serif installed, the Chinese title can be upgraded from SimSun to Source Han Serif SC; keep SimSun until confirmed.
- **Title stack**: SimSun
- **Body stack**: Microsoft YaHei
- **En title stack**: Cambria
- **En body stack**: Cambria
- **Display stack**: SimSun
- **Role rationale**: Bilingual same-page layout makes the two Latin text lines structural roles (the subtitle line on every page title + the English line of every bullet point), so the Latin face is declared separately as two recurring roles, `en_title` / `en_body`, and all numbers across the deck go through that Latin face (Cambria has lining figures), avoiding the character-width and baseline drift that the Chinese face causes when rendering Western numerals; stop at three type families, introducing no fourth.

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 22 |
| Title | 40 |
| Subtitle | 28 |
| Annotation | 17 |
| Display | 64 |
| Lead | 26 |
| Footnote | 14 |
| En title | 24 |
| En body | 18 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: judgment sentence at top left → evidence (chart/table/number) to the right or below → source bar at the bottom; within the same column Chinese is always above and English below, so a reader who picks a language only needs to scan one column vertically
- **Composition tendency**: bilingual paired layering on a 12-column hard grid; one focal number or one evidence object per page, with the rest as support columns; part opening slides mark the part number and bilingual part name in the top right
- **Cross-page continuity**: persistent elements are the header hairline rule, the top-right part index, and the bottom source bar (institution + year); Morph page pairs preserve the position and naming of the same data object, changing only its state
- **Spacing posture**: variable by page rhythm — dense pages use two or three parallel columns, breathing pages keep only a single central argument axis
- **Spacing anchors**: page margin 72px; block gap 28px; column gutter 32px; corner radius 0px (gazette hard edges); body line height 34px

## VI. Icon Usage Specification

- **Primary bundled library**: chunk-filled

| Icon Path | Suitable Scenarios |
| --- | --- |
| icons/chunk-filled/ship.svg | Whole-vehicle exports, ro-ro shipping, total overseas volume |
| icons/chunk-filled/factory.svg | Overseas plants, local production, capacity |
| icons/chunk-filled/truck.svg | Commercial vehicles and logistics, delivery |
| icons/chunk-filled/plug.svg | Charging and energy-replenishment networks |
| icons/chunk-filled/globe.svg | Destination markets, regional distribution |
| icons/chunk-filled/map-pin.svg | Specific countries and plant locations |
| icons/chunk-filled/chart-bar.svg | Quantity comparison and ranking |
| icons/chunk-filled/chart-line.svg | Annual series and growth rate |
| icons/chunk-filled/table.svg | Definition comparison and company comparison |
| icons/chunk-filled/percent.svg | Tax rate, share, year-on-year |
| icons/chunk-filled/shield-check.svg | Compliance, price undertakings, market access |
| icons/chunk-filled/circle-exclamation.svg | Barriers, risks and items not yet in force |
| icons/chunk-filled/circle-checkmark.svg | Facts already realized and already in production |
| icons/chunk-filled/calendar.svg | Effective dates and timelines |
| icons/chunk-filled/coin.svg | Investment amounts and average prices |
| icons/chunk-filled/building.svg | Company entities and institutions |
| icons/chunk-filled/target.svg | 2026 targets and outlook |
| icons/chunk-filled/arrow-trend-up.svg | Growth direction |

## VII. Visualization Reference List

| Page | Family | Template | Usage |
| --- | --- | --- | --- |
| P04 | chart | donut_chart | Composition of the 2025 total auto export volume: NEVs versus conventional-fuel vehicles |
| P05 | chart | column_chart | Year-by-year stepwise change in NEV export volume, 2022–2025 |
| P07 | chart | horizontal_bar_chart | Comparison of export volumes to the top three destination countries in 2025 |
| P08 | table | metric_table | Comparison of 2025 export volume, year-on-year change and main destinations for five representative companies |
| P10 | table | record_table | Record of country, timing, capacity and investment amount for four overseas bases |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cover_port_roro.jpg | 2048×2048 | 1:1 | Cover key visual: the physical anchor scene for going overseas | Illustration | Right-side vertical full-height plate joined to the left bilingual title bar by a vertical hairline rule; the image occupies only the right 45% of the width | adaptive | ai | Generated | Simplified geometric blocks at a ro-ro terminal: a side-view ro-ro ship, three vehicle-deck outlines, two quayside gantry cranes and neatly arranged unmarked passenger-car blocks; dark-blue primary blocks + a single warm-orange accent; no brand marks, logos, text or people | none | hero_page |
| local_plant.jpg | 1264×848 | 1.49:1 | Localization part opening slide: the "build cars locally" scenario | Illustration | Right-column explanatory illustration set beside the left three-step framework, with its bottom edge aligned to the framework's last row | adaptive | ai | Generated | Simplified geometric blocks of a whole-vehicle plant: long workshop outline, two body-shop blocks, rooftop photovoltaic stripes, three unmarked vehicles and a row of containers in front; dark-blue outlines + teal-blue roofs; no brand marks or text | none | local |
| charging_array.jpg | 1376×768 | 1.79:1 | Charging and after-sales network slide: the visual anchor for the replenishment network | Illustration | A horizontal banded illustration across the lower half of the page, with the three-city fast-charging station numbers above and the illustration as the base for the numbers | adaptive | ai | Generated | Simplified geometric blocks of a public fast-charging station array: six evenly spaced charging-pile silhouettes, a canopy crossbar, two unmarked vehicle side outlines, ground markings; dark-blue outlines + warm-orange charging indicator dots; no brand marks or text | none | local |

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Filename**: match each SVG filename under `notes/`
- **Content**: Each page's notes give the Chinese section first, then the English section; the English section is a corresponding rendering of the Chinese section rather than a literal translation; the content uses only facts already shown on that page and facts from `sources/nev_export_2025_research.facts.json`, with every number carrying its institution and year; the speaker's transition sentence for switching languages goes at the end of the Chinese section; no new data not shown on the page, no investment advice
- **Total duration**: about 30 minutes (15 pages, averaging about 2 minutes per page, including both Chinese and English deliveries)
- **Notes style**: formal
- **Presentation purpose**: First use public data to explain the 2025 scale and structure, then explain the causality of tariffs and localization, and finally align on the shared judgments for 2026
