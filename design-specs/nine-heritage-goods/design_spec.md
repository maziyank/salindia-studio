<!-- ppt-master-schema: design-spec/v1 -->
# nine_heritage_goods - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | nine_heritage_goods |
| Canvas Format | Moments/Instagram 1080×1080 |
| Page Count | 11 |
| Primary Language | zh-CN |
| Target Audience | Ordinary Chinese readers who scroll onto the nine-grid post in WeChat Moments, interested in vintage objects, Shanghai manufacturing, and nostalgia, but unfamiliar with the specific years and manufacturers |
| Communication Intent | First let each image stand on its own to explain the origin of one vintage Chinese product and why it was all the rage back then, then draw the nostalgia toward the actionable point of "how you can still meet it today"; the nine images together must also reveal a 1935→1972 timeline |
| Desired Audience Outcome | After reading, the audience can name the birth year and place of manufacture of several of these items, know which ones can still be bought or seen today, and is willing to share the post or go find one |
| Core Message / Ask / Action | These nine Chinese products from 1935–1972 are not things of memory; most are still being produced, still on the shelves, still in museums — you can still encounter them today |
| Delivery Context | Mainly a nine-grid post published on WeChat Moments, browsed independently with no presenter and a few seconds spent on each image; secondary use is sharing single images and saving them |
| Artifact Afterlife | Single-image sharing and saving; the PPTX is kept as an editable source file, and the speaker notes serve as drafts of the Moments caption for each image |
| Reading Mode | balanced |
| Content Strategy | Facts must come strictly from `sources/nine_heritage_goods_research.facts.json`; anything unfindable is written as NO DATA and not made up; copy wording may be freely rewritten in a poster voice, but years, places, factory names, numbers, and awards must not be changed |
| Design Style | Direction A "State-run Store": showcase narrative × vintage-poster visuals, three warm earth tones in flat fill + bold hei-face display lettering titles; the nine items are arranged into one line by birth year, with the number badge carried through page by page |
| AI Image Acquisition Path | auto |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — the latest explicit instruction did not touch on it, so the final Stage-2 proactive value of true is adopted; in this project the notes serve the real function of "a draft Moments caption for each image" |
| Custom Animations | enabled — the user explicitly requested "custom animations must run (≥2 Morph pairs, entrance family for entrances)" |
| Narration Audio | disabled — the latest explicit instruction did not touch on it, so the final Stage-2 proactive value of false is adopted |
| Created Date | 2026-09-04 |

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | Moments/Instagram |
| Dimensions | 1080 × 1080 |
| viewBox | `0 0 1080 1080` |
| Margins | 72 |
| Content Area | 72, 72 – 1008, 1008 (936 × 936) |

## III. Visual Theme

### Theme Style

- **Mode**: showcase
- **Visual style**: vintage-poster
- **Theme**: a printed poster of a state-run store — kraft-paper-colored surface, three warm earth tones in flat fill, slightly off-axis rounded geometry, halftone dots as ink; one object, one year, one number badge, and nine images forming a 1935→1972 timeline
- **Tone**: warm, assured, unsentimental; like the sheet of paper stuck on the counter for thirty years — faded, but the lettering is still firm

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #F4E7CE | Main paper surface, the base color of every page |
| Secondary background | #E3CFA4 | Kraft-colored secondary large blocks — horizon bands, arches, the base layer of stacked blocks |
| Primary | #B3402F | Primary vermilion: large flat fills, lettering backboards, number badges, main geometric shapes |
| Accent | #E0952B | Mustard yellow: sun discs, ray wedges, halftone dot coloring, key numbers |
| Secondary accent | #2F6B5E | Pine green: the third flat fill, used for the "today" column and contrast blocks |
| Body text | #2A2420 | Warm near-black ink for body text and labels |
| Secondary text | #6B5C4A | Annotations, sources, captions |
| Divider | #C3AC80 | Thin dividers, column boundaries, borders |

### AI Image Strategy

- **Image Rendering**: vintage-poster
- **Visual**: the reduced forms of mid-century modernist posters — thick, tactile outlines, rounded organic edges, a limited palette of three to five flat colors, halftone dots or paper texture layered over the fills; real objects are always drawn as graphic silhouettes rather than realistically, and the lettering is Chinese display lettering whose glyphs are themselves the image
- **Mood**: warm, assured, nostalgic without kitsch — the character of 1950s–70s travel posters and state-run shopfronts, somewhere between Saul Bass and old Shanghai calendar posters

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Display face / heavy hei, the skeleton of poster display lettering | SimHei | SimHei | — |
| Body | Neutral sans-serif, easy to read in small sizes | Microsoft YaHei | Microsoft YaHei | — |

