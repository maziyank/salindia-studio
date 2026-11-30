<!-- ppt-master-schema: design-spec/v1 -->
# 24 Solar Terms Handbook · Autumn - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | 24 Solar Terms Handbook · Autumn |
| Canvas Format | Story/Vertical 1080×1920 |
| Page Count | 14 |
| Primary Language | zh-CN |
| Target Audience | General readers with a mild interest in traditional culture who are used to reading vertically on their phones: they can name the six autumn solar terms but can't pin down the dates and have never read the original 72 seasonal indicators |
| Communication Intent | First break autumn into six days that can each be spent on their own, with the exact dates, then hand the full original 72 seasonal indicators to the reader; end every stop with one thing you can do today |
| Desired Audience Outcome | Readers can name the six solar terms of autumn 2026 in order with their dates, remember at least one original seasonal indicator, and actually do something when the next solar term arrives |
| Core Message / Ask / Action | Autumn isn't one single block; it has six days you can each spend on their own—pick one and live it through |
| Delivery Context | Primarily self-reading vertically on a phone (social-media style scrolling, no speaker); secondarily printed as handbook inserts tucked into a journal |
| Artifact Afterlife | Referred to again and again during autumn 2026 for solar-term dates and phenology texts; printed and kept as handbook inserts |
| Reading Mode | balanced |
| Content Strategy | Balanced: reorganize into a handbook narrative based on the facts in the research supplement, keeping dates and the original 72 seasonal indicators verbatim, and marking unfindable fields as NO DATA rather than estimating |
| Design Style | showcase visual-led narrative × sketch-notes hand-drawn handbook visuals |
| AI Image Acquisition Path | auto |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — final Stage-2 proactive value |
| Custom Animations | enabled — explicit user instruction (this round must include Morph and path-trace animation) |
| Narration Audio | disabled — final Stage-2 proactive value |
| Created Date | 2026-09-04 |

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | Story/Vertical |
| Dimensions | 1080 × 1920 |
| viewBox | `0 0 1080 1920` |
| Margins | Left and right 80; logographic text, titles and calls to action stay within y=120..1740, while the paper ground and illustrations may bleed |
| Content Area | x 80..1000, y 120..1740 |

## III. Visual Theme

### Theme Style

- **Mode**: showcase
- **Visual style**: sketch-notes
- **Theme**: An open autumn journal—warm paper ground, black wobbly ink lines, crayon color blocks; the six solar terms are six stops on a route, and a hand-drawn wavy route runs through the whole deck as a recurring motif, with each solar-term page taking a segment of it as the page skeleton
- **Tone**: Friendly, slow, with a touch of handwritten ease; neither stiff nor cutesy

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #FBF6EA | Warm paper ground, the unified canvas for the whole deck |
| Secondary background | #F1E5CE | Secondary paper blocks, sticky notes, table grounds |
| Primary | #A8502A | Autumn-leaf ochre: the main color besides the title ink, for main color blocks and key lines |
| Accent | #E39A1F | Osmanthus gold: only 1–2 emphasis points per page (key arrows, circled dates) |
| Secondary accent | #6F8C5A | Lingering green: phenology, plants, secondary color blocks |
| Body text | #33302A | Ink brown: body copy and the ink color of all hand-drawn lines |
| Secondary text | #6B6355 | Annotations, captions, footnotes |
| Divider | #D8C9AC | Hand-drawn dividers, dashed routes, table rules |
| Block shade | #EDE0C6 | Base fill under crayon color blocks, one step darker than the paper |

### AI Image Strategy

