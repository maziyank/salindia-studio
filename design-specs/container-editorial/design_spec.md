<!-- ppt-master-schema: design-spec/v1 -->
# container_shipping_editorial_ppt169_20260918 - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | container_shipping_editorial_ppt169_20260918 |
| Canvas Format | PPT 16:9 (ppt169) 1280 × 720 |
| Page Count | 12 |
| Primary Language | zh-CN |
| Target Audience | Company book-club members from various departments, not logistics specialists; some have read *The Box* and some haven't, but all are skeptical of "how could an iron box matter so much" |
| Communication Intent | First use the concrete scene of that 1956 voyage to pull the topic from "logistics common sense" to "a historical turning point," then explain the two mechanisms of standardization and intermodalism, and finally lay out the costs and today's scale, leaving one question that can be discussed on the spot; the order cannot be reversed, and mechanisms take priority over scale figures |
| Desired Audience Outcome | Can restate the three conditions that made containerization work (the box, the standard, the whole chain), can cite at least two quantified comparisons with years ($5.83/ton → $0.16/ton; full containerization current-period +248%), and is willing to speak up on "what might be the next container today" |
| Core Message / Ask / Action | What changed the world wasn't the iron box—it was everyone agreeing to use the same box; what's truly scarce is the standard that makes each party abandon its own solution |
| Delivery Context | Primarily a ~25-minute live book-club talk with projection, open to interruptions at any time; secondarily a reading-notes deck to browse after the event |
| Artifact Afterlife | Archived as book-club records, forwarded internally, and referenced for future book-club topics |
| Reading Mode | balanced |
| Content Strategy | Not specified, so the balanced default applies: reorganize the narrative line based on the facts in the research supplement, without copying the source order; all external facts keep their source and year, and self-built classification frameworks are marked "Compiled" on the page |
| Design Style | Magazine-style full-bleed photo editorial (custom mode + custom visual style), with photos carrying the argument and text reversed out on gradient scrims |
| AI Image Acquisition Path | auto |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — final Stage-2 active value of true under client confirmation (also the workflow default); the live book-club talk needs a page-by-page narrative line and discussion hooks |
| Custom Animations | enabled — final Stage-2 active value of true under client confirmation; the deck has a cross-page chapter rail `chapter-rail` that repositions page by page between P01→P05 and P07→P09, giving Morph a clear job; the photos themselves follow a "darkened teaser → full-bleed reveal" static framing continuity and do not take part in Morph—the picture slots on structured pages are placeholders, and export rewrites them into layout placeholders, so they can't be paired |
| Narration Audio | disabled — final Stage-2 active value of false under client confirmation; a live speaker is present, so no narration track is needed |
| Created Date | 2026-09-18 |

