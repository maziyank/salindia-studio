<!-- ppt-master-schema: design-spec/v1 -->
# dujiangyan_zh_sparse - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | dujiangyan_zh_sparse |
| Canvas Format | ppt169 (1280×720) |
| Page Count | 14 |
| Primary Language | zh-CN |
| Target Audience | General adult readers who know Dujiangyan only from "textbook impressions", plus high-school/university general-education listeners: they know it is ancient, they know it is in Sichuan, but they cannot say what each of the three major projects does, and they do not know it still operates today |
| Communication Intent | First explain the mechanism (how the three main projects split water, flush sediment and divert flow), then explain why it has run for over two thousand years (the water-management mnemonic and the annual maintenance system), and finally use today's irrigation-district data to close the loop on the judgment "it is still on the job"; explanation takes priority over admiration |
| Desired Audience Outcome | Listeners can say in their own words what the Fish Mouth, Flying Sand Weir and Bottle-Neck Channel each do and how the three work together, and can cite one concrete figure proving it still runs today |
| Core Message / Ask / Action | Dujiangyan is not a heritage site but a system still in operation: through a three-stage division of labor "laid out along the flow of the water" and an annual maintenance regime written into the institution, it has kept a plan from 256 BC working to this day |
| Delivery Context | Primarily a live popular-science talk with a presenter, about 15–18 minutes; secondarily an electronic deck read on one's own afterwards |
| Artifact Afterlife | Kept and reused as popular-science / general-education material; others can present it directly |
| Reading Mode | balanced |
| Content Strategy | The user gave no requirements on material selection (`content_divergence` left empty), so the balanced default applies: all facts come from `sources/dujiangyan_research.facts.json`, and the narrative structure is built by this deck itself and labelled "Synthesis" on the pages |
| Design Style | Direction B, "Engineering Drawing" — deep-blue drawing paper × data publishing: engineering-drawing fine lines, leader lines and dimension callouts form the layout language, and data pages follow the grid of news infographics |
| AI Image Acquisition Path | not applicable |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — pipeline default (the user expressed no preference, so the final Stage 2 active value takes the default `true`) |
| Custom Animations | enabled — a hard requirement of this round's task brief (a dogfood-framework requirement, not a user request; the pipeline default would be `disabled`) |
| Narration Audio | disabled — pipeline default (the user expressed no preference, so the final Stage 2 active value takes the default `false`) |
| Created Date | 2026-09-12 |

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | ppt169 |
| Dimensions | 1280 × 720 |
| viewBox | `0 0 1280 720` |
| Margins | Top/bottom 56 px, left/right 72 px |
| Content Area | x: 72–1208, y: 56–664 |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Mode References**: instructional, narrative
- **Mode Behavior**: The deck advances through the teaching sequence "problem → mechanism breakdown → mechanism reassembly → institution → today": first establish the contradiction of coexisting flood and drought on the Chengdu Plain (the narrative tension opening), then break down the Fish Mouth, Flying Sand Weir and Bottle-Neck Channel across three parallel pages (instructional concept decomposition), then put all three back on a single master diagram to explain the sequence of actions during a flood (reassembly), and finally move from the water-management mnemonic and the annual maintenance system to today's irrigation-district figures, closing out the contradiction raised at the start. Each page title is written as a restatable mechanism judgment, not a noun label.
- **Visual style**: custom
- **Visual Style References**: blueprint, data-journalism
- **Visual Style Behavior**: The layout is the drawing — a deep-blue drawing-paper ground, with all structure built from single-color fine-line frames, leader lines, dimension brackets and a very faint underlay grid, using almost no solid fills or rounded corners; on principle pages the schematic itself forms the layout skeleton, with text hung at the ends of leader lines and a drawing title block (page number / page name / source) in a corner. Data pages switch to the multi-column data-journalism grid: hairline dividers, tabular figures, oversized hero numbers, source line in the footer, with charts as the page's spine rather than framed illustrations. The whole deck has just one warm accent color, used to mark "the thing currently being explained", while everything else stays in understated lines.
- **Theme**: A living system on an engineering drawing — reading two thousand years of hydraulic-engineering principles as a construction drawing still in use
- **Tone**: Restrained, exact, restatable; never sentimental, and no "miracle / crystallization of wisdom" praise lines to pad the stage

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #0B1B2E | Deep drawing-paper ground, base color for every page |
| Secondary background | #11263D | Secondary blocks, side columns, banded table grounds |
| Primary | #4A90C2 | Drawing line color: all schematic frames, connectors, dividers and structural lines |
| Accent | #E8A33D | The single warm accent: the item currently explained, key figures, highlighted key paths |
| Secondary accent | #7FD1C3 | Second data series and comparison items (the outer-river / flood-season side) |
| Body text | #D6E4F0 | Body and main labels |
| Secondary text | #93AEC8 | Annotations, legends, source lines, secondary notes |
| Divider | #1E3A57 | Hairline dividers, table borders, grid boundaries |
| Surface | #16314C | Raised surfaces: data-page cards and side-column panels |
| Grid | #17304A | Drawing underlay grid lines (weaker than Divider) |

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Rigid Heiti: the literal character of Chinese engineering-drawing title blocks — upright, uniform stroke weight, undecorated | SimHei | Consolas | sans-serif |
| Body | Humanist sans-serif whose strokes stay crisp and stable on dark grounds | Microsoft YaHei | Consolas | sans-serif |
| Display | Same family as the title, used for oversized hero numbers and chapter numbers, with Latin figures set mono for alignment | SimHei | Consolas | sans-serif |
| Annotation | Small-size annotations in the body family: legends / leader labels / chart ticks | Microsoft YaHei | Consolas | sans-serif |
| Footnote | Smallest size in the body family: source lines and page numbers | Microsoft YaHei | Consolas | sans-serif |
| Lead | Lead text in the body family: the opening judgment sentence of a page | Microsoft YaHei | Consolas | sans-serif |

