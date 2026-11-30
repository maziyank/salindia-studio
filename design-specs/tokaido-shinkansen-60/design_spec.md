<!-- ppt-master-schema: design-spec/v1 -->
# tokaido_shinkansen_60_ja - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | tokaido_shinkansen_60_ja |
| Canvas Format | ppt169 (1280×720) |
| Page Count | 15 |
| Primary Language | ja-JP |
| Target Audience | General audience members. People who have ridden the Shinkansen but don't know the technical or statistical details (not limited to rail fans) |
| Communication Intent | Look back on 60 years with verifiable numbers (inform), show the mechanisms behind how speed, frequency, punctuality, and safety were built up (explain), and finally position the next 60 years (Chuo Shinkansen) as publicly announced |
| Desired Audience Outcome | Listeners can explain "4 hours → 2 hours 21 minutes," "60 trains/day → 395 trains/day," and "zero fatalities or injuries while riding" by tying them to mechanisms, and can distinguish publicly announced plans from undecided points about the Chuo Shinkansen |
| Core Message / Ask / Action | The 60 years of the Tokaido Shinkansen are 60 years of building up speed, frequency, punctuality, and safety all at once — and the next 60 years enter the stage of duplicating that main artery |
| Delivery Context | Primary: a general-audience lecture by the speaker (venue projection, ~25 minutes); Secondary: viewing as handout material after the lecture |
| Artifact Afterlife | Distributed and reused as lecture material. Each number must be traceable to a source name and reference year |
| Reading Mode | presentation |
| Content Strategy | balanced default (confirmed as blank) |
| Design Style | Showa commemorative poster — custom mode (narrative base) + custom visual style (vintage-poster base) + custom rendering (vintage-poster base) |
| AI Image Acquisition Path | auto |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — final Stage-2 proactive policy (recommended value adopted after delegated confirmation) |
| Custom Animations | enabled — explicit instruction (brief: protagonist enters; frames don't move; supporting elements don't move; object-level) |
| Narration Audio | disabled — workflow default |
| Created Date | 2026-09-11 |

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | PPT 16:9 |
| Dimensions | 1280 × 720 |
| viewBox | `0 0 1280 720` |
| Margins | left/right 64px, top 56px, bottom 48px |
| Content Area | x 64–1216, y 56–672 |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Mode References**: narrative
- **Mode Behavior**: Start from the "moment of departure" — the 1964 opening — then, across three chapters of speed → frequency → safety, reveal one by one "how it was built up," showing one decisive number at the peak of each chapter before explaining the mechanism. Finally, in "the next 60 years," honestly show the undecided points and close with the next-chapter question of duplication. Titles are declarative sentences that advance the story a step.
- **Visual style**: custom
- **Visual Style References**: vintage-poster
- **Visual Style Behavior**: A Showa commemorative poster. On a cream paper ground, a few large flat indigo blocks, a vermilion sun disc, and ochre bands are layered sparingly; rounded-corner geometry and slightly slanted bands create a retro tension. Numbers are placed at a single point at poster scale, with thin double rules and round badges adding sources and years. Halftone dots and paper grain are overlaid at low opacity for a printed texture, with depth from overlap rather than shadows or gradients. Headlines use the calm of Mincho, body the readability of Gothic, and giant numbers an ultra-bold sans.
- **Theme**: A 60-year commemorative poster — an indigo track line (a single thick horizontal band) runs through every page, changing roles as the timeline axis, chart baseline, and divider
- **Tone**: Warm and proud, yet strictly factual

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #F3ECDD | Cream paper ground |
| Secondary background | #E6DCC6 | One-step-deeper paper surface / panels |
| Primary | #1F3F74 | Indigo. Headlines, large flat blocks, track line |
| Accent | #C8442C | Vermilion. Sun disc, the one emphasized number |
| Secondary accent | #D9A33A | Ochre. Bands, year badges, supporting emphasis |
| Body text | #22262E | Body copy |
| Secondary text | #5E5A52 | Captions, sources, notes |
| Divider | #C7B99D | Rules, hairline strokes |

### AI Image Strategy

- **Image Rendering**: custom
- **Image Rendering References**: vintage-poster
- **Image Rendering Behavior**: Draw in simplified flat blocks like a 1960s travel poster, with thick outlines retaining a sense of the hand and rounded corners. Overlay 10–15% halftone on a limited flat palette of indigo, vermilion, ochre, and cream, yielding slight misregistration and paper grain for a printed, aged look. Not realistic — reduce mountains, sun, viaducts, and trains to symbolic forms, creating depth through overlapping shapes rather than shadows. Never draw text, numbers, corporate logos, or car-body emblems.
- **Visual**: Flat poster art symbolizing Mt. Fuji, the rising sun, viaducts, tracks, and guideways
- **Mood**: Nostalgic yet forward-looking — the warmth of a 1964 tourist poster freshly reprinted 60 years later

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Calm Mincho headline | Yu Mincho | Times New Roman | serif |
| Body | Readable Gothic | Yu Gothic | Segoe UI | sans-serif |
| Display | Poster-scale ultra-bold numerals | Yu Gothic | Arial Black | sans-serif |
| Kpi | Ultra-bold numerals in number blocks | Yu Gothic | Arial Black | sans-serif |