- **Template Application**: Uses all 10 prototypes of the library layout `editorial_bleed`—`chapter_full` and `full_statement` are used twice each, and the rest once each, for 12 pages total. The structure is strictly followed: Master/Layout keys and slot id/type/index/default bounds are never changed; each page's scrim remains a Slide-local `decoration` placed after the image slot per the layout convention, and is not moved up into the Layout. Only three kinds of preview values may change—(1) the prototype's neutral preview colors (`#0F172A` for `master-background`; `#475569` for `split-bleed-accent` / `split-bleed-reverse-accent` / `full-statement-accent`) are replaced with this deck's locked palette; (2) text-carrier font sizes are changed from the prototype's preview values to this deck's locked role anchors, with baselines corrected accordingly so they stay within the original slot frames; (3) the image carriers' `preserveAspectRatio` is changed from the `none` used for placeholder pixels to `xMidYMid slice`, so real photos crop as full-bleed. A fourth allowed change is scrim intensity: visual-review measured that the prototype's `triptych-top-paint` (0.78→0), `triptych-bottom-paint` (0→0.80), and `hero-side-scrim-paint` (0.88→0.30→0) had already decayed to near full transparency at the actual text placement points, failing text contrast, so intermediate stops were added to these three gradients and the top fade band was extended from 200 px to 300 px—the four text-overlay techniques (bottom fade / directional scrim / full wash / radial vignette) and slot geometry are all untouched, only intensity was adjusted. The source line, the "Compiled" marker, and the small comparison text on P10 are Slide-local text; they enter no slot and do not alter the Layout contract.

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | PPT 16:9 |
| Dimensions | 1280 × 720 |
| viewBox | `0 0 1280 720` |
| Margins | 80 px text margin on all four sides; images have no margin and touch at least one canvas edge |
| Content Area | Text 80,80 – 1200,640; images occupy the full frame or the split region declared by the prototype |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Mode References**: narrative, showcase
- **Mode Behavior**: Opens with the three concrete numbers of that one ship on April 26, 1956, following a tension arc of "the cost of the old world → that ship → why it didn't change the world right away → how the standard came to be → war pushes it to Asia → the cost and today's scale → a question left for the book club"; each chapter closes with an arguable judgment rather than a summary. The page voice follows showcase's rhythm: one claim per page, numbers set as large comparative type at the layout's focal point, and explanation left to the speaker and notes.
- **Visual style**: custom
- **Visual Style References**: photo-editorial, editorial, data-journalism
- **Visual Style Behavior**: Full-bleed photos carry the argument (photo-editorial): each page's image touches at least one canvas edge, text is reversed out over black gradient scrims, and no cards, rounded containers, or shadows appear in the layout. Hierarchy is established by editorial's magazine rules: a 6 px orange bar as the opening stroke for chapters and split pages, a fixed 24 px block gap between title and body, and body text starting at the top-left. The evidence layer is handled as data-journalism: every layout with external facts carries a 16 px source line in the 80 px text bottom margin, stating source and year; self-built classification frameworks are marked "Compiled" at the page's right end. The only hot spot color is container orange, given only to numbers and one keyword; everything else falls to reversed white and secondary gray-blue.
- **Theme**: An editorial layout in the harbor at night—deep blue-black as the base board, historical passages in monochrome and contemporary passages in full color, with the same photo recurring across pages as "darkened teaser → full-bleed reveal," forming the deck's continuous motif.
- **Tone**: Restrained, concrete, arguable; like a long-form report with a picture plate, not training material.

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #0B1220 | Deep blue-black base board, Master background; visible only where photos don't cover (the text half of split pages, the two full_statement pages) |
| Secondary background | #16212F | Secondary dark surface, used when the text half of a split page needs to separate from the base board |
| Primary | #4A86B4 | Harbor steel blue, secondary emphasis: the cool end of section bars, attribution lines on quote pages, secondary labels in captions |
| Accent | #E2761C | Container orange, the deck's only hot spot: numbers, chapter bars, one word in a key judgment |
| Secondary accent | #BCD4E8 | Light steel blue, chapter rail and "Compiled" marker; lightened from #8FB4CE after visual-review so 20 px rail type reaches a composited contrast of 4.5 over photos |
| Body text | #E8EFF6 | Reversed body and titles |
| Secondary text | #C7D3DE | Source lines, attribution lines, chapter descriptions; lightened from #A6B8C9 after visual-review so 16 px source lines reach a composited contrast of 4.5 over photos |
| Divider | #2B3A4C | Fine dividers and dark-surface boundaries |
| Scrim | #000000 | Ink color for all text-overlay gradients (graded with stop-opacity, never a solid rect) |
| Surface | #16212F | Dark backing for the text half |

### AI Image Strategy

- **Image Rendering**: custom
- **Image Rendering References**: corporate-photo, editorial
- **Image Rendering Behavior**: Line and texture are handled by corporate-photo—documentary photography at real focal lengths, natural and artificial light mixed, preserving the actual texture of skin, metal, and concrete, with real depth of field pulling the subject out of the background, no illustration treatment, and no text, signage lettering, or recognizable trademarks in the frame. Composition and color discipline are handled by editorial—one main focal area, alignment to invisible column lines, a low-contrast quiet area left for text, grading converging on a deep blue-black base plus one spot of container orange, with edges croppable without losing information. Historical passages desaturate within the same photographic language, use warm-gray highlights, and retain slight grain; contemporary passages keep full-color cool night scenes; depth comes from light, not filters.
- **Visual**: Documentary photos of ports and docks: gantry cranes, container stacks, decks, old break-bulk cargo operations, military supply piers, a mega ship at dawn
- **Mood**: Industrial, weighty, with a slight sense of historical distance; like the spread plates in a *National Geographic* or *Fortune* long-form report

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Sturdy, uniform-weight sans that holds up over photos without being eaten by highlights | SimHei | Cambria | sans-serif |
| Body | Modern sans that stays stable both on screen and in projection | Microsoft YaHei | Cambria | sans-serif |
| Display | Reversed large-type assertions with square terminals | SimHei | Cambria | sans-serif |
| Chapter title | Same axis as Title, scaled up to chapter size | SimHei | Cambria | sans-serif |
| Chapter number | Chapter numbers opening as serif figures, with an editorial feel | Cambria | Cambria | serif |
| Quote | Quotes on the same axis as Title, centered and symmetrical | SimHei | Cambria | sans-serif |
| Hero number | Focal-point numbers of the layout, in serif lining figures | Cambria | Cambria | serif |

