<!-- ppt-master-schema: design-spec/v1 -->
# sanxingdui_kiosk_zh_ppt169_20260917 - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | sanxingdui_kiosk_zh_ppt169_20260917 |
| Canvas Format | PPT 16:9 (1280×720) |
| Page Count | 16 |
| Primary Language | zh-CN |
| Target Audience | On-site visitors at the entrance of the Sanxingdui Museum exhibition hall, mainly individual visitors, families with children, and first-time visitors; they stand in front of a touchscreen and tap with their fingers, staying about 1–3 minutes per visit, and have mostly heard only impression words like "bronze mask" about Sanxingdui, without knowing the pit numbers, dates, or exhibition-zone structure |
| Communication Intent | First let visitors understand within ten seconds how many exhibition zones the museum has and what they can see first; then explain the four things—"date—pit number—size—highlight"—for each key artifact; finally put the practical visiting information (opening hours, ticket prices, reservations, official website) into visitors' hands. The order is fixed: navigation before content, content before practical information |
| Desired Audience Outcome | Visitors can navigate on their own to the exhibition zone they want to see, can retell at least one specific number and one highlight of an artifact, and know where to look up that day's opening information |
| Core Message / Ask / Action | Sanxingdui is not a pile of scattered "strange objects"—it is a sacrificial site of a Shu-dynasty capital city from the late Shang period, and every heavy artifact can be pinned to a specific pit number, date, and size |
| Delivery Context | The primary use is self-service browsing on a touchscreen at the exhibition-hall entrance, with no guide and no remote control, and visitors navigate only through on-screen buttons; the secondary use is staff answering questions quickly on a tablet |
| Artifact Afterlife | Loops long-term on site; the museum updates the visiting-information pages itself per daily announcements, while the remaining pages stay stable |
| Reading Mode | balanced |
| Content Strategy | Facts are transcribed exactly as given by the source's basis, with no calculation, no rounding, and no merging of units; for any number the research draft flags as having conflicting bases (new-museum opening date, total height of the Large Standing Figure, weight of the gold scepter, total number of artifacts from the new pits), the page must pick one and note the source and year on the same page; the deck's own summaries (timeline, artifact catalog, quick-reference table) are marked with the word "compiled" |
| Design Style | Direction 0 "Bronze Night Exhibition": deep-field gold light—with near-black ink green as the base, gold and patina taking all the attention, precise geometry and restrained decoration, and artifact photographs floating on a dark field |
| AI Image Acquisition Path | not applicable (no AI image source selected) |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — final Stage-2 proactive policy (proactive_speaker_notes: true); the touchscreen has no guide, so the notes are for museum staff training and tablet Q&A |
| Custom Animations | enabled — final Stage-2 proactive policy (proactive_custom_animations: true); the user's original words "there must be animation" are an explicit instruction, and adjacent pages in this deck share the same mental map, making it suitable to continue through visible state |
| Narration Audio | disabled — final Stage-2 proactive policy (proactive_narration_audio: false); no audio is played aloud in the common space of the exhibition hall |
| Created Date | 2026-09-17 |

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | PPT 16:9 |
| Dimensions | 1280 × 720 |
| viewBox | `0 0 1280 720` |
| Margins | 64 px on all sides; the bottom navigation bar occupies y=624..704, and body content does not enter that band |
| Content Area | x=64..1216, y=64..608 (width 1152, height 544) |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Mode References**: instructional
- **Mode Behavior**: Uses the instructional "decompose then sequence" as the sole skeleton, reworked into menu-style explanation for a touchscreen: the home page breaks the deck into four tappable entry points and gives an expected length for each path; each exhibition zone first uses a chapter page to explain "what to see in this section", then unfolds it step by step on content pages; the key-artifact zone presents the seven objects in a completely parallel way—each page fixes four things "date / pit number / key dimensions / highlight", in the same order and at the same depth, so visitors can compare across; page titles say what the page teaches, not judgment sentences. Visitors can enter from any entry point and exit at any time, so every page is self-contained and does not depend on the previous page's setup.
- **Visual style**: custom
- **Visual Style References**: dark-tech
- **Visual Style Behavior**: Takes dark-tech's three things—dark field, glow, precise geometry—and swaps them into the vocabulary of bronze and gold: near-black ink green spread as depth, fine gold lines and large low-opacity numbering floating behind the content layer, cards using 1px gold strokes instead of filled blocks, and corners nearly square (8px); attention is carried by locally high-contrast gold glow while everything else is pushed down; depth relies on outer glow and layering, not drop shadows; artifact photographs are set directly on the dark field with a very light vignette at the edges, unframed. Monospace is used only for labels that need precise readings, such as dimensions and pit numbers, while body text keeps the clarity of a Chinese sans-serif.
- **Theme**: Deep-field gold light—visitors look up at the screen in a dim exhibition hall, and the screen itself is a lamp; gold appears only in "tappable" and "key number" places, so navigation and facts glow by themselves
- **Tone**: Solemn, reliable, restrained; the tone of a museum placard, not that of a marketing page

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | `#0E1512` | Full-page base color for the whole deck, near-black ink green, simulating the dark bronze areas under the dim hall environment |
| Secondary background | `#17211D` | Base for cards, quick-reference table rows, and the navigation bar, one step above the main base |
| Primary | `#C9A227` | Gold—the sole main color for tappable elements (navigation buttons, menu entries, external links) and key numbers |
| Accent | `#4FB9A5` | Patina—chapter markers, current-location indicators, timeline nodes |
| Secondary accent | `#C6704A` | Terracotta red—pit-number labels and artifact-level markers such as "prohibited from leaving the country" |
| Body text | `#E9E5D9` | Rice-white body text, the main reading color on the dark field |
| Secondary text | `#A8A396` | Annotations, source lines, units, basis notes |
| Divider | `#2A3630` | Fine dividers, non-emphasized states of card strokes, table grids |