- **Image Rendering**: sketch-notes
- **Visual**: Black hand-drawn wobbly lines on warm cream paper, with crayon/pastel blocks slightly overflowing the outlines; simple cartoon forms, no gradients, no shadows, no highlights
- **Mood**: Warm and approachable, like doodles a patient teacher sketched in the margin of a notebook

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Calligraphic Kai with a handwritten feel | KaiTi | Georgia | serif |
| Body | Clear humanist sans-serif, readable in long sentences | Microsoft YaHei | Trebuchet MS | sans-serif |
| Display | Large calligraphic face sharing the title's root, for big dates and solar-term numerals | KaiTi | Georgia | serif |
| Caption | Shares the body's root, for phenology indicator names and captions | Microsoft YaHei | Trebuchet MS | sans-serif |
| Annotation | Shares the body's root, one size down | Microsoft YaHei | Trebuchet MS | sans-serif |
| Footnote | Shares the body's root, smallest size | Microsoft YaHei | Trebuchet MS | sans-serif |

- **Title stack**: KaiTi
- **Body stack**: Microsoft YaHei
- **Display stack**: KaiTi
- **Caption stack**: Microsoft YaHei
- **Annotation stack**: Microsoft YaHei
- **Footnote stack**: Microsoft YaHei
- **Role rationale**: Display shares Title's family but is anchored separately, because the large date numerals and solar-term numbers recur on 8 pages at a size far beyond the page title; Caption carries the seasonal-indicator names and captions recurring across the six solar-term pages, while Annotation and Footnote stay in the body family and simply lock sizes without changing family.

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 56 |
| Title | 100 |
| Cover title | 160 |
| Display | 128 |
| Subtitle | 72 |
| Lead | 68 |
| Caption | 40 |
| Annotation | 44 |
| Footnote | 32 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: Vertical, top to bottom—the lettering or hero visual grabs the eye first, then the date, then the three seasonal indicators, closing with a one-line homespun prompt
- **Composition tendency**: A different sketch-notes geometry on each page: wavy-arrow journey route, radial mind map, hand-drawn banner, numbered circles hopping along a dashed line, cloud frame; never the same one on two consecutive pages
- **Cross-page continuity**: A hand-drawn wavy route is the deck-wide motif, with each of the six solar-term pages taking a segment and keeping the numbered circles; the paper ground and ink color stay constant, while color blocks shift with each term's warmth and coolness
- **Spacing posture**: Variable—solar-term pages dense, color-card and food pages breathing, cover/overview/closing/sources anchor
- **Spacing anchors**: page margin 80; block gap 56; column gutter 40; corner radius 28; body leading 84

## VI. Icon Usage Specification

- **Primary bundled library**: tabler-outline
- **Stroke Width**: 2

| Icon Path | Suitable Scenarios |
| --- | --- |
| icons/tabler-outline/calendar-event.svg | Dates, solar-term transition times |
| icons/tabler-outline/leaf.svg | Plants, autumn leaves |
| icons/tabler-outline/wind.svg | Cool wind arrives |
| icons/tabler-outline/droplet.svg | White Dew, dew |
| icons/tabler-outline/sun.svg | Daytime, summer heat |
| icons/tabler-outline/moon.svg | Night, moon worship |
| icons/tabler-outline/snowflake.svg | Frost, cold |
| icons/tabler-outline/cloud.svg | Weather, heaven and earth turn austere |
| icons/tabler-outline/bowl.svg | Soup, autumn soup |
| icons/tabler-outline/cup.svg | Tea, White Dew tea |
| icons/tabler-outline/wheat.svg | Grain ripens, harvest |
| icons/tabler-outline/egg.svg | Standing eggs |
| icons/tabler-outline/mountain.svg | Hill climbing |
| icons/tabler-outline/flame.svg | Nourishing tonics, stove |
| icons/tabler-outline/link.svg | Source links |
| icons/tabler-outline/feather.svg | Swans, swallows |
| icons/tabler-outline/fish.svg | Sliced-fish soup |
| icons/tabler-outline/plant.svg | Autumn greens, plants |

## VII. Visualization Reference List