- **Title stack**: SimHei, Cambria, sans-serif
- **Body stack**: Microsoft YaHei, Cambria, sans-serif
- **Display stack**: SimHei, Cambria, sans-serif
- **Chapter title stack**: SimHei, Cambria, sans-serif
- **Chapter number stack**: Cambria, SimHei, serif
- **Quote stack**: SimHei, Cambria, sans-serif
- **Hero number stack**: Cambria, SimHei, serif
- **Role rationale**: `chapter_number` and `hero_number` switch from the body family to Cambria because the deck's editorial character rests on Latin letters and figures—SimHei on the Chinese side keeps text readable over photos, while Cambria's lining figures carry the "magazine feel"; both are faces preinstalled with Windows PowerPoint; `quote` / `chapter_title` / `display` reuse the title family, differing only in size role.

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 24 |
| Title | 40 |
| Subtitle | 30 |
| Annotation | 20 |
| Footnote | 16 |
| Display | 64 |
| Chapter title | 52 |
| Chapter number | 56 |
| Quote | 44 |
| Hero number | 150 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: The eye lands first on the subject of the full-bleed photo, then enters the text from the dark side along the gradient scrim; text blocks set from the top-left, and numbers are the only element allowed to steal focus on each page.
- **Composition tendency**: Each page resolves only one claim; photos are either full-frame or split into halves/thirds/quarters as declared by the prototype, never inset into a bordered illustration; text always sits on the darkest side of the photo.
- **Cross-page continuity**: The chapter rail `chapter-rail` is the deck's only Morph carrier, starting from "Company Book Club" on the cover and repositioning page by page across P01→P02→P03→P04→P05 and P07→P08→P09 (Slide-local groups, pairable). The "darkened teaser → full-bleed reveal" of the same photo (P02→P03, P04→P05) and the mega ship in the lower-right quarter cell scaling up to full-frame on the closing page (P11→P12) are static matched-framing continuities (#C3-01 / #C2-02) and are not Morph-paired—these images all sit in picture slots, and structured export rewrites the slots as layout placeholders. The orange bar recurs across the two full_statement pages and the two split pages; the source line's position and size are consistent across the deck.
- **Spacing posture**: Varies by page_rhythm—anchor pages hold only a title and one supporting line, dense pages hold four pieces of evidence plus a source line, breathing pages hold only one number or one quote.
- **Spacing anchors**: page margin 80 px; block gap 24 px; column gutter 80 px; corner radius 3 px (only for emphasis bars); body line spacing 38 px.

## VI. Icon Usage Specification

- **Primary bundled library**: tabler-outline
- **Stroke Width**: 2