- **Title stack**: SimHei
- **Body stack**: Microsoft YaHei
- **Numeral stack**: SimHei
- **Role rationale**: `numeral` carries the large birth-year figures on each page and the "9" on the cover; it must differ in weight from the neutral sans-serif body, so it reuses the bold hei skeleton of the title and is listed as a separate role.

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 30 |
| Title | 54 |
| Subtitle | 38 |
| Lead | 36 |
| Annotation | 22 |
| Footnote | 18 |
| Numeral | 88 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: first you see an object and its name, then the year, and only at the end do you read the four small lines; the eye moves from the center of gravity of the large color block toward the label lines
- **Composition tendency**: each page switches to a different vintage-poster compositional motif (sun disc / arch / ray wedge / horizon band / badge seal / viewfinder frame / off-axis stacked blocks / concentric arcs), and the nine items do not repeat; the object always presses against some edge or seam of a block and never sits dead center
- **Cross-page continuity**: number badges ①–⑨ carry through page by page and shift position; the paper base color, the ratio of the three primary colors, and the four-icon vocabulary of the label lines stay constant throughout; the same square stamp is kept in the bottom-right corner of every page
- **Spacing posture**: determined by page rhythm — dense pages have four tidy label lines, and breathing pages leave only one line and a large expanse of paper
- **Spacing anchors**: page margin 72, block spacing 32, column gutter 40, corner radius 24, body line spacing 46

## VI. Icon Usage Specification

- **Primary bundled library**: chunk-filled

