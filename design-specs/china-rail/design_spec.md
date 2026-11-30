<!-- ppt-master-schema: design-spec/v1 -->
# China Railway 2024: Data and On-the-Ground - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | China Railway 2024: Data and On the Ground |
| Canvas Format | PPT 16:9 (1280×720) |
| Page Count | 15 |
| Primary Language | zh-CN |
| Target Audience | A visiting delegation from a provincial transport department (division-level officials and key business staff), familiar with transport statistics conventions, interested in national railway totals, structure and indicators their province can benchmark, but who have not systematically read the 2024 Railway Statistical Bulletin |
| Communication Intent | First report the 2024 national railway data in full — transport operations, construction, equipment, network and energy conservation/emissions — so the visitors grasp the year's facts; then build an intuitive impression through international comparison and on-site imagery; and finally give three takeaways |
| Desired Audience Outcome | The visitors can restate the key figures for 2024 passenger volume, freight, investment and network with their year-on-year directions, know which part of the bulletin each number comes from, and can distinguish the bulletin's definitions from World Bank definitions |
| Core Message / Ask / Action | In 2024 national railway passenger volume hit a record high (4.312 billion people, +11.9%), total freight rose steadily while turnover slipped slightly, the network and equipment kept expanding, energy intensity edged up while major pollutants kept falling |
| Delivery Context | Primarily a live briefing with a speaker (about 25 minutes, conference-room projection); secondarily an electronic file to be archived and circulated after the meeting |
| Artifact Afterlife | Archived as a reception record and a data-citation source document, for the visitors to cite by page and verify sources after returning to their province |
| Reading Mode | balanced |
| Content Strategy | Figures and definitions strictly follow the attachment, unchanged; the narrative structure is re-ordered by the editor into a briefing rhythm, and any framework pages that are the editor's synthesis are labeled "Synthesis" on the page |
| Design Style | A data-journalism evidence layout + restrained Swiss-grid whitespace + photo-led on-site pages, forming a briefing in which two textures — "data" and "on the ground" — alternate |
| AI Image Acquisition Path | not applicable |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — workflow default true, user gave no contrary instruction |
| Custom Animations | enabled — user explicitly requested "custom animations and Morph" |
| Narration Audio | disabled — user did not request narration, workflow default false |
| Created Date | 2026-09-12 |

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | PPT 16:9 |
| Dimensions | 1280 × 720 |
| viewBox | `0 0 1280 720` |
| Margins | Left and right 72px, top 64px, bottom 56px |
| Content Area | x 72–1208, y 64–664 (footer source bar occupies y 664–700) |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Mode References**: pyramid, briefing
- **Mode Behavior**: The opening uses pyramid to lift the year's judgment onto the second page; the body proceeds in briefing's equal-weight blocks (passenger → freight → turnover → equipment → network → international → science and safety → green → regulation), each block's title written as a restatable judgment sentence, with numbers before structure inside each block; the closing page returns to the three judgments. No suspense is manufactured between blocks, and completeness is never sacrificed for rhythm.
- **Visual style**: custom
- **Visual Style References**: data-journalism, swiss-minimal, photo-editorial
- **Visual Style Behavior**: data-journalism handles the data pages' multi-column evidence density, sidenotes and the source bar at the bottom of every page; swiss-minimal handles the unified left-aligned grid, right-angled containers, hairline separators and generous whitespace — containers use only right-angled rectangles and 1px rule lines, no stacked rounded cards; photo-editorial handles the on-site pages — photos bleed full-width, text acts only as points and captions resting in the photo's quiet areas, and credits are set in a very small size at the photo's edge. The two textures alternate: data pages are white and high-density, on-site pages are dark photos and low-density.
- **Theme**: The horizontal line of the track — a 2px primary-color horizontal rule runs across the top of every page through the text area, with the page number and block name sitting just below this line, like a timetable header; data pages unfold their grid below this line, and on-site pages let photos pass through it.
- **Tone**: Restrained, verifiable, with the warmth of the field

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #FFFFFF | Data page ground |
| Secondary background | #F2F5F9 | Table zebra rows, KPI plate, sidenote area |
| Primary | #0B3A6F | Top rule line, titles, main chart series, block names |
| Accent | #C8102E | Current-year values, the one number the reader should look at first, the current series in charts |
| Secondary accent | #1E6FB8 | Secondary chart series, comparison series, link-style annotations |
| Body text | #1E2733 | Body and table text |
| Secondary text | #5A6775 | Notes, units, photo credits, source bar |
| Divider | #D8DEE6 | Table row lines, grid hairlines |
| Surface | #F8FAFC | Chart plotting-area ground |
| Grid | #E6EBF1 | Chart grid lines (lighter than divider) |
| Scrim | #0A1B2E | Darkening layer on photos and text ground on on-site pages |
| Positive | #2E7D32 | Direction annotation for year-on-year increase |
| Negative | #C62828 | Direction annotation for year-on-year decrease |

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Hei-style / the square weight of official documents, straight strokes without serifs | SimHei | Arial | sans-serif |
| Body | A neutral sans-serif readable on screen | Microsoft YaHei | Arial | sans-serif |
| Display | Same family weight as titles, carrying the largest number on the page | SimHei | Arial | sans-serif |
| Annotation | Same family as body, for notes and units | Microsoft YaHei | Arial | sans-serif |
| Footnote | Same family as body, for source bars and photo credits | Microsoft YaHei | Arial | sans-serif |