| Icon Path | Suitable Scenarios |
| --- | --- |
| icons/tabler-outline/ruler.svg | Dimensions, specifications, measurement criteria |
| icons/tabler-outline/lock.svg | Locking, patent renunciation, mechanical locks |
| icons/tabler-outline/stack-2.svg | Stacking, units of measure, countability |
| icons/tabler-outline/ship.svg | Ships, routes, ocean freight |
| icons/tabler-outline/clock.svg | Labor hours, port time, turnaround |
| icons/tabler-outline/world.svg | Global scope, multinational adoption |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cover_night_gantry.jpg | 2752×1536 | 16:9 | P01 cover key visual: night-harbor gantry cranes and container stacks | Photo | Full-bleed, with the lower half kept low-contrast so the title and that ship's three numbers sit in the darkest area | adaptive | ai | Generated | A container terminal at night, several gantry cranes' steel structures rising from bottom to occupy the upper half, distant container stacks lit with warm sodium points; the lower half is a detail-free dark water surface and terminal yard | none | hero_page |
| breakbulk_1950s.jpg | 2752×1536 | 16:9 | P03 split-page left half: break-bulk cargo work before containers | Photo | Half-bleed on the left of the frame, subject action centered, with croppable margin on both sides | adaptive | ai | Generated | A 1950s general-cargo dock, several dockworkers unloading sacks and wooden crates from a cargo net, goods scattered across the pier, booms and cables cutting diagonally across the frame; action centered, shoulders and sacks as the visual subject | none | local |
| chapter1_duotone.jpg | 2752×1536 | 16:9 | P02 Chapter One base image: a monochrome teaser of the old world | Derivative | Full-bleed, with the prototype's built-in gradient wash applied once more, keeping only silhouette-level information | adaptive | ai | Generated | Derived from breakbulk_1950s.jpg; treatment=duotone; toning the same break-bulk photo into warm gray monochrome as Chapter One's darkened teaser, to be revealed full-frame on the next page | none | local |
| idealx_deck.jpg | 2752×1536 | 16:9 | P04 split-page right half: aluminum boxes on the Ideal X deck | Photo | Half-bleed on the right of the frame, rows of boxes receding into depth along the perspective lines | adaptive | ai | Generated | The deck of a 1950s converted tanker, rows of unmarked aluminum boxes secured to the deck frame, surfaces with rivets and tie rods, with masts, piping, and sea in the background; perspective lines run from near to far | none | local |
| quote_blur.jpg | 2752×1536 | 16:9 | P05 quote-page base image: an out-of-focus version of the same deck | Derivative | Full-bleed and completely out of focus, serving only as a color field for the centered quote | adaptive | ai | Generated | Derived from idealx_deck.jpg; treatment=blur; heavy Gaussian blur and slight desaturation of the P04 deck photo, giving the centered quote an even dark field | none | local |
| iso_container_doors.jpg | 2752×1536 | 16:9 | P07 Chapter Two base image: standard container doors and yard | Photo | Full-bleed, where the prototype's even wash removes half the contrast, so the subject needs large masses | adaptive | ai | Generated | A container yard at dusk, a row of container doors facing the camera, lock bars, hinges, and corner fittings clearly visible on the doors, plain unlettered surfaces; perspective extending right along the row | none | local |
| std_band_size.jpg | 1651×2888 | 0.57:1 | P08 left band: dimensions | Photo | Vertical band bleed, measuring action centered | adaptive | slice | Generated | Sliced from sheet_standard_trio.png (1x3, cell 1) | none | local |
| std_band_lock.jpg | 1650×2888 | 0.57:1 | P08 middle band: corner fittings and twist locks | Photo | Vertical band bleed, metal close-up centered | adaptive | slice | Generated | Sliced from sheet_standard_trio.png (1x3, cell 2) | none | local |
| std_band_count.jpg | 1651×2888 | 0.57:1 | P08 right band: countable container stacks | Photo | Vertical band bleed, stack array centered | adaptive | slice | Generated | Sliced from sheet_standard_trio.png (1x3, cell 3) | none | local |
| vietnam_supply_port.jpg | 2752×1536 | 16:9 | P09 full base image: military supply pier | Photo | Full-bleed, with the left 880 px darkened by a directional scrim, so the subject must be right of center | adaptive | ai | Generated | A late-1960s military supply pier, with a freighter docked, rows of boxes and military supplies piled ashore, cranes and trucks working; the subject is in the right third, with open pier ground and sky on the left | none | local |
| scale_cell_piers.jpg | 2586×1444 | 16:9 | P11 top-left: an empty old pier | Photo | Quarter-frame bleed, pontoon perspective centered | adaptive | slice | Generated | Sliced from sheet_scale_quad.png (2x2, cell 1) | none | local |
| scale_cell_elizabeth.jpg | 2586×1444 | 16:9 | P11 top-right: a newly built container terminal | Photo | Quarter-frame bleed, gantry crane array centered | adaptive | slice | Generated | Sliced from sheet_scale_quad.png (2x2, cell 2) | none | local |
| scale_cell_yard.jpg | 2586×1444 | 16:9 | P11 bottom-left: contemporary night container stacks at a port | Photo | Quarter-frame bleed, stack array centered | adaptive | slice | Generated | Sliced from sheet_scale_quad.png (2x2, cell 3) | none | local |
| scale_cell_megaship.jpg | 2586×1444 | 16:9 | P11 bottom-right: a mega container ship at dawn | Photo | Quarter-frame bleed, hull broadside centered, same subject as the closing page | adaptive | slice | Generated | Sliced from sheet_scale_quad.png (2x2, cell 4) | none | local |
| closing_shanghai_dawn.jpg | 2752×1536 | 16:9 | P12 closing-page full frame: mega ship and port at dawn | Photo | Full-bleed, with the lower third kept low-contrast to carry the closing line | adaptive | ai | Generated | A mega container ship at dawn, fully loaded, leaving the port; the hull broadside occupies the middle of the frame, quay-crane silhouettes in the distance; same subject and moment as P11's bottom-right cell, but framed to full size | none | local |

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Filename**: match each SVG filename under `notes/`
- **Content**: For each page, a spoken narrative line for the presenter: first a one-line transition from the previous page, then the causes and details not fully written on the page, and finally a question or pause point to throw to the room. Every external number in the notes repeats its source and year, matching the fact_id in `sources/container_shipping_research.facts.json`; no new facts outside the research supplement may be introduced. The nine source conflicts listed in the research supplement's final section (second author being El-Sahli; the 1956 cost taken as $5.83; Vietnam monthly volume taken as 1,200; McLean's birth year taken as 1913; the three competing years for ISO 668's first edition; etc.) are explicitly flagged for the presenter in the notes on relevant pages, so they don't give a wrong version when questioned on the spot.
- **Total duration**: about 25 minutes (12 pages, averaging 2 minutes each, with P05 and P10 each reserving 1 minute of pause for the room to react)
- **Notes style**: conversational—a book-club voice, readable aloud directly, with on-site stage directions like "you could pause here and ask the group" allowed
- **Presentation purpose**: First use that 1956 voyage to pull the topic from logistics common sense to a historical turning point, then explain the two mechanisms of standardization and intermodalism, and finally lay out the costs and today's scale, leaving one question that can be discussed on the spot