| Icon Path | Suitable Scenarios |
| --- | --- |
| icons/chunk-filled/calendar.svg | Birth year label |
| icons/chunk-filled/factory.svg | Place and manufacturer label |
| icons/chunk-filled/fire.svg | Why it was all the rage back then |
| icons/chunk-filled/shop.svg | How you can still meet it today |
| icons/chunk-filled/trophy.svg | Honorary facts such as awards, records, and firsts |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| word_cover.png | 1320x327 | 4.04:1 | Cover lettering "Nine Vintage Chinese Products" | Decorative lettering | Display layer pressed onto the top edge of the sun disc and occupying the upper half of the cover, with the native title on a separate line | no-crop | slice | Generated | Sliced from the master sheet cover_sheet.png (1x1 single image) | embedded | local |
| word_huili.png | 601x450 | 1.34:1 | P02 name lettering "Warrior" | Decorative lettering | Top of the arch, with the native title beneath it | no-crop | slice | Generated | Sliced from master sheet letter_sheet.png row 1 cell 1 | embedded | local |
| word_yongjiu.png | 600x436 | 1.38:1 | P03 name lettering "Forever" | Decorative lettering | Riding on the axis of the ray fan | no-crop | slice | Generated | Sliced from master sheet letter_sheet.png row 1 cell 2 | embedded | local |
| word_guangming.png | 600x442 | 1.36:1 | P04 name lettering "Bright" | Decorative lettering | Suspended in the sky area above the horizon band | no-crop | slice | Generated | Sliced from master sheet letter_sheet.png row 1 cell 3 | embedded | local |
| word_shanghai.png | 640x431 | 1.48:1 | P05 name lettering "Shanghai Brand" | Decorative lettering | Pressed onto the top edge of the disc, slightly off-axis | no-crop | slice | Generated | Sliced from master sheet letter_sheet.png row 2 cell 1 | embedded | local |
| word_dabaitu.png | 640x437 | 1.46:1 | P06 name lettering "White Rabbit" | Decorative lettering | Horizontal letter band inside the badge seal | no-crop | slice | Generated | Sliced from master sheet letter_sheet.png row 2 cell 2 | embedded | local |
| word_yingxiong.png | 600x432 | 1.39:1 | P07 name lettering "Hero" | Decorative lettering | Top left of the large whitespace page, standing alone | no-crop | slice | Generated | Sliced from master sheet letter_sheet.png row 2 cell 3 | embedded | local |
| word_haiou.png | 600x429 | 1.40:1 | P08 name lettering "Seagull" | Decorative lettering | On the top edge outside the viewfinder frame, crossing the frame line | no-crop | slice | Generated | Sliced from master sheet letter_sheet.png row 3 cell 1 | embedded | local |
| word_hudie.png | 621x430 | 1.44:1 | P09 name lettering "Butterfly" | Decorative lettering | Pressed onto the seam of two off-axis stacked blocks | no-crop | slice | Generated | Sliced from master sheet letter_sheet.png row 3 cell 2 | embedded | local |
| word_hongdeng.png | 600x436 | 1.38:1 | P10 name lettering "Red Lantern" | Decorative lettering | On the center side of the concentric arcs, with the glyph face toward the sound waves | no-crop | slice | Generated | Sliced from master sheet letter_sheet.png row 3 cell 3 | embedded | local |
| good_shoe.png | 1040x718 | 1.45:1 | P02 Warrior sneaker illustration | Illustration | Placed at an angle inside the arch, with the toe extending past the arch line | no-crop | slice | Generated | Sliced from master sheet goods_sheet.png row 1 cell 1 | none | local |
| good_bike.png | 1280x806 | 1.59:1 | P03 Forever bicycle illustration | Illustration | Riding on the diagonal of the ray fan, with the front wheel pressing past the page edge | no-crop | slice | Generated | Sliced from master sheet goods_sheet.png row 1 cell 2 | none | local |
| good_icebrick.png | 554x761 | 0.73:1 | P04 Bright ice brick illustration | Illustration | Standing on the horizon band, surrounded by plenty of paper surface | no-crop | slice | Generated | Sliced from master sheet goods_sheet.png row 1 cell 3 | none | local |
| good_watch.png | 582x801 | 0.73:1 | P05 Shanghai Brand watch illustration | Illustration | Pressed above the center of the giant disc, slightly off-axis | no-crop | slice | Generated | Sliced from master sheet goods_sheet.png row 2 cell 1 | none | local |
| good_candy.png | 680x632 | 1.08:1 | P06 White Rabbit creamy candy illustration | Illustration | Center of the badge seal, with loose candies added for rhythm | no-crop | slice | Generated | Sliced from master sheet goods_sheet.png row 2 cell 2 | none | local |
| good_pen.png | 1036x1064 | 0.97:1 | P07 Hero 100 fountain pen illustration | Illustration | Crossing the whole page along a strong diagonal | no-crop | slice | Generated | Sliced from master sheet goods_sheet.png row 2 cell 3 | none | local |
| good_camera.png | 494x842 | 0.59:1 | P08 Seagull twin-lens camera illustration | Illustration | Centered inside the viewfinder frame, lens facing the viewer | no-crop | slice | Generated | Sliced from master sheet goods_sheet.png row 3 cell 1 | none | local |
| good_sewing.png | 1040x764 | 1.36:1 | P09 Butterfly sewing machine illustration | Illustration | Spanning the seam of two off-axis stacked blocks | no-crop | slice | Generated | Sliced from master sheet goods_sheet.png row 3 cell 2 | none | local |
| good_radio.png | 840x603 | 1.39:1 | P10 Red Lantern 711 radio illustration | Illustration | At the center of the concentric sound-wave arcs, with the arcs emanating from the body | no-crop | slice | Generated | Sliced from master sheet goods_sheet.png row 3 cell 3 | none | local |
| deco_sun.png | 522x520 | 1.00:1 | Halftone sun disc decorative piece | Illustration | In the sky above the P04 horizon band, low contrast | no-crop | slice | Generated | Sliced from master sheet deco_sheet.png row 1 cell 1 | none | local |
| deco_rays.png | 873x877 | 1.00:1 | Ray fan decorative piece | Illustration | The printed rays behind the P03 bicycle, pressed into a page corner | no-crop | slice | Generated | Sliced from master sheet deco_sheet.png row 1 cell 2 | none | local |
| deco_badge.png | 886x881 | 1.01:1 | Rose badge decorative piece | Illustration | The seal base behind the P06 candy | no-crop | slice | Generated | Sliced from master sheet deco_sheet.png row 2 cell 1 | none | local |
| deco_stamp.png | 256x256 | 1.00:1 | Square stamp decorative piece (page-corner signature reused throughout) | Illustration | The page-corner signature on P01 and P11, the same stamp appearing repeatedly | no-crop | slice | Generated | Sliced from master sheet deco_sheet.png row 2 cell 2 | none | local |

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Filename**: match each SVG filename under `notes/`
- **Content**: write each page's notes as a ready-to-use draft Moments caption: first a sentence that brings the item into the reader's life, then the year, place, and the strongest fact from back then, and finally land on how you can still meet it today. Numbers, years, and factory names must all come from content already verified on the page, and no facts not on the page may be added; do not write phrases that describe the image, such as "this picture shows" or "on the left is."
- **Total duration**: about 4 minutes for the whole deck (a read-aloud volume of 20–25 seconds per page)
- **Notes style**: spoken, short sentences, restrained nostalgia; no sentimentality and no piling up of exclamation marks
- **Presentation purpose**: let each image on its own explain one vintage Chinese product, and draw the nostalgia toward "how you can still meet it today"
