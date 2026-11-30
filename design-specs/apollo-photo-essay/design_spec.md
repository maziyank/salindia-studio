<!-- ppt-master-schema: design-spec/v1 -->
# apollo_photo_essay - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | apollo_photo_essay |
| Canvas Format | PPT 16:9 (1280×720) |
| Page Count | 13 |
| Primary Language | zh-CN |
| Target Audience | Chinese-speaking audience interested in space history but not professional readers; they know the name "Apollo moon landing", remember one or two photographs, but cannot say clearly how many events actually happened over these four years |
| Communication Intent | First let the photographs establish a sense of presence, then use a small number of precise numbers to thread the four years into a retellable timeline; the priority order is "seeing" first, "remembering" second, and "understanding technical details" is outside the scope of this deck |
| Desired Audience Outcome | After watching, viewers can name the four key moments of these four years (1968 lunar orbit, 1969 landing, 1970 accident, 1972 finale), know who took each photograph in the deck and when, and realize that "the last time we left the lunar surface" was more than half a century ago |
| Core Message / Ask / Action | From December 21, 1968 to December 19, 1972, 1,459 days, humanity reached the Moon nine times, landed on it six times, twelve people walked on the lunar surface—and then never went back |
| Delivery Context | Mainly a photo-essay-style screening with a live speaker, about ten minutes; secondarily a text-and-image record for independent browsing after the event |
| Artifact Afterlife | Included in the example library as a photo-editorial style reference deck, available to be screened again, cited, and broken up for reuse |
| Reading Mode | presentation |
| Content Strategy | Topic-type input; all externally verifiable facts come from this round's topic-research; the structure is built by this deck (a four-act arc), but every number and date must be attached to a fact_id. When sources conflict on a figure, choose one and note the basis on the page; never place the two bases side by side or add them together; numbers computed by this deck itself (such as 1,459 days) are marked "computated by this deck" and carry no fact_id |
| Design Style | photo-editorial × narrative: full-bleed photography leads, text only identifies and counts; a dark, quiet text side, with a single rust-orange accent used only on numbers, hairlines, and keywords |
| AI Image Acquisition Path | not applicable |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — workflow default `true`, no explicit instruction to the contrary |
| Custom Animations | enabled — the user explicitly requested "custom animations must be done, with ≥ 2 groups of Morph and carry-over objects" |
| Narration Audio | disabled — workflow default `false`, the user did not request narration audio |
| Created Date | 2026-09-04 |

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | PPT 16:9 |
| Dimensions | 1280 × 720 |
| viewBox | `0 0 1280 720` |
| Margins | 72 px on all sides |
| Content Area | 1136 × 576 (x 72–1208, y 72–648); the photo and scrim on full-bleed pages are not bound by this |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Visual style**: custom
- **Theme**: A monthly photo journal about four years. Photographs are the spine of the layout; text only speaks in the dark areas the photographs leave open. The whole deck shares a single "mission stamp"—a hairline plus a line of numbering like `1968 · APOLLO 8`; it appears at the same position on every page, and moves and is rewritten between adjacent pages, becoming the thread that stitches the thirteen pages together
- **Tone**: Restrained, specific, weighty. No lyricism, no exclamations; weight comes from an exact moment (`02:56:15 UTC`), an exact frame number (`AS11-40-5903`), and an exact distance (`400,171 kilometers`)

- **Mode References**: narrative
- **Mode Behavior**: Follow the narrative's situation → tension → resolution across the four years: 1968 stakes the bet (leaving Earth orbit first), 1969 delivers (landing and those 2 hours 31 minutes), 1970 collapses (the oxygen tank and the arc home), 1971–72 wraps up (driving, geologists, the last step). Page titles are written as sentences that push the story forward rather than labels ("They Had Gone to Look at the Moon", "The Line Was in the Past Perfect"); tension and breathing alternate, with no mechanical rotation of density; people, moments, and equipment are the handles, and the abstract "human feat" is not used as evidence.
- **Visual Style References**: photo-editorial
- **Visual Style Behavior**: Full-bleed photographs are the spine of the page, and text only identifies, counts, and captions; page decoration consists solely of hairline rules, numbered stamps, and small captions, and no card, icon, or shadow competes with the photographs for attention. The composition rotates among four types—L-shaped text zone, title straddling the photo's light-dark boundary, an edge-bleeding floating caption card, and, when there is no photo, a fallback editorial multi-column text page. Whitespace is given to text, bleed to photographs; the text side is always a quiet neutral dark, and rust orange appears only on numbers, hairlines, and one or two keywords. The whole deck is flat, and the only permitted gradient is the directional scrim used to place text over photos.

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #0B0E11 | Deep-space base color; areas not covered by photos and the full-page base of text pages without photos |
| Secondary background | #161A20 | Quiet text-side field, floating caption cards, and table base |
| Primary | #E9E4D9 | Bone white: titles, primary text, the body of the stamp |
| Accent | #D2622B | Rust orange: numbering, hairlines, one or two keywords per page; never as a fill |
| Secondary accent | #6E7B8A | Cool gray-blue: secondary markers, table headers, non-critical grouping lines |
| Body text | #DAD5CA | Body text and pull quotes |
| Secondary text | #98A0A9 | Captions, basis notes, annotations |
| Divider | #39414A | Dividing hairlines, table horizontal rules |
| Scrim | #06080B | Base color of the directional gradient laid over photographs, ensuring bone-white text stays readable on photos |
| Surface | #1E242B | Raised surface of table zebra rows and caption cards |

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Editorial serif: thin horizontals and thick verticals, the skeleton of a publication title | SimSun | Times New Roman | — |
| Display | The same serif skeleton as Title, scaled up to the size of the cover and hero numbers | SimSun | Times New Roman | — |
| Body | Clean sans-serif: neutral, unobtrusive, still readable at small sizes | Microsoft YaHei | Arial | — |

