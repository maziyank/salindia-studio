<!-- ppt-master-schema: design-spec/v1 -->
# tea_six_classes_a4 - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | tea_six_classes_a4 |
| Canvas Format | A4 Print (1240×1754) |
| Page Count | 9 |
| Primary Language | zh-CN |
| Target Audience | Ordinary readers who drink tea every day but have never systematically studied it — office tea brewers and people just starting to buy tea; they know the names Longjing and Tieguanyin but cannot explain what makes them fall into different categories |
| Communication Intent | First teach one judgment criterion (a tea category is determined by its processing, not by color or place of origin), then explain the six categories one by one; finally let the reader hold this sheet and brew a correct cup on the spot. Teaching takes priority over listing, and findability over good looks |
| Desired Audience Outcome | Readers can state the basis for the six categories, point to any category and name its key process steps and one or two representative teas, and brew a cup that is neither bitter nor weak using the water temperature and time on the page |
| Core Message / Ask / Action | The six major tea categories are not divided by color but by processing (especially the degree of oxidation/fermentation) — remember the processing steps and you remember the tea |
| Delivery Context | A printed single sheet held by the reader, with no narrator; each page can be printed individually and slipped into a notebook, or the whole booklet can be flipped through |
| Artifact Afterlife | Long-term reference, repeatedly printed, split out page by page; sources must be traceable and verifiable |
| Reading Mode | text |
| Content Strategy | balanced (default) — the research supplement is the sole source of facts, and the pages are reorganized in teaching order; entries without a source are written as NO DATA, and conflicting entries are presented side by side |
| Design Style | ink-notes handwritten ink lines × instructional teaching breakdown: near-monochrome black ink lines carry all the structure, and each category gets only one semantic color (that category's liquor color), with no paper texture, no shadows, and no gradients |
| AI Image Acquisition Path | auto (Path A: image_gen.py --manifest; the backend resolves to gemini according to the repository's .env) |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — workflow default; this page is a printed item held by the reader, so the notes are written as supplementary explanations of "how to use/how to narrate this page" |
| Custom Animations | enabled — final Stage-2 proactive suggestion: the axis and processing chain are different visible states of the same map across adjacent pages, requiring Morph and item-by-item entrances to carry the sequence |
| Narration Audio | disabled — final Stage-2 proactive suggestion |
| Created Date | 2026-09-04 |

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | A4 Print |
| Dimensions | 1240 × 1754 |
| viewBox | `0 0 1240 1754` |
| Margins | 72px on all sides |
| Content Area | x 72–1168, y 72–1682 (1096 × 1610) |

## III. Visual Theme

### Theme Style

- **Mode**: instructional
- **Visual style**: ink-notes
- **Theme**: an open handwritten tea journal — ink lines draw the structure, and color is used only to identify liquor color. The whole booklet is threaded by a single "fermentation axis": the cover previews it, the overview page draws it in full, and the six category pages each take one segment of it and enlarge it
- **Tone**: restrained, assured, actionable; like a clear-spoken teacher writing and drawing on paper, not like a commercial chart

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #FAF9F5 | Paper-white page base color, without texture |
| Secondary background | #F0EDE4 | A very small amount of light block ground, used for the parameter divergence column |
| Primary | #1C1A17 | Ink color: all lines, frames, arrows, and headings |
| Accent | #A62F1F | Primary emphasis (black tea liquor color): the high-fermentation end of the axis, key markers |
| Secondary accent | #6E9B3A | Secondary emphasis (green tea liquor color): the low-fermentation end of the axis, positive markers |
| Body text | #1C1A17 | Body ink color |
| Secondary text | #6B665C | Annotations, footnotes, source lines |
| Divider | #C9C3B4 | Thin dividers, thin table lines |
| Tea green | #6E9B3A | Green tea semantic color (tender-green, bright liquor) |
| Tea white | #D6C079 | White tea page identifier color (for page recognition, not a tasting liquor color; white tea liquor color is NO DATA) |
| Tea yellow | #D9A526 | Yellow tea semantic color (yellow leaves, yellow liquor / bright orange-yellow) |
| Tea oolong | #B5761B | Oolong tea semantic color (golden yellow; the category-wide liquor color is NO DATA, so a single-product description is used) |
| Tea red | #A62F1F | Black tea semantic color (bright, vivid red liquor) |
| Tea dark | #5A3B26 | Dark tea semantic color (deep brown that darkens with oxidation) |

### AI Image Strategy

- **Image Rendering**: ink-notes
- **Visual**: small black ink-line figures and handwritten lettering on a pure paper field: single-color strokes with a slight tremor at the start and end of the central brush, with no fills, no shadows, and no gradients; the forms stand up through the density and pauses of the lines
- **Mood**: like a tea person jotting and sketching casually on white paper with a brush pen — restrained, assured, carrying the warmth of a hand; close to what Mike Rohde's visual notes look like when applied to a Chinese tea notebook

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Kai skeleton, handwritten yet restrained, carrying the handwritten heading character required by ink-notes | KaiTi | Georgia | KaiTi |
| Body | Sans-serif, even strokes, still clear when printed small | Microsoft YaHei | Segoe UI | Microsoft YaHei |
| Display | Enlarged lettering from the same source as the heading, used for the cover main lettering and the native editable layer of each category page's category name | KaiTi | Georgia | KaiTi |
| Data | Tabular figures, water temperature and time must align and be comparable | Times New Roman | Times New Roman | Times New Roman |

- **Title stack**: KaiTi
- **Body stack**: Microsoft YaHei
- **Display stack**: KaiTi
- **Data stack**: Times New Roman
- **Role rationale**: Data gets its own family because water temperature and time recur across the six pages and need tabular-figure alignment for comparison; Display is in the same family as Title but differs by an order of magnitude in size, so it is listed with its own anchor to keep large lettering from falling into Title's ±2px band.

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 46 |
| Title | 84 |
| Subtitle | 60 |
| Annotation | 34 |
| Display | 156 |
| Lead | 54 |
| Data | 68 |
| Footnote | 26 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: first see the category name and its position on the axis, then the processing chain, then the parameters, and finally the line on how to choose; the gaze moves top to bottom, but each page has one off-center focal point so the six pages are not identical in structure
- **Composition tendency**: each page switches to a different ink-notes compositional idiom — a central concept with branching arrows, a large brace grouping items, crossing out and rewriting, an enlarged axis segment, a through-flow line, layered stacking — and never repeats the "heading on top, three lines below" layout
- **Cross-page continuity**: the fermentation axis is the only running motif: the cover gives it a faint preview, P02 draws it in full, and the six category pages each carry a segment of the axis in the same header position and highlight that category's node; the category-name lettering and semantic-color dots keep the same correspondence between the overview and the category pages
- **Spacing posture**: generous whitespace (the empty field of ink-notes is the style itself); information density comes from the density of lines rather than from filling everything in
- **Spacing anchors**: page margin 72px; block gap 40px; column gutter 48px; corner radius 6px; body line height 70px

## VI. Icon Usage Specification

- **Primary bundled library**: tabler-outline
- **Stroke Width**: 2

| Icon Path | Suitable Scenarios |
| --- | --- |
| tabler-outline/temperature | Water temperature |
| tabler-outline/clock | Brewing and decanting time |
| tabler-outline/droplet | Liquor color |
| tabler-outline/leaf | Fresh leaves and the starting point of the processing |
| tabler-outline/flame | Heat-processing steps such as fixation and baking |
| tabler-outline/arrow-narrow-right | Direction of the processing chain |
| tabler-outline/star | Representative tea marker |
| tabler-outline/bulb | The one-line tip on how to choose |
| tabler-outline/alert-triangle | Notes for conflicting accounts and NO DATA |
| tabler-outline/link | Source page link marker |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| leaf_green.png | 242×276 | 121:138 | Green tea leaf identifier | Illustrated icon | Placed beside the category-name lettering as this page's identity mark | no-crop | slice | Generated | Derived from cell 1 of tea_elements_sheet.png | none | local |
| leaf_white.png | 212×282 | 106:141 | White tea leaf identifier | Illustrated icon | Placed beside the category-name lettering as this page's identity mark | no-crop | slice | Generated | Derived from cell 2 of tea_elements_sheet.png | none | local |
| leaf_yellow.png | 198×240 | 33:40 | Yellow tea leaf identifier | Illustrated icon | Placed beside the category-name lettering as this page's identity mark | no-crop | slice | Generated | Derived from cell 3 of tea_elements_sheet.png | none | local |
| leaf_oolong.png | 259×234 | 259:234 | Oolong tea leaf identifier | Illustrated icon | Placed beside the category-name lettering as this page's identity mark | no-crop | slice | Generated | Derived from cell 4 of tea_elements_sheet.png | none | local |
| leaf_red.png | 294×233 | 294:233 | Black tea leaf identifier | Illustrated icon | Placed beside the category-name lettering as this page's identity mark | no-crop | slice | Generated | Derived from cell 5 of tea_elements_sheet.png | none | local |
| leaf_dark.png | 267×221 | 267:221 | Dark tea leaf identifier | Illustrated icon | Placed beside the category-name lettering as this page's identity mark | no-crop | slice | Generated | Derived from cell 6 of tea_elements_sheet.png | none | local |
| ware_gaiwan.png | 274×260 | 137:130 | Gaiwan vessel element | Illustrated icon | Placed beside the parameter area, identifying the "gongfu brewing with a gaiwan" tier | no-crop | slice | Generated | Derived from cell 7 of tea_elements_sheet.png | none | local |
| ware_kettle.png | 291×287 | 291:287 | Teapot vessel element | Illustrated icon | Placed beside the water temperature annotation | no-crop | slice | Generated | Derived from cell 8 of tea_elements_sheet.png | none | local |
| ware_cup.png | 207×202 | 207:202 | Tasting cup vessel element | Illustrated icon | Small closing mark on the cover and the source page | no-crop | slice | Generated | Derived from cell 9 of tea_elements_sheet.png | none | local |
| word_green.png | 441×238 | 63:34 | Green tea category-name lettering | Illustrated icon | Serves as the display layer of the category name, with the native title on a separate line | no-crop | slice | Generated | Derived from cell 1 of tea_lettering_sheet.png; exact string "Green Tea" | embedded | local |
| word_white.png | 412×237 | 412:237 | White tea category-name lettering | Illustrated icon | Serves as the display layer of the category name, with the native title on a separate line | no-crop | slice | Generated | Derived from cell 2 of tea_lettering_sheet.png; exact string "White Tea" | embedded | local |
| word_yellow.png | 437×236 | 437:236 | Yellow tea category-name lettering | Illustrated icon | Serves as the display layer of the category name, with the native title on a separate line | no-crop | slice | Generated | Derived from cell 3 of tea_lettering_sheet.png; exact string "Yellow Tea" | embedded | local |
| word_oolong.png | 432×250 | 216:125 | Oolong tea category-name lettering | Illustrated icon | Serves as the display layer of the category name, with the native title on a separate line | no-crop | slice | Generated | Derived from cell 4 of tea_lettering_sheet.png; exact string "Oolong Tea" | embedded | local |
| word_red.png | 432×231 | 144:77 | Black tea category-name lettering | Illustrated icon | Serves as the display layer of the category name, with the native title on a separate line | no-crop | slice | Generated | Derived from cell 5 of tea_lettering_sheet.png; exact string "Black Tea" | embedded | local |
| word_dark.png | 418×231 | 38:21 | Dark tea category-name lettering | Illustrated icon | Serves as the display layer of the category name, with the native title on a separate line | no-crop | slice | Generated | Derived from cell 6 of tea_lettering_sheet.png; exact string "Dark Tea" | embedded | local |

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Filename**: match each SVG filename under `notes/`
- **Content**: write for each page "what this page teaches, where readers most easily go wrong, and which fact each number on this page comes from"; all facts come from `sources/tea_six_classes_research.md` and its facts JSON, and no new facts beyond the page may be introduced; for NO DATA and conflicting-account entries, explain once more in the notes why no single figure is given
- **Total duration**: no spoken-narration scenario; counted as per-page reading supplements, about 9–12 minutes for the whole booklet
- **Notes style**: teaching tone, patient explanation, define before use
- **Presentation purpose**: first teach the judgment criterion that "a tea category is determined by processing," then explain the six categories one by one, and finally enable readers to brew a correct cup according to the parameters