Additional anchored neutral layers (recurring throughout this deck and already having stable meaning):

| Role | HEX | Purpose |
| --- | --- | --- |
| Surface | `#1D2A24` | Raised surface floating above the secondary background, used for the currently selected menu entry and the main data block of artifact pages |
| Scrim | `#0E1512` | Darkening layer for placing text over artifact photographs (opacity decided at execution time) |
| Grid | `#212C27` | Hairlines of the quick-reference table and timeline, lighter than the divider |

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Chinese sans-serif / heavy, placard-like | SimHei | Arial | sans-serif |
| Body | Chinese sans-serif / neutral, clear on screen | Microsoft YaHei | Arial | sans-serif |
| Data | Monospace / precise readings | Consolas | Consolas | monospace |
| Display | Chinese sans-serif / heavy, readable from afar | SimHei | Arial | sans-serif |

- **Title stack**: `SimHei, Arial, sans-serif`
- **Body stack**: `Microsoft YaHei, Arial, sans-serif`
- **Data stack**: `Consolas, Microsoft YaHei, monospace`
- **Display stack**: `SimHei, Arial, sans-serif`
- **Role rationale**: The Data role is separate from the body family because dimensions, weights, pit numbers, and dates recur across the seven artifact pages and the quick-reference table and require monospace alignment for horizontal comparison; the Display role declares its family explicitly because the cover title, the huge chapter numbers, and the large dimension numbers on artifact pages all need Title's heavy sans-serif feel, and without a declaration the role would fall back to the Body family; the remaining roles (Lead, Nav label, Annotation, Footnote) follow the Title/Body families and only anchor their font size.

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 24 |
| Title | 42 |
| Subtitle | 32 |
| Annotation | 18 |
| Display | 72 |
| Lead | 28 |
| Data | 26 |
| Nav label | 20 |
| Footnote | 16 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: The gaze lands first on the title or key image in the upper third of the page, then moves down to the fact blocks, and only last to the bottom navigation bar; the navigation bar's position is constant throughout the deck, so visitors need not look for it once they have learned it
- **Composition tendency**: Content pages favor a two-zone relationship of "facts on the left / image on the right" or "key visual on top / four fact columns below"; menu pages and catalog pages use a vertical arrangement of tappable entries to carry the whole composition; artifact pages keep the same macro relationship fixed, producing variation through differences in content rather than layout
- **Cross-page continuity**: The bottom navigation bar, page numbers, and source lines—three framing elements—keep the same position and form throughout the deck; each exhibition zone has a constant color marker (accent color block + zone name) in the page header; the four-column fact block on artifact pages keeps the same relative relationship across the seven pages, with only content and key image changing
- **Spacing posture**: variable by page rhythm—chapter pages and menu pages have ample whitespace, while artifact pages and the quick-reference table are more compact but constrained by the grid
- **Spacing anchors**: page margin 64 px; block gap 28 px; column gutter 32 px; corner radius 8 px; body leading 1.55

## VI. Icon Usage Specification

- **Primary bundled library**: tabler-outline
- **Stroke Width**: 2