- **Title stack**: SimHei, Consolas, sans-serif
- **Body stack**: Microsoft YaHei, Consolas, sans-serif
- **Display stack**: SimHei, Consolas, sans-serif
- **Annotation stack**: Microsoft YaHei, Consolas, sans-serif
- **Footnote stack**: Microsoft YaHei, Consolas, sans-serif
- **Lead stack**: Microsoft YaHei, Consolas, sans-serif
- **Role rationale**: The Display / Annotation / Footnote / Lead roles recur throughout the deck (hero numbers on 5 pages, leader annotations on 6, source lines on 14, lead sentences on 9), so each needs a fixed anchor rather than relying on execution-time display exceptions; the four introduce no new font family and only fix sizes and stacks.

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 24 |
| Title | 42 |
| Subtitle | 32 |
| Annotation | 18 |
| Cover title | 88 |
| Chapter title | 56 |
| Lead | 30 |
| Display | 72 |
| Footnote | 16 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: first read the judgment-sentence title in the top-left, then enter the drawing body in the middle of the page, and finally follow the leader lines down to annotations and numbers on the right or below; the source line is always the last thing read, in the footer
- **Composition tendency**: principle pages let the schematic fill the page and serve as the skeleton, with text hung at leader-line endpoints; data pages switch to a multi-column grid, with charts spanning the main column and annotations retreating to a side column; chapter and closing pages carry all structure with generous whitespace and a single continuous horizontal baseline
- **Cross-page continuity**: the band-like outline of the Min River channel is the deck's motif — the cover, the master diagram, the three principle pages and the reassembly page repeatedly show the same river outline, changing only the framing and highlight position; the drawing title block (page number / page name / source) in the corner is kept page after page
- **Spacing posture**: variable by page rhythm — principle and data pages are relatively tight, while chapter and mnemonic pages use generous whitespace
- **Spacing anchors**: page margin 72 px; block gap 32 px; column gutter 40 px; corner radius 2 px; body leading 38 px

