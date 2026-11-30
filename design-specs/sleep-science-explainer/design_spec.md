<!-- ppt-master-schema: design-spec/v1 -->
# Why We Sleep - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | sleep_science_explainer_ppt43_20260910 |
| Canvas Format | PPT 4:3 (1024×768) |
| Page Count | 15 |
| Primary Language | zh-CN |
| Target Audience | Adult listeners without a biology background: office workers, parents of students, people who stay up late; they know "not sleeping enough feels bad" but have never considered that sleep has an internal structure, nor where those sleep recommendations come from |
| Communication Intent | Explain first, persuade second: use a chain that starts from familiar experience to make clear that "sleep is an active process with structure and function"; on that basis, let listeners reconsider the sentence "a little less sleep is no big deal"; throughout, keep consensus, controversy, and rare exceptions separate |
| Desired Audience Outcome | Listeners can say in their own words what the two forces "sleep pressure" and "circadian rhythm" each are and how they interact, can state where the 7-hour recommendation comes from, and can point out that "sleep cleans the brain" is still controversial today |
| Core Message / Ask / Action | Sleep is not shutting down, but a stretch of active work arranged by two forces; treating it as time you can borrow at will has a verifiable cost |
| Delivery Context | Live presentation by a speaker (popular-science lecture / company sharing / classroom), about 25 minutes; the secondary use is sending the file to listeners to read afterward |
| Artifact Afterlife | Circulation and reuse: listeners read it themselves, its numbers are cited, and its sources page can be clicked to verify |
| Reading Mode | presentation |
| Content Strategy | All facts come from the already imported research pair (`sources/sleep_science_research.md` and `.facts.json`), with the narrative structure freely reorganized; no unsourced numbers are introduced, and all ranges and estimates are stated explicitly; mouse experiments are not rewritten as human conclusions |
| Design Style | Paper-layer night talk: a warm paper ground with layered paper cutouts, where deep-night blue and warm orange each carry a fixed explanatory duty, and each page layers on a new sheet of paper |
| AI Image Acquisition Path | auto |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — workflow default (final Stage-2 proactive value `true`) |
| Custom Animations | enabled — the user explicitly requested custom animations in the task brief, and also requested stress-testing the phased appearance of native charts |
| Narration Audio | disabled — workflow default |
| Created Date | 2026-09-10 |

- **Template Application**: Adopts the method layer of the installed Science Explainer Style: the instructional explanation order, the full set of page roles in §III (familiar ground → puzzle → building block → analogy with its breaking point marked → mechanism → scale → evidence → misconception → edge of knowledge → why it matters → continue exploring), and the expression discipline of "one idea per page, titles in plain language, a plain-language gloss wherever a term first appears, analogies must mark their boundaries, charts explain the axes first before showing data and label directly on the marks". The visual layer follows the Style's paper-cut preference and its rule that "colors carry fixed explanatory duties"; one deviation: §VI of the Style specifies `vector-illustration` for Preferred Image Rendering, while this project switches to `paper-cut` rendering because §V of the Style has already set the visual style as paper-cut, and the paired rendering for the paper-cut style in the catalog is paper-cut itself; keeping vector-illustration would split the illustrations from the page material. The Style provides only method and visual defaults, not canvas, structure, prototypes, or identity, so pages keep a flat, freely designed approach.

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | PPT 4:3 |
| Dimensions | 1024 × 768 |
| viewBox | `0 0 1024 768` |
| Margins | 56px on all sides |
| Content Area | x: 56–968, y: 56–712 (usable width 912, usable height 656) |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Visual style**: custom
- **Mode References**: instructional
- **Mode Behavior**: Explains following the instructional decompose-then-sequence skeleton, but each step must be drawn out by the "question owed" by the previous step: first offer shared experience, then create a puzzle, after which each page adds only one necessary building block; the analogy page must state on the same page where the analogy breaks down; the ending returns to that opening experience and re-explains it. Titles give the plain-language expression of "this idea", terms appear only after the thing they refer to has appeared, and on the same page as their plain-language gloss.
- **Visual Style References**: paper-cut
- **Visual Style Behavior**: Every element is a piece of cut paper, layered rather than outlined: shapes use slightly irregular polygon/path cut edges, and between layers only an 8–12% soft shadow indicates height; the warm paper ground serves as the "desktop", with content paper laid on top; a night-colored wavy paper band at the bottom is kept across pages as an accumulating container, and the same element keeps the same position on adjacent pages so it can be layered over; the top layer may have small die-cut windows revealing the layer beneath. Decoration is hierarchy itself, with no extra borders or icon grids.
- **Theme**: One night is sheets of paper stacked on one another: the daytime sheet gets thicker and thicker (sleep pressure), another sheet rises and falls on schedule every day (circadian rhythm), and only the two sheets together decide when you fall asleep.
- **Tone**: Gentle, specific, restrained; no scare tactics, no promises, and no turning mouse experiments into human conclusions.

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #FBF5E9 | Warm paper ground, the "desktop" of all paper-cut layers |
| Secondary background | #F0E4CE | Second paper layer: section blocks, chart backplates, quotation blocks |
| Primary | #2E4A7D | Fixed meaning = night / sleep / sleep pressure (Process S); deep sleep N3 also uses it |
| Accent | #E08A32 | Fixed meaning = light / wakefulness / circadian rhythm (Process C); used only for large color blocks and marks, not for small text |
| Secondary accent | #B4553E | Fixed meaning = REM (dreaming) and risk warnings; may be used for small body-level text |
| Body text | #2A2622 | Ink color for body text and titles |
| Secondary text | #5C554C | Annotations, captions, footnotes, source lines |
| Divider | #D9C9AC | Paper-layer cut edges, fine dividing lines |
| Surface | #FFFDF7 | Paper surface of the topmost layer (cards / chart panels) |
| Block shade | #E6D8BE | Paper-layer cast shadow and texture blocks, one step darker than Divider |
| Light sleep | #6E8FBF | Fixed meaning = light sleep N1/N2; one step lighter than Primary, forming a same-family gradient with deep sleep |