- **Title stack**: SimHei, Arial, sans-serif
- **Body stack**: Microsoft YaHei, Arial, sans-serif
- **Display stack**: SimHei, Arial, sans-serif
- **Annotation stack**: Microsoft YaHei, Arial, sans-serif
- **Footnote stack**: Microsoft YaHei, Arial, sans-serif
- **Role rationale**: Display is in the same family as Title but established as an independent role, because 6 of the 15 pages set a number at 60px or larger; Annotation and Footnote share a family but differ in size, each carrying its own recurring structure — chart annotations and the deck-wide source bar / photo credits.

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 24 |
| Title | 40 |
| Subtitle | 32 |
| Cover title | 76 |
| Lead | 28 |
| Display | 64 |
| Annotation | 18 |
| Footnote | 15 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: From the judgment-sentence title below the top rule line, move down into the main evidence on the left (chart/table/big number), then to explanation and structural breakdown on the right or below, and finally to the source bar at the page bottom
- **Composition tendency**: Data pages use a two-column split or an asymmetric "main evidence + narrow right explanation column"; on-site pages drop the grid, with the photo bleeding full-width and text pulled into one corner
- **Cross-page continuity**: Three framework elements recur on every page and do not take part in animation: the 2px primary-color rule at the top, the block name in the top right, and the source bar at the page bottom; the Fuxing cover photo scales and shifts as the same component between P01→P02; the total freight figure shifts between P06→P07
- **Spacing posture**: Varies with page_rhythm — dense pages hug the grid's upper limit, breathing pages compress content to less than half a frame
- **Spacing anchors**: page margin 72px; block gap 32px; column gutter 40px; corner radius 0px; body line height 1.7em (≈41px)

## VI. Icon Usage Specification

- **Primary bundled library**: chunk-filled

| Icon Path | Suitable Scenarios |
| --- | --- |
| icons/chunk-filled/train.svg | Passenger transport, trains, EMUs |
| icons/chunk-filled/users.svg | Passenger dispatched volume, person-trips |
| icons/chunk-filled/truck.svg | Total freight volume |
| icons/chunk-filled/box.svg | Containers, TEU on scheduled freight trains |
| icons/chunk-filled/fire.svg | Coal and other fuel categories |
| icons/chunk-filled/factory.svg | Smelting materials, industrial categories |
| icons/chunk-filled/droplet.svg | Petroleum categories |
| icons/chunk-filled/seedling.svg | Grain, fertilizer and agricultural chemical categories |
| icons/chunk-filled/leaf.svg | Energy conservation and emissions reduction, green |
| icons/chunk-filled/recycle.svg | Emissions decline, circularity |
| icons/chunk-filled/bridge.svg | Bridges, engineering |
| icons/chunk-filled/route.svg | Rail network, operating mileage |
| icons/chunk-filled/coin.svg | Fixed-asset investment |
| icons/chunk-filled/shield-check.svg | Transport safety |
| icons/chunk-filled/badge-check.svg | Technical standards |
| icons/chunk-filled/trophy.svg | Science and technology awards |
| icons/chunk-filled/lightbulb.svg | Science and technology innovation |
| icons/chunk-filled/globe.svg | International comparison, international standards |
| icons/chunk-filled/gauge-high.svg | Comprehensive energy-intensity |
| icons/chunk-filled/file.svg | Regulations and administrative normative documents |