- **Title stack**: `Times New Roman, SimSun`
- **Body stack**: `Arial, Microsoft YaHei`
- **Display stack**: `Times New Roman, SimSun`
- **Role rationale**: Only one additional family role is added, `display`—the cover title and hero number (1,459) need the same serif skeleton as page titles, and if they inherited the Body stack they would turn sans-serif, breaking away from the whole deck's editorial serif title system; `annotation` / `footnote` (captions, numbering, credits, basis notes) inherit the Body stack and do not get a separate family.

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 30 |
| Title | 54 |
| Subtitle | 40 |
| Annotation | 22 |
| Display | 78 |
| Footnote | 18 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: The photograph is seen first, then the title set over its light-dark boundary, then a body of no more than two sentences, and only last the small captions and credits. Each page has only one visual protagonist
- **Composition tendency**: Four compositions rotate—L-shaped text zone (along the left and bottom edges), title straddling the photo's light-dark boundary, an edge-bleeding floating caption card, and, when there is no photo, a fallback editorial multi-column text page; the same one is not repeated on two adjacent pages
- **Cross-page continuity**: The mission stamp (a line of small text like `1968 · APOLLO 8` plus a rust-orange hairline) appears at the same position on every page and is the framing element of the whole deck; between adjacent pages it carries over, moves, and rewrites its numbering, becoming the carry-over object for Morph
- **Spacing posture**: varies: full-bleed photo pages breathe extremely (text occupies only a corner), while text pages and table pages may be dense
- **Spacing anchors**: Page margin 72 / block spacing 32 / column gutter 40 / corner radius 4 / body line height 48

## VI. Icon Usage Specification

- **Primary bundled library**: none

| Icon Path | Suitable Scenarios |
| --- | --- |

## VII. Visualization Reference List