### AI Image Strategy

- **Image Rendering**: custom
- **Image Rendering References**: paper-cut
- **Mood**: Warm, touchable, handmade—like the night scenes cut and pasted from colored cardstock in an Eric Carle picture book.
- **Visual**: Colored-cardstock cut-outs: shapes defined by slightly irregular cut edges, with no outline strokes; each paper layer carries 10–15% paper texture, and 8–12% soft shadows fall between layers; forms are minimal to the point of being recognizable at a glance, not aiming for realism. Every illustration must explain something (the water level in a vessel, a blocked receptor, a hand dozing on a steering wheel), and there must be no decorative floating molecules, glowing brains, lab vessels, or similar elements that merely signal a discipline without explaining content.
- **Image Rendering Behavior**: paper-cut rendering as the sole base: lines = no outlines, only the cut edges of paper; texture = 12% paper texture on each sheet; depth = 10% soft shadow between layers, with gradients and cast highlights forbidden; material = matte cardstock; mood = warm, handmade, nighttime but not gloomy. No text appears inside any image.

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Warm, humanist sans-serif; titles can sit on a paper-cut banner | Microsoft YaHei | Trebuchet MS | sans-serif |
| Body | Highly legible sans-serif, readable from a distance | Microsoft YaHei | Verdana | sans-serif |
| Data | Numbers must be lining figures; chart scales and English abbreviations use this role | Microsoft YaHei | Verdana | sans-serif |

- **Title stack**: `Microsoft YaHei, Trebuchet MS, sans-serif`
- **Body stack**: `Microsoft YaHei, Verdana, sans-serif`
- **Data stack**: `Microsoft YaHei, Verdana, sans-serif`
- **Role rationale**: Using only one face for the Chinese side (Microsoft YaHei) is intentional—readability from the back row of a lecture hall takes priority over family contrast, and hierarchy is carried by size, weight, and color; the Latin side splits into two: titles use Trebuchet MS for its humanist warmth, while body and data use Verdana for its lining figures and distant legibility, avoiding old-style figures like Georgia's that sit unevenly in charts.

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 28 |
| Title | 52 |
| Subtitle | 36 |
| Annotation | 20 |
| Cover title | 84 |
| Lead | 34 |
| Hero number | 72 |
| Footnote | 18 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: The gaze lands first on the page's single visual object (illustration, chart, or big number), then reads downward to one plain-language conclusion line; the title sits on the top banner paper and is an entry point, not the focus.
- **Composition tendency**: One idea, one visual per page; ample whitespace is carried by the warm paper ground; avoid card grids and side-by-side multiple columns unless the content itself is parallel.
- **Cross-page continuity**: The night-colored wavy paper band at the bottom runs through the whole deck, and water-level/curve-type elements keep the same position on adjacent pages as they accumulate; the semantic duties of colors stay fixed throughout the deck (blue = sleep pressure/night, orange = light/circadian rhythm, terracotta = REM and risk).
- **Spacing posture**: mostly breathing, with data pages and evidence pages allowed to be dense.
- **Spacing anchors**: page margin 56px; block gap 32px; column gutter 40px; corner radius 12px; body line height 42px.

## VI. Icon Usage Specification

- **Primary bundled library**: tabler-filled

