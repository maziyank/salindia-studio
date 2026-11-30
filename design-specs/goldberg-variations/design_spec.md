<!-- ppt-master-schema: design-spec/v1 -->
# goldberg_variations_ppt169_20260923 - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | goldberg_variations_ppt169_20260923 |
| Canvas Format | ppt169 (1280×720) |
| Page Count | 12 |
| Primary Language | zh-CN |
| Target Audience | Members of the company's classical-music enthusiasts' group: they enjoy classical music, most have not studied music theory, and they have heard or heard of Gould's recordings |
| Communication Intent | Guided listening: first let a zero-theory audience understand the whole piece's structure (Aria framing it at start and end, 30 variations, a canon every third variation, the canons' intervals rising step by step, the underlying bass line), then compare Gould's 1955 and 1981 recordings, and finally offer a method for listening with the map in hand |
| Desired Audience Outcome | After listening, they can state the "Aria + 30 variations + Aria" framework, locate the canons and know their intervals rise all the way up, understand that all variations share the same bass line, and can name the main differences between Gould's two versions |
| Core Message / Ask / Action | The Goldberg Variations are a symmetrical building with the bass line as its foundation and the canons as its pillars; once you understand this structural map, you can hear both its order and its freedom |
| Delivery Context | A live sharing by a speaker (interest-group activity, about 30–40 minutes, with excerpts played in between); secondarily circulated within the group after the meeting |
| Artifact Afterlife | Kept within the group as a "structural map" for later listening |
| Reading Mode | balanced |
| Content Strategy | balanced (user did not specify; research facts re-organized around the guided-listening narrative, adding no facts beyond the sources) |
| Design Style | "Architecture on Copperplate Paper" — mode custom (instructional as the base, narrative to close the Gould section) + visual style custom (editorial + ink-notes); cream paper ground, ink lines, dark-red annotations, with staff lines and arches as the recurring motif |
| AI Image Acquisition Path | auto |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — final Stage-2 proactive policy (delegated decision, on by default) |
| Custom Animations | enabled — final Stage-2 proactive policy (delegated decision: the structural map unfolding page by page requires Morph and step-by-step entrances) |
| Narration Audio | disabled — workflow default |
| Created Date | 2026-09-23 |
| Delegated Confirmation | User's exact words: "all confirmations are left to you, don't ask me": both Stage 1 and Stage 2 are decided by the Strategist on the user's behalf, with no confirmation page launched and no UI receipt; decisions and reasoning are in §III Delegated decisions below |

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | PPT 16:9 |
| Dimensions | 1280 × 720 |
| viewBox | `0 0 1280 720` |
| Margins | Left and right 60 px, top 48 px, bottom 40 px |
| Content Area | x 60–1220, y 48–680 |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Mode References**: instructional, narrative
- **Mode Behavior**: instructional as the main axis — first the overview map, then layer-by-layer breakdown (groups → canon staircase → zoom in one level → bass foundation → turning point and minor key → ending returns), teaching only one thing per page, with the title saying directly what this page teaches; the two Gould-version pages and the two closing pages borrow narrative's "same work, two lives" contrast and the loop back to the starting point.
- **Visual style**: custom
- **Visual Style References**: editorial, ink-notes
- **Visual Style Behavior**: An ink-line system on cream paper: editorial handles the counterpoint of serif titles and sans-serif body, fine rule lines, page-edge annotations and small source notes; ink-notes handles structure carried by lines rather than cards — five parallel staff lines as the recurring motif, with arches, staircases, brackets and connectors outlined in ink, and nodes marked by small dots/noteheads; dark red is used only for "canon" and the page's single emphasis, gray-blue only for minor keys; almost no shadows or card grids, with whitespace organized by staff lines and arches.
- **Theme**: The score as architecture — the Aria is the two plinth ends, the 30 variations the arch body, a canon "pillar" every third variation, the bass line the foundation
- **Tone**: Quiet, precise, guided-listening voice with a touch of manuscript warmth

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #F4EFE4 | Cream paper base |
| Secondary background | #E9E1D0 | One step deeper paper: annotation bands, table headers, section grounds |
| Primary | #1F2A36 | Ink: titles, staff lines, structural lines, Aria nodes |
| Accent | #9E2A2B | Dark-red annotation ink: canon nodes and the page's single emphasis |
| Secondary accent | #A88452 | Old copper gold: secondary emphasis, years, Quodlibet marks |
| Body text | #2B2621 | Body |
| Secondary text | #6E655A | Annotations, sources, page numbers |
| Divider | #CBBFA8 | Fine rule lines, light staff-line variant |
| Minor key | #4F6A80 | Gray-blue: marks the three G-minor variations only |