| Page | Family | Template | Usage |
| --- | --- | --- | --- |
| P11 | table | record_table | Launch time, landing site, and samples brought back for each of the six successful landings, one mission per row |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01_launch.jpg | 1280x720 | 16:9 | Cover: Saturn V lifting off the ground at night | Photography | Full bleed as the cover field, with the dark side kept on the left for the L-shaped text zone; #P1-01 + #M2-01 directional scrim for text | adaptive | web | Sourced | Apollo 17's night launch in the early hours of 1972-12-07: Saturn V's flames light up the launch site and clouds, with reflections falling on the water, landscape framing, and the left side and top of the frame in night dark areas suitable for text; it must be the moment of liftoff, not a static photo of the tower | — | — |
| 02_earthrise.jpg | 1280x720 | 16:9 | Apollo 8's "Earthrise", the deck's first turning point | Photography | Full bleed; title straddles the light-dark boundary of the lunar horizon; #P1-01 + #M2-01 | adaptive | web | Sourced | NASA AS08-14-2383 "Earthrise": the Earth hangs half-lit above the lunar horizon, the lunar surface occupying the lower half of the frame, landscape framing, with the dark lunar area on the right or bottom suitable for text; it must be this frame itself, not a later redrawn or artistic re-creation version | — | — |
| 03_ladder.jpg | 760x720 | 19:18 | Apollo 11: Aldrin descending the lunar module ladder | Photography | Vertical crop placed on the right, with an L-shaped text zone on the left and bottom edges; #M1-01 geometric crop + #P1-02 | adaptive | web | Sourced | NASA AS11-40-5868: Buzz Aldrin with his back to the camera, hands on the ladder, descending from the lunar module, with the lunar module leg and ladder fully within the frame; vertical composition, subject centered slightly to the right | — | — |
| 04_visor.jpg | 1280x720 | 16:9 | Apollo 11: Aldrin visor portrait, with Armstrong reflected in the visor | Photography | Full bleed, subject centered slightly left, text on the right over a scrim; an edge-bleeding floating caption card along the bottom edge; #P1-01 + #M2-01 | adaptive | web | Sourced | NASA AS11-40-5903: Buzz Aldrin standing on the lunar surface facing the camera, with the lunar module, the flag, and the photographer Armstrong visible in the visor reflection; it must be this famous "Visor" full-body or half-body frontal portrait with clear reflection detail | — | — |
| 05_bootprint.jpg | 1280x720 | 16:9 | Apollo 11: close-up of a bootprint in lunar soil | Photography | Full bleed as the overview, with a circular magnifier window of the same source in the lower right aimed at the edge of the print (#P2-04 same-source magnification + nested crop), a hairline leading to the floating caption | adaptive | web | Sourced | NASA AS11-40-5878: a sharp close-up of a single bootprint in the lunar soil, with complete tread detail and strong contrast, the frame essentially filled with lunar soil and no other subject | — | — |
| 06_apollo13_sm.jpg | 1280x720 | 16:9 | Apollo 13's damaged service module (used only as the base for the monochrome derivative, not placed on a page) | Source | Base for the derivative only; not placed itself | adaptive | web | Sourced | NASA AS13-59-8500: Apollo 13's service module drifting in black space after jettison, with the entire panel gap torn away by the oxygen tank 2 explosion clearly visible | — | — |
| 06_apollo13_sm_mono.jpg | 1280x720 | 16:9 | Key visual for the Apollo 13 accident page | Photography | Spread full bleed, subject to the right, with text placed directly on the black space at the left and bottom edges, no extra scrim | adaptive | web | Sourced | Derived from 06_apollo13_sm.jpg; treatment=desaturate+contrast; remove leftover color cast and push to a near-monochrome cool gray so the gap's edge reads harder and the accident page pulls away from the other color pages | — | — |
| 07_irwin_rover.jpg | 1280x720 | 16:9 | Apollo 15: Irwin saluting the flag, with the lunar module and rover behind him | Photography | Full bleed; title spans the light-dark boundary at the top edge of the photo; #P1-01 + #M2-01 | adaptive | web | Sourced | NASA AS15-88-11866: James Irwin saluting the unfurled American flag at the Hadley–Apennine landing site, with the lunar module Falcon and the Hadley Delta mountains behind him and the lunar rover within the frame; landscape framing | — | — |
| 08_schmitt_boulder.jpg | 1280x720 | 16:9 | Apollo 17: Schmitt and the Station 6 boulder | Photography | Full bleed, boulder center-left, person lower left; an edge-bleeding floating caption card along the bottom edge; #P1-01 + #M2-01 | adaptive | web | Sourced | NASA S73-22871: the huge split rock at Station 6 (Tracy's Rock / Split Rock) dominating the frame, with Harrison Schmitt standing beside it to show scale and the black lunar sky across the upper half suitable for a title; landscape framing | — | — |
| 09_blue_marble.jpg | 1280x720 | 16:9 | Apollo 17's "Blue Marble", the deck's finale | Photography | Full bleed, Earth centered slightly right, with the L-shaped text zone at the left edge falling in the black of space; #P1-01 + #M2-01 | adaptive | web | Sourced | NASA AS17-148-22727 "Blue Marble": the whole Earth in full light, with Africa and the Antarctic ice cap clearly visible, surrounded by black space; it must be this original frame, not a later composited reissue of the "Blue Marble" series | — | — |
| 10_apollo11_liftoff.jpg | 620x620 | 1:1 | Visual finale of the sources page: Apollo 11's Saturn V lifting off | Photography | Circular crop placed on the right as a visual full stop, with the source list on the left; #M1-01 geometric crop | adaptive | web | Sourced | NASA: the ignition and liftoff of Apollo 11's Saturn V on 1969-07-16, with the rocket body and flame on the frame's central axis, cropable into a circle without losing the rocket body and flame | — | — |

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Filename**: match each SVG filename under `notes/`
- **Content**: Each page's narration starts from what is actually visible on that page's final SVG: who took the photograph and when, what each of those numbers on the page means, and how far this page pushes the story. Numbers are read out in spoken Chinese ("two hours thirty-one minutes" rather than "2:31:40"), and frame numbers are read as-is in English. Where bases conflict, narrate using the value already decided in §I Content Strategy, and do not repeat the abandoned alternative in the script. Image credits and licenses appear only on the page and do not enter the script.
- **Total duration**: about 10 minutes, 13 pages averaging 40–50 seconds each; photo pages short, text pages and table pages long
- **Notes style**: conversational narration, carrying from page to page with a single transitional sentence, no lists or markers
- **Presentation purpose**: First let the photographs establish a sense of presence, then use a small number of precise numbers to thread the four years into a retellable timeline