## VI. Icon Usage Specification

- **Primary bundled library**: tabler-outline
- **Stroke Width**: 2

| Icon Path | Suitable Scenarios |
| --- | --- |
| icons/tabler-outline/droplet.svg | Water volume, supply, water-use basis |
| icons/tabler-outline/mountain.svg | Mount Yulei, mountain outlet, terrain drop |
| icons/tabler-outline/arrows-split.svg | Water diversion, inner/outer river split |
| icons/tabler-outline/ripple.svg | Bend-induced circulation, water surface |
| icons/tabler-outline/ruler-measure.svg | Dimensions, water gauge, weir height and intake width |
| icons/tabler-outline/calendar-repeat.svg | Annual maintenance, recurring yearly upkeep |
| icons/tabler-outline/award.svg | World Heritage, listings |
| icons/tabler-outline/wheat.svg | Irrigated farmland, rice, grain output |
| icons/tabler-outline/alert-triangle.svg | Flood, drought, risk |
| icons/tabler-outline/chart-line.svg | Trend, historical evolution |
| icons/tabler-outline/map-pin.svg | Location, counties and cities covered |
| icons/tabler-outline/topology-star.svg | Canal network, irrigation-district structure |
| icons/tabler-outline/wave-sine.svg | Water flow, discharge variation |
| icons/tabler-outline/history.svg | Era, timeline |

## VII. Visualization Reference List

| Page | Family | Template | Usage |
| --- | --- | --- | --- |
| P05 | chart | stacked_bar_chart | Compare the inner/outer river flow-split ratio in dry season and flood season |
| P11 | chart | line_chart | Show the growth of irrigated area at selected milestone years |
| P12 | table | record_table | List the count and length of canal levels in the irrigation district |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dujiangyan_weir_aerial.jpg | 1280×720 | 16:9 | The cover's real-world anchor: let viewers first confirm this is a place that really exists and still operates today | Photo | Full-bleed background, darkened so the title lands on the darker side of the water, with the river's course aligned to the deck's waterway motif | adaptive | web | Sourced | Aerial photo of the Fish Mouth flow-diversion point at the Dujiangyan channel head, where the Min River is clearly divided into inner and outer channels; daytime, no close-ups of people; one side of the frame left as a darker quiet zone to carry the title | none | hero_page |
| dujiangyan_channel_scene.jpg | 1280×720 | 16:9 | The mnemonic page's breathing space: put the six-character maxim back on the real river channel and weir | Photo | Full-bleed background, darkened overall, with the quote text floating centered and the image itself carrying no information | adaptive | web | Sourced | Ground-level photo of a weir body or inner-river channel at the Dujiangyan channel head, with a pebble riverbed and weir outlines visible; calm composition with whitespace in the middle, convenient for overlaying the quote | none | local |

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Filename**: match each SVG filename under `notes/`
- **Content**: Each page's notes are built strictly from elements that actually exist in that page's final SVG: first give the presenter one transition sentence, then explain what the graphics on the page are saying, and finally add background the page does not spell out (for example, why "dam-free diversion" differs from a river barrage, and why the 40/60 flow split changes automatically with water level). All external facts cite only existing fact_ids in `sources/dujiangyan_research.facts.json`, introducing no new numbers; on self-built framing pages the notes explicitly state "this segmentation is a synthesized presentation order, not an original division found in the historical record."
- **Total duration**: 15–18 minutes (14 pages, about 70 seconds each on average)
- **Notes style**: Explanatory spoken language, mostly short sentences, readable straight through
- **Presentation purpose**: First explain how the three main projects split water, flush sediment and divert flow, then explain why it has run for over two thousand years, and finally use today's irrigation-district data to close out the judgment "it is still running"