| Icon Path | Suitable Scenarios |
| --- | --- |
| tabler-filled/moon | Night / sleep-state marker |
| tabler-filled/sun | Daytime / light input |
| tabler-filled/mug | Caffeine |
| tabler-filled/clock | Duration and time of day |
| tabler-filled/bed | Bedtime / sleep period |
| tabler-filled/alert-triangle | Risk and warning |
| tabler-filled/book | Sources for further reading |
| tabler-filled/link | Clickable external links |
| tabler-filled/droplet | Adenosine / water-level metaphor |
| tabler-filled/steering-wheel | Driving scenario |
| tabler-filled/calendar-week | Weekday and weekend rhythm |
| tabler-filled/microscope | Experiments and evidence |
| tabler-filled/bulb | Ideas / conclusions |
| tabler-filled/hourglass | Half-life and passage of time |

## VII. Visualization Reference List

| Page | Family | Template | Usage |
| --- | --- | --- | --- |
| P04 | chart | donut_chart | How much of one night each of the four sleep stages takes up |
| P05 | chart | line_chart | How sleep depth over a whole night rises and falls across four to five cycles |
| P09 | chart | line_chart | Caffeine decaying with a half-life of about 5 hours |
| P10 | chart | horizontal_bar_chart | Recommended daily sleep-duration ranges by age group |
| P12 | table | comparison_matrix | Item-by-item comparison of two common claims with the actual evidence |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cover_night_third.jpg | 1920x1072 | 16:9 | Cover key visual: a day in the night cut into three segments, one of which is sleep | Illustration | A full-width horizontal band on the lower half of the cover, with the title set in the warm-paper space above it | adaptive | ai | Generated | Paper-cut night: a horizontal time band cut into three segments, the leftmost being the deep-blue night, with minimal silhouettes of a city and a bed lying in the night segment; no text or scale marks | none | hero_page |
| el_night_window.png | 781x765 | 781:765 | Familiar ground: a lit window at night and a bed | Illustration | Placed on the right side of the page, alongside the plain-language sentence on the left | no-crop | slice | Generated | Cut from the top-left cell of sheet_elements_a.png | none | local |
| el_water_vessel.png | 670x811 | 670:811 | Analogy and mechanism: a vessel filled with water, the more awake the higher the level | Illustration | Center-right of the page, with the water line kept at the same height as on adjacent pages for carry-over | no-crop | slice | Generated | Cut from the top-right cell of sheet_elements_a.png; same family as el_tide_arc and may coexist on adjacent pages | none | local |
| el_tide_arc.png | 866x609 | 866:609 | Analogy: the tidal arc that rises and falls on schedule every day, with the sun and moon | Illustration | Over or beside the vessel element, expressing the two forces stacked together | no-crop | slice | Generated | Cut from the bottom-left cell of sheet_elements_a.png | none | local |
| el_coffee_block.png | 816x694 | 816:694 | Mechanism: a cup blocking a receptor | Illustration | On the same page as the caffeine-decay chart, placed to one side of the chart title | no-crop | slice | Generated | Cut from the bottom-right cell of sheet_elements_a.png | none | local |
| el_wheel_nod.png | 663x835 | 663:835 | Evidence: a steering wheel and a drooping hand | Illustration | Alongside the big number on drowsy driving, the number leading and the image supporting | no-crop | slice | Generated | Cut from the top-left cell of sheet_elements_b.png | none | local |
| el_two_papers_question.png | 836x546 | 836:546 | Edge of knowledge: two sheets of paper facing opposite ways side by side, with a gap between | Illustration | Centered, with a text slot left on each side | no-crop | slice | Generated | Cut from the bottom-left cell of sheet_elements_b.png | none | local |
| el_pillow_book.png | 770x614 | 770:614 | Why it matters / continue exploring: a book lying open on a pillow | Illustration | In one corner of the page, a quiet close | no-crop | slice | Generated | Cut from the bottom-right cell of sheet_elements_b.png | none | local |

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Filename**: match each SVG filename under `notes/`
- **Content**: Each page's script carries the depth the page deliberately leaves unwritten: a second-layer explanation of terms, the basis of numbers, additional notes where the analogy breaks down, and a transition sentence to the next page ("now that we have the water level, we can ask what the tide is"). Facts use only the entries in `sources/sleep_science_research.facts.json`, and the script must not introduce new numbers that are not on the page; mouse experiments must also be identified as mouse experiments in the script.
- **Total duration**: about 25 minutes (90–120 seconds per page)
- **Notes style**: A patient explaining tone: define before using, analogy before principle, anticipating the question listeners will ask and answering it on the spot
- **Presentation purpose**: Explain first, persuade second: present sleep as an active process with structure and function, and let listeners reconsider "a little less sleep is no big deal"