- **Title stack**: 'Times New Roman', 'Yu Mincho', serif
- **Body stack**: 'Segoe UI', 'Yu Gothic', sans-serif
- **Display stack**: 'Arial Black', 'Yu Gothic', sans-serif
- **Kpi stack**: 'Arial Black', 'Yu Gothic', sans-serif
- **Role rationale**: Display repeats giant numbers (4:00, 395, 0, etc.) across multiple pages, so fix ultra-bold lining numerals on a separate family from the Mincho headings. Kpi (64px) repeats in number blocks across pages, so align it to the same ultra-bold lining numeral family.

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 28 |
| Title | 48 |
| Subtitle | 34 |
| Annotation | 22 |
| Lead | 32 |
| Footnote | 16 |
| Cover title | 96 |
| Display | 132 |
| Kpi | 64 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: the eye flows top-left declarative headline → one protagonist (giant number, diagram, image) → supporting notes and sources
- **Composition tendency**: split the page into two or three zones with large flat blocks and sun discs, concentrating the protagonist at one point. Avoid even card grids
- **Cross-page continuity**: place the indigo track line (thick horizontal band) somewhere on every page, changing its role (timeline axis, baseline, divider) as it repeats. Sources sit in a thin row at the bottom of each page
- **Spacing posture**: presentation reading with generous margins. Dense pages still make one point per screen
- **Spacing anchors**: page margin 64px / block gap 32px / column gutter 40px / corner radius 16px / body leading 1.5

## VI. Icon Usage Specification

- **Primary bundled library**: chunk-filled

| Icon Path | Suitable Scenarios |
| --- | --- |
| icons/chunk-filled/train.svg | |
| icons/chunk-filled/clock.svg | |
| icons/chunk-filled/stopwatch.svg | |
| icons/chunk-filled/gauge-high.svg | |
| icons/chunk-filled/users.svg | |
| icons/chunk-filled/calendar.svg | |
| icons/chunk-filled/shield-check.svg | |
| icons/chunk-filled/bolt.svg | |
| icons/chunk-filled/waveform.svg | |
| icons/chunk-filled/bridge.svg | |
| icons/chunk-filled/mountains.svg | |
| icons/chunk-filled/magnet.svg | |
| icons/chunk-filled/route.svg | |
| icons/chunk-filled/map-pin.svg | |
| icons/chunk-filled/leaf.svg | |
| icons/chunk-filled/link.svg | |
| icons/chunk-filled/chair.svg | |
| icons/chunk-filled/power.svg | |
| icons/chunk-filled/signal.svg | |
| icons/chunk-filled/wrench.svg | |
| icons/chunk-filled/flag.svg | |

## VII. Visualization Reference List

| Page | Family | Template | Usage |
| --- | --- | --- | --- |
| P03 | chart | horizontal_bar_chart | Compare Tokyo–Osaka travel time across conventional line / at opening / the following year / today |
| P06 | table | record_table | Line up the seven train models by start of service, top speed, and key technology |
| P09 | chart | column_chart | Show annual passenger-kilometers (FY2002–FY2025) |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cover_poster.jpg | 2752×1536 | 16:9 | Cover key visual: show the starting point of 60 years in a single poster image | Hero illustration | Crop into a large arched window on the right, placing the title on the plain cream surface at left (no title over the image) | adaptive | ai | Generated | A white streamlined high-speed train crosses a long viaduct in front of Mt. Fuji with the rising sun behind it. The train moves toward the lower right, with the left third of the frame left as sky and paper whitespace. The train is a symbolic form, not a specific model |
| era_1964.jpg | 1856×2304 | 4:5 | P04: convey the mood of the opening morning | Illustration | Place as a tall window on the right, cropped with a rounded frame | adaptive | ai | Generated | On a 1960s platform, the backs of people waving flags to see a train off, with a round-nosed white-and-blue train waiting to depart in the morning light. Figures are simplified silhouettes without faces |
| rails_dusk.png | 2752×1536 | 16:9 | The source image behind the safety chapter background (parent of the derivative) | Source | Not placed directly | adaptive | ai | Generated | Double-track rails and catenary poles converging into the distance at dusk, a small equipment box beside the track. No people or trains, quiet and orderly |
| rails_dusk_duotone.jpg | 1600×900 | 16:9 | P11: quietly support the whole page background for "zero fatalities or injuries" | Background | Lay over the full-bleed background, with an indigo flat layered on the left to build the ground for the numbers | adaptive | ai | Generated | Derived from rails_dusk.png; treatment=duotone+fit; duotone in indigo #1F3F74 and cream #F3ECDD, scaled down to 1600×900 | none | local |
| guideway_dawn.jpg | 2752×1536 | 16:9 | P14: create the gaze toward the next 60 years (superconducting maglev) | Illustration | Crop in a circle shaped like the vermilion sun disc, placed large on the right | adaptive | ai | Generated | A U-shaped concrete guideway piercing the mountains at dawn, drawn into a tunnel. No vehicle, or only a formless white streak of light. No logos or text |

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Filename**: match each SVG filename under `notes/`
- **Content**: Expand each page's declarative title in spoken language, reading numbers aloud with source names and reference years. Numbers not on the slides are restricted to fact IDs in the research notes (sources/tokaido_shinkansen_60_research.md). Written in Japanese
- **Total duration**: ~25 minutes (1 minute 40 seconds per page on average)
- **Notes style**: conversational (speaking to a general audience, bridging to the next page with questions)
- **Presentation purpose**: look back on 60 years with verifiable numbers, show the mechanisms behind the build-up of speed, frequency, punctuality, and safety, and position the next 60 years (Chuo Shinkansen) as publicly announced