## VII. Visualization Reference List

| Page | Family | Template | Usage |
| --- | --- | --- | --- |
| P03 | chart | column_chart | Year-by-year change in passenger dispatched volume over six years and where 2024 sits |
| P04 | table | hierarchical_table | Original bulletin table: breakdown and year-on-year of national railway passenger volume |
| P06 | chart | column_chart | Year-by-year change in total freight dispatched volume over six years |
| P07 | chart | horizontal_bar_chart | Ranking of the six major categories by volume in 2024 |
| P08 | chart | area_chart | Total trend of total converted turnover over six years |
| P09 | table | record_table | Ownership and composition of three equipment types: locomotives / passenger cars / freight cars |
| P11 | chart | line_chart | Long-run comparison of railway network mileage in eight countries, 2000–2021 |
| P13 | chart | line_chart | Six-year decline in chemical oxygen demand and sulfur dioxide emissions |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| fuxing_train.jpg | 3840x2560 | 1.50 | Cover key visual, continued on the overview page as a narrow portrait crop of the same photo | Photography | Full-bleed cover ground with the nose slightly right and the left-side sky as a quiet area carrying the title; the overview page crops the same shot into a narrow right-side portrait, keeping only the nose | adaptive | user | Existing | CR400AF-2007 Fuxing EMU (N509FZ, CC BY-SA 4.0); the same file is reused on P01 and P02 with different crops, producing a shift in size and position | — | — |
| beijing_south_station.jpg | 2560x1600 | 1.60 | On-site evidence for the passenger-structure page | Photography | Cropped along the platform depth into a horizontal band above the table, with the crowd flow moving toward the table | adaptive | user | Existing | Beijing South Railway Station platform (Yiyuan Xinju, CC BY-SA 4.0) | — | — |
| shanghai_hongqiao.jpg | 3840x2558 | 1.50 | Main image of the on-site page, carrying the "on the ground" texture | Photography | Full-bleed waiting hall, structural lines left clear at the top and darkened at the bottom to carry text | adaptive | user | Existing | Shanghai Hongqiao Station waiting hall (Patrick Nagel, CC BY-SA 3.0) | — | — |
| fuxing_interior.jpg | 3840x2560 | 1.50 | In-car live scene for the equipment page, set beside the equipment table | Photography | Cropped vertically to the right half, flush at the top with the equipment table on the left | adaptive | user | Existing | CR400AF-AE-2399 business-class car interior (N509FZ, CC BY-SA 4.0) | — | — |
| danyang_kunshan_bridge.jpg | 3840x2158 | 1.78 | Engineering live scene for the network page | Photography | The bridge's horizontal line is cut into a half-width band over the upper half of the page, with mileage figures below | adaptive | user | Existing | Danyang–Kunshan Grand Bridge (Wuxi section) (MNXANL, CC BY-SA 4.0) | — | — |
| qinghai_tibet_railway.jpg | 2400x1800 | 1.33 | Live scene of the line for the green and low-carbon page, giving the emissions curve a field anchor | Photography | A small square crop placed at the lower right, echoing the curve's endpoint | adaptive | user | Existing | Qinghai–Tibet Railway car (Hiroki Ogawa, CC BY 3.0) | — | — |
| fuxing_train_wash.jpg | 1920x1280 | 1.50 | Darkened closing field for the conclusion page, echoing the cover with the same photo at start and end | Derived photography | Full-bleed darkened ground, with the three conclusions in the middle quiet area | adaptive | user | Existing | Derived from fuxing_train.jpg; treatment=brightness 0.55 + desaturate 0.8 + fit 1920x1280 | — | — |

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Filename**: match each SVG filename under `notes/`
- **Content**: Each page's notes give the speaker's live delivery: first the one judgment the page should leave with the visitors, then where the page's numbers come from (which part of the bulletin, or which row of the World Bank table), and finally a transition sentence. For any derived figure labeled "Synthesis" on the page, the notes must restate its calculation and basis. Every number repeats the attachment's original value, and no facts outside the attachment may be introduced.
- **Total duration**: about 25 minutes (15 pages, 90–110 seconds per page on average)
- **Notes style**: formal, suitable for reading aloud, aimed at the reception-briefing setting
- **Presentation purpose**: First report the 2024 national railway data in full, then build an impression through international comparison and on-site imagery, and finally give three takeaways