### AI Image Strategy

- **Image Rendering**: custom
- **Visual**: 18th-century copperplate engraving / etching line work, with fine parallel and cross-hatching shaping every form, ink lines printed on cream paper, and only a trace of dark red
- **Mood**: Quiet, solemn and exact — like an illustration beside an engraved music title page from 1741
- **Image Rendering Behavior**: Copperplate engraving and etching aesthetic: fine parallel hatching and cross-hatching build every form, uniform dark-ink line weight with tapered stroke ends, no gradients, no photographic texture, no color fills except the warm cream paper and at most one tiny muted red touch; depth comes only from hatch density; calm, exact, archival mood like an illustration beside an 18th-century engraved music title page.

### Delegated decisions

- **Stage 1**: Language zh-CN (the user writes in Chinese); canvas ppt169 (the user specified 16:9); the six communication-contract items are derived above from the user's own words; `content_divergence` left empty = balanced; free_design chosen (the user named no template and explicitly said "don't make it an ordinary business template").
- **Stage 2, three directions**: ① "Architecture on Copperplate Paper" (this option, selected=0); ② "Late-Night Recording Studio": deep charcoal ground, amber light, keyboard rhythm bars, showcase + narrative, Microsoft YaHei bold + Segoe UI for a same-family pairing, photographic light-and-shadow AI imagery; ③ "Sound Blueprint": deep-blue drawing paper, white line art and dimension lines, blueprint style, Heiti + Consolas. Why ①: the subject itself is "a symmetrical building", and the work was first published as a copperplate engraving in 1741, so paper + ink lines + staff lines deliver both the "musical" and the "architectural" feel; the light ground is the most readable backdrop for structural diagrams aimed at readers with zero music theory; ② is too emotional and poor at making structure clear, ③ is too engineering-flavored with too little musical warmth.
- **Reading mode** balanced: primarily presented live but passed around afterwards; detailed explanation lives in the speaker notes. **Page count** 12 (the user's "about 12 pages").
- **Fonts**: titles SimSun + Cambria (serif, echoing music engraving; Cambria has serif figures with lining numerals, well suited to 1741/32/30), body Microsoft YaHei + Segoe UI (readable when projected); a contrast pairing.
- **Font sizes**: body 22 (the low end of balanced's 22–25, since structural pages carry many labels), title 38, subtitle 28, lead 26, annotation 16, footnote 14, display figures 88, cover title 60.
- **Number conventions**: Arabic numerals + Chinese measure words ("Variation 16", "30 variations"); years in Arabic numerals; intervals in Chinese ("unison / second / … / ninth"); work titles carry their original title the first time they appear.
- **Image sources**: web (Bach portrait, 1741 first-edition title page — public domain / open license only, recorded in `image_sources.json`) + ai (≤2 images: the cover arch engraving and the empty studio chair); no photo of Gould himself, since there is no clearly open license; staves, notes and structural diagrams are all drawn as native shapes.
- **Icons**: tabler-outline, stroke 1.5 (fine lines matching the ink character), used only as small hints.
- **Lengths of the two recordings**: research found no official or authoritative source (only Wikipedia citing the figure F041), so per the task requirement these are not shown on any page and no duration chart is made; the comparison page carries the verifiable facts in a native table.

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Printed serif, formal | SimSun | Cambria | serif |
| Body | Clear sans-serif | Microsoft YaHei | Segoe UI | sans-serif |
| Display | Serif lining numerals | SimSun | Cambria | serif |

- **Title stack**: SimSun, Cambria, serif
- **Body stack**: Microsoft YaHei, Segoe UI, sans-serif
- **Display stack**: SimSun, Cambria, serif
- **Role rationale**: the display role is used for the large figures on the cover and structural pages (32, 30, 1741, the interval-stair numbering), sharing the title family to keep the printed feel.

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 22 |
| Title | 38 |
| Subtitle | 28 |
| Lead | 26 |
| Annotation | 16 |
| Footnote | 14 |
| Display | 88 |
| Cover title | 60 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: title (top left, serif) → page's main figure (structural lines / staff lines) → annotations and sources; structural pages let the figure lead, with text as marginal annotation
- **Composition tendency**: organize areas around a single "staff line / horizon" running across the page, or around an arch, rather than a card grid; comparison pages use facing left/right panels; cover and closing pages use generous whitespace
- **Cross-page continuity**: the five parallel fine staff lines motif recurs on every page at a different scale (background on the cover, baseline on structural pages, a real five-line staff on the bass-line page); the 32-node arch established on P03 is transformed on P04/P05/P06
- **Spacing posture**: structural pages dense but open; explanation pages breathing
- **Spacing anchors**: page margin 60 px; block gap 28 px; column gutter 40 px; corner radius 4 px; body line height 1.55

## VI. Icon Usage Specification

- **Primary bundled library**: tabler-outline
- **Stroke Width**: 1.5

| Icon Path | Suitable Scenarios |
| --- | --- |
| icons/tabler-outline/headphones.svg | Listening task, what to listen for |
| icons/tabler-outline/ear.svg | Listening cue |
| icons/tabler-outline/vinyl.svg | Record, recording version |
| icons/tabler-outline/piano.svg | Keyboard instrument |
| icons/tabler-outline/repeat.svg | Repeat, back to the start |
| icons/tabler-outline/moon.svg | Insomnia anecdote, night |
| icons/tabler-outline/feather.svg | Writing, manuscript |
| icons/tabler-outline/calendar.svg | Date, year |
| icons/tabler-outline/microphone.svg | Recording |
| icons/tabler-outline/stairs-up.svg | Rising intervals |
| icons/tabler-outline/building-arch.svg | Architectural metaphor |
| icons/tabler-outline/quote.svg | Quotation |
| icons/tabler-outline/clock.svg | Tempo, time |
| icons/tabler-outline/music.svg | Melody, folk song |

## VII. Visualization Reference List

| Page | Family | Template | Usage |
| --- | --- | --- | --- |
| P10 | table | comparison_matrix | Compare the verifiable facts of Gould's 1955 and 1981 recordings along the same dimensions |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cover_arch.jpg | 2752×1536 | 16:9 | P01 cover key visual | Illustration | Full-bleed background, leaving a quiet zone on the left for the native title | adaptive | ai | Generated | A classical stone arcade carved in fine ink lines extends from right to left, five parallel staff lines faintly running along the architraves like a score turned into architecture; densest arcade detail on the right, with about 45% of the left side left as blank cream paper for the title | none | hero_page |
| studio_chair.jpg | 848×1264 | 2:3 | P10 recording-comparison page side-column mood image | Illustration | Tall side column placed beside the table, setting the scene for "two recordings, one studio" | adaptive | ai | Generated | An empty vintage recording studio with a very low old wooden folding chair before a grand piano, tall walls and a stand microphone in the distance; no people; vertical composition with the piano and chair in the lower half | none | local |
| bach_portrait.jpg | 2616×3438 | approx. 3:4 | P02 portrait of Bach himself | Photo | Portrait frame in a vertical column on the left, with a small source note | adaptive | web | Sourced | Oil portrait of Bach painted by Elias Gottlob Haussmann (1746/1748 version), holding a score, half-length, public-domain image | none | local |
| title_page_1741.jpg | 2494×3754 | approx. 2:3 | P02 title page of the 1741 first edition | Photo | Small title-page image beside the portrait, shown in full | no-crop | web | Sourced | Title page of the 1741 first-edition print of Bach's Clavier-Übung IV (the Goldberg Variations), with the text "Clavier Ubung … ARIA mit verschiedenen Veraenderungen" clearly legible, public domain | none | local |

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Filename**: match each SVG filename under `notes/`
- **Content**: Spoken narration carries the music-theory explanation: each term (canon, interval, inversion, Quodlibet, bass line) is explained with an everyday analogy the first time it appears; sources are named naturally when citing facts; "legend has it" material is explicitly labelled as anecdote; page numbers and decoration are not read aloud
- **Total duration**: about 30–35 minutes (excluding playback excerpts)
- **Notes style**: conversational, patient guided listening
- **Presentation purpose**: Guided listening — understand the structure, compare the two versions, and go listen with the map in hand