| Icon Path | Suitable Scenarios |
| --- | --- |
| tabler-outline/home | Back to home |
| tabler-outline/arrow-left | Previous page |
| tabler-outline/arrow-right | Next page |
| tabler-outline/list | Return to artifact catalog, menu marker |
| tabler-outline/ruler | Dimensions |
| tabler-outline/calendar | Date |
| tabler-outline/shovel | Pit number, excavation |
| tabler-outline/certificate | Artifact level, prohibited from leaving the country |
| tabler-outline/star | Highlight |
| tabler-outline/crown | Royal power, Large Standing Figure |
| tabler-outline/tree | Bronze Sacred Tree |
| tabler-outline/eye | Protruding-Eyes Mask |
| tabler-outline/mask | Mask-type artifacts |
| tabler-outline/coin | Gold artifacts, gold mask |
| tabler-outline/box | Container-type artifacts such as the turtle-shell-shaped grid vessel |
| tabler-outline/flame | Sacrifice, burnt offering |
| tabler-outline/building-bank | Museum, capital city |
| tabler-outline/clock | Opening hours |
| tabler-outline/ticket | Ticket prices, reservations |
| tabler-outline/world | Official website |
| tabler-outline/map-pin | Museum address |
| tabler-outline/phone | Customer service phone |

## VII. Visualization Reference List

| Page | Family | Template | Usage |
| --- | --- | --- | --- |
| P15 | table | record_table | Lays out the seven key artifacts side by side under the same set of fields for visitors to look up at once before leaving the menu |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| sanxingdui_museum_exterior.jpg | 1280x720 | 16:9 | Place anchor for the home menu, letting visitors confirm "I am in this museum" | Photo | Recedes behind the menu entries as the full-page backdrop, leaving a quiet area on the right or lower part to carry the tappable entries | adaptive | web | Sourced | The exterior of the Sanxingdui Museum's new building or a panorama of the site, in daylight or twilight; needs an area of low detail and quiet for text, with no obvious watermark or close-up of faces | none | local |
| bronze_standing_figure.jpg | 560x720 | 7:9 | Identification of the Bronze Large Standing Figure | Photo | Stands vertically on the left side of the page, with the figure complete and head and feet uncropped, leaving the right side for the four fact columns | no-crop | web | Sourced | A full view of the Sanxingdui Bronze Large Standing Figure, frontal or three-quarter view, including the base; it must be a photograph of the actual artifact, not a line drawing or replica | none | local |
| bronze_sacred_tree.jpg | 560x720 | 7:9 | Identification of Bronze Sacred Tree No. 1 | Photo | Vertical full height, with the treetop and base both in frame, the tree's outline anchoring the left half of the page | no-crop | web | Sourced | A full view of Sanxingdui Bronze Sacred Tree No. 1, with the three tiers of nine branches and the dragon along the trunk clearly visible; a dark or neutral background is preferred | none | local |
| bronze_mask_protruding_eyes.jpg | 720x480 | 3:2 | Identification of the Bronze Protruding-Eyes Mask | Photo | Horizontal, centered slightly high, with both ears fully in frame, leaving the lower area for dimension numbers | no-crop | web | Sourced | A frontal view of the Sanxingdui Bronze Protruding-Eyes Mask with complete columnar eyeballs and large ears; avoid a close-up that shows only part of the eyes | none | local |
| gold_scepter.jpg | 720x400 | 9:5 | Identification of the gold scepter and pattern details | Photo | Spans the page width horizontally, with the scepter laid horizontally and the patterned end facing the fact column | no-crop | web | Sourced | A full view of the Sanxingdui gold scepter or an unfolded view of its flat-engraved pattern, with the pattern band of human heads, birds, and fish clearly visible | none | local |

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Filename**: match each SVG filename under `notes/`
- **Content**: Each page's notes are based on the information actually present on that page's final SVG, and do not introduce facts not shown on the page; the notes are aimed at museum staff and the tablet Q&A scenario, explaining what this page wants visitors to take away, where visitors' common misunderstandings are, and one background sentence that can be added; for pages involving conflicting bases, the notes must state which basis this page uses and what the other basis is; no speech-style colloquialisms and no timing cues
- **Total duration**: not applicable (self-service browsing has no fixed duration); keep each page's notes within 80–140 characters
- **Notes style**: Plain and explanatory; first explain how to read this page, then the points most likely to be asked about
- **Presentation purpose**: First let visitors understand the exhibition-zone structure and choose a path, then explain date, pit number, dimensions, and highlight for each key artifact, and finally deliver the practical visiting information
