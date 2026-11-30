<!-- ppt-master-schema: design-spec/v1 -->
# BeiDou Satellite Navigation System: From a Single Satellite to a Global Constellation - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | BeiDou Satellite Navigation System: From a Single Satellite to a Global Constellation |
| Canvas Format | ppt169 (1280 × 720) |
| Page Count | 14 |
| Primary Language | zh-CN |
| Target Audience | General visitors in the looping playback area of a popular-science exhibition hall, including school students and their accompanying parents. They use phone maps every day but don't know BeiDou is already in their phones, don't understand how satellite navigation works or how BeiDou was built, and can't explain "why China had to build its own system." They stay briefly and may join mid-screening. |
| Communication Intent | First make clear "what this is and why we had to build our own," then use a clear timeline to tell "how the three-step plan was completed," then explain three things thoroughly—"what each of the three orbits does," "the positioning principle," and "why short-message communication is unique to BeiDou"—and finally land on "it's already around you" and "what comes next." Priority: credible > easy to understand > pride; no slogans—only facts that can be traced to a source. |
| Desired Audience Outcome | By the time they leave, visitors can say three things in their own words: BeiDou took three steps, uses three kinds of orbits, and can send short messages; and they know BeiDou is already in their phone. |
| Core Message / Ask / Action | BeiDou isn't a "Chinese GPS"—it's a spatiotemporal infrastructure built along its own unique path: completed in three steps, a mix of three orbits, navigation and communication combined, and that original path was set from the very first satellite. |
| Delivery Context | Recorded / self-running: a permanent looping explainer in a popular-science exhibition hall, no on-site narrator, with verbatim narration audio, subtitles, and automatic page advance, 5–7 minutes total; viewers may join midway, so each scene must be understandable on its own. Secondary use: online short videos and classroom playback. |
| Artifact Afterlife | Long-term archiving and reuse: played repeatedly as permanent exhibition material, and deliverable to schools as classroom material; the verbatim narration script and source citations must be retained for verification. |
| Reading Mode | presentation |
| Content Strategy | No existing article to follow; all facts come from authoritative fact cards in topic-research, so the narrative line is freely restructured by this plan; but every number and every date must trace back to a fact_id in `sources/beidou_navigation_research.facts.json`, with the source name and year labeled on the page. Any number without a traceable source is not used. |
| Design Style | Deep-space instrument console (custom mode + custom visual style): a near-black, deep-blue space field as the ground, signal blue to draw orbits and structures, and warm gold reserved only for key numbers; pages read like the readout panel of a precision instrument, not a stack of cards. |
| AI Image Acquisition Path | auto |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — a dependency of the enabled Narration Audio; the verbatim narration for this deck is also the notes content |
| Custom Animations | enabled — recorded / self-running delivery; motion must align with narration cues (the narration-governed motion branch of video-design §4) |
| Narration Audio | enabled — the user explicitly requested the full MiniMax verbatim-narration pipeline |
| Created Date | 2026-09-11 |

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | ppt169 |
| Dimensions | 1280 × 720 |
| viewBox | `0 0 1280 720` |
| Margins | 72 px safe margin on all four sides |
| Content Area | x 72–1208, y 72–648 (usable width 1136, usable height 576); the background field, orbital arcs, and full-bleed images may bleed to the canvas edge |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Visual style**: custom
- **Theme**: A readout face of an observatory. The whole deck shares one "deep-space observation" mental map: the near-black, deep-blue sky field never changes, Earth and its orbits are recurring anchors, and each page changes only the one quantity this instrument is currently reading. The cross-page motif is **a single thin horizontal baseline running across the page** (fixed y)—the timeline, orbit cross-sections, precision scales, and message-length bars all hang on this same line; it is the deck's "instrument beam," making all 14 scenes feel like continuous readouts from a single device rather than 14 unrelated slides.
- **Tone**: Restrained, precise, with weight. The narration's tone is "I'm laying the facts out for you to see," not "look how great we are."
- **Mode References**: instructional, narrative
- **Mode Behavior**: The skeleton uses instructional's concept decomposition and step-by-step progression (each scene advances exactly one step of understanding; the previous step's conclusion is the premise of the next). But the historical section (the three-step plan) follows narrative tension—the starting point is "only one test satellite, users still had to send their own signal," the turn is "from active to passive," and the resolution is "half a year ahead of schedule, 18 launches and 30 satellites." The division of labor is fixed: pages explaining "how it works" use decomposition; pages explaining "how it got here" use story progression. All titles are written as declarative sentences rather than topic words, so a mid-screening viewer can read the title and get that page's claim.
- **Visual Style References**: dark-tech, blueprint, data-journalism
- **Visual Style Behavior**: A near-black, deep-blue continuous sky field (dark-tech's dark ground and glowing emphasis), overlaid with blueprint's schematic line language—thin solid lines, thin dashed lines, ticks, leader lines, and labels; all geometry is drawn with native shapes (circles, elliptical arcs, connectors, preset shapes), and no card grid carries concepts; panels appear only when a readout must be separated from the sky field, with square corners and no rounding, lifted by a 1px divider rather than a shadow. Data pages borrow data-journalism's discipline: every number must have a tiny source line beneath it (source name + year); the source line is the deck's visual signature and appears on every page with an external fact. Decoration density is low—apart from orbital arcs, ticks, and that instrument beam, no purely decorative elements are added; large white space is left to the sky field itself, letting the few glowing elements become the focus. Typographic character: titles use the square, blunt-ended weight of the sans display face to hold against the sky field, while numbers use a monospace face set as instrument readouts—the contrast between the two is this deck's typographic drama.

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #060B1A | The constant deep-space sky field across the deck, the ground of every page |
| Secondary background | #0E1730 | Raised layer for readout panels, table grounds, and chart plot areas |
| Primary | #4EA8FF | Signal blue: orbital lines, structural lines, connectors, primary chart series, page primary emphasis |
| Accent | #FFC24B | Warm gold: key numbers, current focus marker, the "now" point on the timeline; the scarcest color in the deck, at most one primary use per page |
| Secondary accent | #35D0A5 | Teal green: the third encoding (MEO / global service / comparison series), appearing only when three categories must be juxtaposed |
| Body text | #D8E0F0 | Monochrome solid text for body and titles |
| Secondary text | #8FA0C0 | Captions, labels, axis text |
| Divider | #1E2B4A | Dividers, panel strokes, fine tick lines |
| Surface | #111C38 | Solid fill for chart/table panels (one layer above secondary background) |
| Grid | #1A2747 | Grid and tick hairlines, always lighter than divider |
| Scrim | #060B1A | Darkening layer over images (applied with alpha) to guarantee overlay contrast |

### AI Image Strategy

- **Image Rendering**: custom
- **Visual**: The light and depth of field of cinematic night photography. Extremely low illumination, a single cool-blue key light, with only one warm-gold point of light allowed in the frame; real atmosphere, real noise, real lens depth of field—neither illustration nor 3D render. Every image must leave a large area of near-black quiet space for text overlay, with the subject pushed to one side of the frame. No text, interface, label, logo, or recognizable real human face may appear in any image.
- **Mood**: Quiet, vast, with a sense of someone on watch. The reference is the night-observation footage of a documentary—not the high-saturation hero shots of a promo film.
- **Image Rendering Behavior**: Use the line and texture of real photography as the sole basis: natural lens bokeh, visible but restrained shadow noise, continuous tonal transitions from cool blue to near-black; materials are expressed through light rather than outlines; depth comes from depth of field and atmospheric perspective, not from shadows or specular maps; the mood is the restraint of low-illumination documentary, with no stylized filters, gradient overlays, or glow effects added.
- **Image Rendering References**: corporate-photo

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Blunt-ended sans / square, strongly monospaced in feel, flat-cut stroke ends, weighty against the sky field | SimHei | Arial | sans-serif |
| Body | Humanist sans / large face, open counters, readable at projection distance | Microsoft YaHei | Arial | sans-serif |
| Display | Enlarged blunt-ended sans / cover main words and section display type, same family as Title but its own size anchor | SimHei | Arial | sans-serif |
| Year | Enlarged monospaced tabular figures / year markers on timelines and comparison tables, same family as Data but its own size anchor | Consolas | Consolas | monospace |
| Data | Monospace / tabular figures, lining figures set as instrument readouts; all external fact numbers, axes, ticks, and source lines use this family | Consolas | Consolas | monospace |

- **Title stack**: `SimHei, Arial, sans-serif`
- **Body stack**: `Microsoft YaHei, Arial, sans-serif`
- **Display stack**: `SimHei, Arial, sans-serif`
- **Data stack**: `Consolas, Microsoft YaHei, monospace`
- **Year stack**: `Consolas, Microsoft YaHei, monospace`
- **Role rationale**: The Data family is added because every page of this deck has external fact numbers, ticks, or source lines (all 37 facts carry a number or date); tabular monospaced figures keep readouts aligned vertically across pages with no digit jitter—this is the load-bearing point of the "instrument readout" identity, not a one-off decoration. A separate Year role at 40 exists because years recur on five pages (P03/P04/P05/P13/P14) and must be heavier than ordinary data labels; this is a structurally repeated role and must not rely on the Executor's sparse display exception.

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Display (cover main words, section display type) | 96 |
| Hero number (key numbers, Data family) | 88 |
| Title (page title) | 52 |
| Subtitle | 40 |
| Year (timeline/comparison-table years, Data family) | 40 |
| Lead (intro sentence) | 36 |
| Body | 30 |
| Annotation (labels, tags, Data or Body family) | 22 |
| Data (axes, ticks, Data family) | 22 |
| Footnote (source line, Data family) | 18 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: Read the title first (a declarative sentence; grasp the claim at a glance) → then the one readout or focus marked in warm gold on the page → finally the structure and labels hanging on the instrument beam. A viewer joining midway should grasp the first two levels within two seconds.
- **Composition tendency**: Each page allows only one subject to dominate the frame; other elements recede into structure and labels. Avoid distributing key points evenly into equal-width cells—this is the failure mode this deck most needs to avoid. The sky field is continuous; composition is decided by "where to place things in this sky," not by adding frames around content.
- **Cross-page continuity**: The instrument beam (a single thin horizontal baseline) keeps the same y on pages that need to hang structure on it; Earth and the orbital rings keep a recognizable identity and orientation across P06/P07/P09/P10, changing only the emphasized layer; the source line's position and size are constant across the deck. Cover, section, and closing pages may drop the beam.
- **Spacing posture**: variable by page rhythm—anchor pages use generous white space to let the sky field speak, dense pages tighten structure near the beam, breathing pages hold a single object plus one line of text.
- **Spacing anchors**: page margin 72 px; block gap 32 px; column gutter 40 px; corner radius 0 px (square corners, the language of schematics and instrument consoles); body line height 1.6.

## VI. Icon Usage Specification

- **Primary bundled library**: tabler-outline
- **Stroke Width**: 3
- **Brand-logo library**: not used (this deck's content involves no company or product brand identities)

| Icon Path | Suitable Scenarios |
| --- | --- |
| `icons/tabler-outline/satellite.svg` | Satellites, constellations, in-orbit objects |
| `icons/tabler-outline/world.svg` | Global service, coverage |
| `icons/tabler-outline/clock.svg` | Timing, latency, time reference |
| `icons/tabler-outline/broadcast.svg` | Signal broadcast, passive reception |
| `icons/tabler-outline/map-pin.svg` | Positioning, position solution results |
| `icons/tabler-outline/message.svg` | Short-message communication |
| `icons/tabler-outline/ship.svg` | Fisheries, maritime applications |
| `icons/tabler-outline/plane.svg` | Aviation applications |
| `icons/tabler-outline/tractor.svg` | Agricultural applications |
| `icons/tabler-outline/bolt.svg` | Power-grid scheduling applications |
| `icons/tabler-outline/device-mobile.svg` | Mass-market smartphone applications |
| `icons/tabler-outline/route.svg` | Transportation, navigation routes |
| `icons/tabler-outline/rocket.svg` | Launches, constellation nodes |
| `icons/tabler-outline/target.svg` | Precision, metrics |
| `icons/tabler-outline/lifebuoy.svg` | International search and rescue, disaster relief and mitigation |
| `icons/tabler-outline/link.svg` | Inter-satellite links |
| `icons/tabler-outline/antenna.svg` | Ground stations, user terminals |
| `icons/tabler-outline/radar.svg` | Monitoring, TT&C |
| `icons/tabler-outline/mountain.svg` | Occlusion, low-elevation environments |
| `icons/tabler-outline/map.svg` | Service areas, regional coverage |

## VII. Visualization Reference List

| Page | Family | Template | Usage |
| --- | --- | --- | --- |
| P05 | table | comparison_matrix | Compare the three generations of BeiDou side by side on the same set of criteria, making "what problem each step solved from the previous step" a readable grid |
| P08 | chart | donut_chart | The composition of 30 satellites across three orbit types, with the total carried in the center |
| P12 | chart | horizontal_bar_chart | Single-message capacity of regional versus global short messages, where the length difference itself is the argument |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cover_orbit_earth.png | 2752x1536 | 16:9 | Source frame for the cover key visual, used only for derivation, not placed on-page directly | Source | The full frame is kept, with no page-composition commitment | no-crop | ai | Generated | The curve of Earth's night side seen from medium Earth orbit, a razor-thin cool-blue glow at the edge of the atmosphere, deep space above the curve; a large near-black quiet area in the upper left; a tiny warm-gold point of light at the lower right as the only warm color; no text, interface, or place labels | none | hero_page |
| cover_orbit_earth_fit.jpg | 1280x714 | 16:9 | Actual cover asset: places the viewer directly "looking at Earth from orbit," establishing the deep-space field for the whole deck | Background | Full-bleed ground, Earth's curve toward the lower right edge, the upper two-thirds left as a near-black quiet area for the main words and subtitle; no card-style inset | adaptive | ai | Generated | Derived from cover_orbit_earth.png; treatment=fit 1280x720; | none | hero_page |
| scene_night_sea.png | 2752x1536 | 16:9 | Source frame for the P11 short-message scene, used only for derivation, not placed on-page directly | Source | The full frame is kept, with no page-composition commitment | no-crop | ai | Generated | A distant silhouette of a small fishing boat on open sea at night, a warm-gold cabin lamp as the only warm light source, very weak sea reflection; sky occupying two-thirds from deep blue to near black; a long lens, shallow depth of field, strong atmospheric feel; no text, no boat name, no recognizable faces | none | local |
| scene_night_sea_fit.jpg | 1280x714 | 16:9 | Actual P11 asset: gives real weight to "you can still send a message where there's no signal" | Illustration | Subject pushed to the lower-right third, the left half kept as near-black sea and night sky for overlaying the title and metrics; joins the page beam on the same horizontal band | adaptive | ai | Generated | Derived from scene_night_sea.png; treatment=fit 1280x720; | none | local |
| app_scene_base.png | 2752x1536 | 16:9 | Original photographic base for P13 application scenes, used only for derivation, not placed on-page directly | Source | The full frame is kept, with no page-composition commitment | no-crop | ai | Generated | A wide horizontal panorama of a coastal plain before dawn: distant port cranes and neat farmland in the foreground share one frame, scattered with a few cool-white work lights; the sky is a transition from deep blue to gray; very low contrast, extremely quiet; no text, no branding, no recognizable faces | none | local |
| app_scene_muted.jpg | 1280x714 | 16:9 | Actual P13 asset: darkened and desaturated as the base of the label band at the page's lower edge, so application labels can sit directly on the image without losing legibility | Illustration | The full horizontal band at the page's lower edge (the lower band natively cropped in SVG), with application labels arranged along the band echoing element positions in the image; the image recedes into texture, not competing with text | adaptive | ai | Generated | Derived from app_scene_base.png; treatment=desaturate 0.7 + brightness 0.72 + fit 1280x720; | none | local |

## IX. Speaker Notes Requirements

- **Generation**: enabled
- **Filename**: match each SVG filename under `notes/`
- **Content**: The notes are this deck's verbatim narration script, written in one pass into `notes/total.md` (`# Slide N` + `---`) by this plan after the page roster is finalized and Gate 2 passed, before SVG work begins—as input to page design rather than narration written afterward. The script is split by scene, one passage per scene, and each passage covers only what is visible on that page; any claim that appears on the page but is not covered in the script means either changing the page or returning to planning—the script may not be retrofitted to match the visuals (video-design §4). The script is written by this plan itself (not a user-provided final/literal script), so one revision based on the final SVGs is allowed after final review and before audio synthesis. Every external fact, when retold conversationally in the narration, must have a corresponding source line on the page.
- **Total duration**: 5–7 minutes for the whole deck; 14 scenes, averaging about 90–130 characters per passage (estimated at roughly 4.5 characters per second for Chinese broadcasting); the cover and closing passages run shorter.
- **Notes style**: Explanatory spoken language, mostly declarative sentences, avoiding host-style openers like "Hello everyone" or "Let's all"; numbers are read in full (e.g., "thirty-five thousand seven hundred eighty-six kilometers"), years as "July 31, 2020"; each passage's last sentence leaves a push toward the next scene, but never says "next page."
- **Presentation purpose**: See §I Communication Intent—first make clear why we had to build our own, then tell the three-step plan on a timeline, then explain thoroughly the three orbits, the positioning principle, and short messages, and finally land on everyday applications and 2035.