| Page | Family | Template | Usage |
| --- | --- | --- | --- |
| P12 | table | record_table | One row per solar term, comparing dates and the original seasonal indicators side by side in fixed fields |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| term_liqiu.png | 268×269 | 1:1 | Start of Autumn page hero visual | Illustration element | Hero visual in the upper half of the page, sitting on the first stop of the wavy route | no-crop | slice | Generated | Derived from sheet_terms.png; tile 1 | none | local |
| term_chushu.png | 294×309 | 19:20 | End of Heat page hero visual | Illustration element | To the right of the banner title, paired with the river-lantern column | no-crop | slice | Generated | Derived from sheet_terms.png; tile 2 | none | local |
| term_bailu.png | 257×307 | 5:6 | White Dew page hero visual | Illustration element | Lower half of the page, meeting the endpoint of the geese's flight arc | no-crop | slice | Generated | Derived from sheet_terms.png; tile 3 | none | local |
| term_qiufen.png | 258×289 | 17:19 | Autumn Equinox page hero visual | Illustration element | Pivot of the axial-symmetry composition | no-crop | slice | Generated | Derived from sheet_terms.png; tile 4 | none | local |
| term_hanlu.png | 268×265 | 1:1 | Cold Dew page hero visual | Illustration element | Crest of the uphill route | no-crop | slice | Generated | Derived from sheet_terms.png; tile 5 | none | local |
| term_shuangjiang.png | 269×252 | 16:15 | Frost's Descent page hero visual | Illustration element | Subject inside the cloud frame | no-crop | slice | Generated | Derived from sheet_terms.png; tile 6 | none | local |
| ph_coolwind.png | 240×204 | 20:17 | Cool wind arrives | Illustration element | Leading thumbnail of the seasonal-indicator row | no-crop | slice | Generated | Derived from sheet_phenology.png; tile 1 | none | local |
| ph_cicada.png | 184×251 | 11:15 | Cold cicadas sing | Illustration element | Leading thumbnail of the seasonal-indicator row | no-crop | slice | Generated | Derived from sheet_phenology.png; tile 2 | none | local |
| ph_goose.png | 270×215 | 5:4 | Swans arrive | Illustration element | Subject moving along the hand-drawn flight arc, reused on the White Dew and Cold Dew pages | no-crop | slice | Generated | Derived from sheet_phenology.png; tile 3 | none | local |
| ph_swallow.png | 238×232 | 21:20 | Swallows return | Illustration element | Leading thumbnail of the seasonal-indicator row | no-crop | slice | Generated | Derived from sheet_phenology.png; tile 4 | none | local |
| ph_chrysanthemum.png | 262×225 | 7:6 | Chrysanthemums bloom yellow | Illustration element | Leading thumbnail of the seasonal-indicator row | no-crop | slice | Generated | Derived from sheet_phenology.png; tile 5 | none | local |
| ph_frost.png | 237×231 | 21:20 | Frost and foliage turning yellow and falling | Illustration element | Leading thumbnail of the seasonal-indicator row | no-crop | slice | Generated | Derived from sheet_phenology.png; tile 6 | none | local |
| decor_star.png | 349×348 | 1:1 | Star-cluster decoration | Illustration element | Accent in an empty corner | no-crop | slice | Generated | Derived from sheet_decor.png; tile 1 | none | local |
| decor_arrow.png | 367×268 | 26:19 | Wavy arrow | Illustration element | Pointer connecting two content blocks | no-crop | slice | Generated | Derived from sheet_decor.png; tile 2 | none | local |
| decor_route.png | 438×54 | 73:9 | Dashed route segment | Illustration element | Route decoration on the overview and closing pages | no-crop | slice | Generated | Derived from sheet_decor.png; tile 3 | none | local |
| decor_ribbon.png | 452×166 | 49:18 | Hand-drawn banner ribbon | Illustration element | Banner carrying the page title | no-crop | slice | Generated | Derived from sheet_decor.png; tile 4 | none | local |
| food_watermelon.png | 277×240 | 15:13 | Autumn-biting watermelon | Illustration element | One piece in the food-page platter | no-crop | slice | Generated | Derived from sheet_food.png; tile 1 | none | local |
| food_duck.png | 274×213 | 9:7 | End-of-Heat duck | Illustration element | One piece in the food-page platter | no-crop | slice | Generated | Derived from sheet_food.png; tile 2 | none | local |
| food_longan.png | 250×282 | 8:9 | White Dew longans | Illustration element | One piece in the food-page platter | no-crop | slice | Generated | Derived from sheet_food.png; tile 3 | none | local |
| food_qiucai.png | 261×316 | 14:17 | Autumn Equinox autumn soup | Illustration element | One piece in the food-page platter | no-crop | slice | Generated | Derived from sheet_food.png; tile 4 | none | local |
| food_sesame.png | 257×214 | 6:5 | Cold Dew sesame | Illustration element | One piece in the food-page platter | no-crop | slice | Generated | Derived from sheet_food.png; tile 5 | none | local |
| food_persimmon.png | 235×281 | 5:6 | Frost's Descent persimmons | Illustration element | One piece in the food-page platter | no-crop | slice | Generated | Derived from sheet_food.png; tile 6 | none | local |
| let_cover.png | 1237×173 | 143:20 | Cover lettering "24 Solar Terms Handbook · Autumn" | Lettering element | Display layer above the cover banner, with the native title set separately | no-crop | slice | Generated | Derived from sheet_lettering_title.png; tile 1 | embedded | hero_page |
| let_liqiu.png | 366×170 | 28:13 | Lettering "Start of Autumn" | Lettering element | Display layer at the top of the solar-term page, with the native title set separately | no-crop | slice | Generated | Derived from sheet_lettering_terms.png; tile 1 | embedded | local |
| let_chushu.png | 344×204 | 27:16 | Lettering "End of Heat" | Lettering element | Display layer at the top of the solar-term page, with the native title set separately | no-crop | slice | Generated | Derived from sheet_lettering_terms.png; tile 2 | embedded | local |
| let_bailu.png | 335×191 | 7:4 | Lettering "White Dew" | Lettering element | Display layer at the top of the solar-term page, with the native title set separately | no-crop | slice | Generated | Derived from sheet_lettering_terms.png; tile 3 | embedded | local |
| let_qiufen.png | 361×181 | 2:1 | Lettering "Autumn Equinox" | Lettering element | Display layer at the top of the solar-term page, with the native title set separately | no-crop | slice | Generated | Derived from sheet_lettering_terms.png; tile 4 | embedded | local |
| let_hanlu.png | 360×214 | 32:19 | Lettering "Cold Dew" | Lettering element | Display layer at the top of the solar-term page, with the native title set separately | no-crop | slice | Generated | Derived from sheet_lettering_terms.png; tile 5 | embedded | local |
| let_shuangjiang.png | 361×215 | 32:19 | Lettering "Frost's Descent" | Lettering element | Display layer at the top of the solar-term page, with the native title set separately | no-crop | slice | Generated | Derived from sheet_lettering_terms.png; tile 6 | embedded | local |
| let_seal.png | 253×254 | 1:1 | Seal of the character "autumn" | Lettering element | Signature seal on the closing page | no-crop | slice | Generated | Derived from sheet_lettering_title.png; tile 2 | embedded | local |

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Content**: One spoken-narration paragraph per page, making clear where the page sits on the whole autumn line and its mood; facts must always come from the dates, original seasonal indicators and customs already on the page, introducing no new facts beyond it; the narration for solar-term pages ends with that one line, "how to spend this solar term"
- **Total duration**: About 7 minutes (14 pages, 25–35 seconds each)
- **Notes style**: conversational
- **Presentation purpose**: First break autumn into six days that can each be spent on their own, with the exact dates, then hand the full original 72 seasonal indicators to the reader; end every stop with one thing you can do today
