<!-- ppt-master-schema: design-spec/v1 -->
# Bauhaus 1919–1933 - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | bauhaus_1919_1933_ppt169 |
| Canvas Format | ppt169 (1280×720) |
| Page Count | 13 |
| Primary Language | zh-CN |
| Target Audience | The public interested in design history and design students: they have heard the word "Bauhaus" and know what modern furniture and sans-serif type look like, but are unclear about the school's own timeline, system and figures |
| Communication Intent | First lay out the story of a single school (three cities, three directors, closure), then explain its real invention—the preliminary course and the dual-mentor workshop system—make the method visible through four representative works, and finally explain how exile carried the method out into the world |
| Desired Audience Outcome | Listeners can name the Weimar→Dessau→Berlin phases with years, explain how the preliminary course and dual mentorship worked, connect the table lamp, tubular-steel chair, universal typeface and the Dessau building to the "art × industry" method, and know who carried the idea onward after the closure and where it went |
| Core Message / Ask / Action | The Bauhaus existed for only 14 years and moved three times, but it turned "design education + workshop production" into a transferable method; the 1933 closure only scattered that method with its teachers and students, making it a common grammar of modern design |
| Delivery Context | Primarily a speaker-led 25-minute design-history lecture/class; secondarily a thematic handout read independently afterwards |
| Artifact Afterlife | Kept as a design-history course handout and a ppt-master example deck, with traceable sources |
| Reading Mode | balanced |
| Content Strategy | balanced (content_divergence left blank): reorganize the research material along a narrative arc, keeping all facts and sources and introducing no figures beyond the research |
| Design Style | Design-history archive (custom): paper-based editorial typography + editorial photo cropping, with Bauhaus primitives as page fields and image windows |
| AI Image Acquisition Path | auto |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — explicit user instruction (brief: Speaker Notes=true) |
| Custom Animations | enabled — explicit user instruction (brief: Custom Animations=true, Morph ≥2 between adjacent pages) |
| Narration Audio | disabled — explicit user instruction (brief: Narration Audio=false) |
| Created Date | 2026-10-24 |

- **Confirmation provenance**: The user explicitly delegated the confirmation gate to the executing agent; Stage 1 chose `free_design` (no template intent, no workspace root), so the Confirm UI was not launched and there was no UI receipt. Three Stage 2 directions: ① design-history archive (selected); ② constructivist dark field—ink-black ground, poster-scale giant years and heavy rules, vintage-poster rendering; rejected because the dark field flattens the photos and the paper texture and easily slips into "poster stickers"; ③ workshop paper form—layered paper cut and soft shadows, paper-cut rendering; rejected because it is approachable but contradicts the Bauhaus temperament of mechanical precision. Reason for choosing ①: the audience is both reader and listener, paper-based editorial typography comes closest to a "design-history feature", and the primitives serve as image windows and page fields rather than decorative stickers.

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | PPT 16:9 |
| Dimensions | 1280 × 720 |
| viewBox | `0 0 1280 720` |
| Margins | 64 px left/right, 56 px top, 48 px bottom |
| Content Area | x 64–1216, y 56–672 |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Mode References**: narrative, instructional
- **Mode Behavior**: The overall arc runs—the 1919 manifesto (setup) → three cities over fourteen years (development) → the method: preliminary course and dual mentorship (core explanation, decomposed in instructional order: foundation course before workshops) → four works as evidence of the method → the 1933 closure (turning point) → exile and influence (resolution); titles are written as forward-moving assertions, and explanation pages use parallel structure for easy comparison.
- **Visual style**: custom
- **Visual Style References**: editorial, photo-editorial
- **Visual Style Behavior**: Editorial typography on a warm white paper ground: thin rules, column rules, small numbered kickers and large year numerals (Arial Black) anchoring the page; photos are cropped editorially—placed in circle/square/triangle windows, crossing column rules, or full-bleed as a duotone (ink black × paper white); circles, squares and triangles appear as page fields and image masks, with at most one main shape per page, red used for a single focal point and never scattered into colorful geometric stickers; no shadows, with hierarchy carried by rule weight and white space.
- **Theme**: A design-history feature publication—like a well-printed Bauhaus exhibition catalogue
- **Tone**: Calm, precise, with a touch of printed-matter warmth

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #F2EEE5 | Warm white paper base |
| Secondary background | #E4DDCF | Secondary paper, caption grounds, section color blocks |
| Primary | #161616 | Ink black: titles, heavy rules, dark-page grounds, duotone shadows |
| Accent | #C23B22 | Vermilion: the single focal point on each page (one circle, one line, one year) |
| Secondary accent | #B8862B | Ochre yellow: secondary markers (phase labels, time scale), used less than vermilion |
| Body text | #1E1E1C | Body copy |
| Secondary text | #6B665C | Captions, credits, annotations |
| Divider | #BDB5A6 | Thin rules, column rules |

### AI Image Strategy

- **Image Rendering**: custom
- **Image Rendering References**: corporate-photo, screen-print
- **Image Rendering Behavior**: Depict empty workshop scenes with the real materials and depth of field of documentary photography (corporate-photo handles light, depth of field and material realism), then flatten the whole into an ink-black × paper-white duotone with light halftone dots and paper texture (screen-print handles the limited palette and print feel); the image is quiet, empty and free of text and people, so it can sit on the same page as Commons historical photos without clashing.
- **Visual**: An empty workshop in morning light—looms, metal lathes, carpentry benches, with a duotone print texture
- **Mood**: Like a reproduced old photograph in an exhibition catalogue: quiet, restrained, warm

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Geometric sans-serif bold, echoing Bayer's sans-serif advocacy | Microsoft YaHei | Arial | sans-serif |
| Body | Neutral sans-serif | Microsoft YaHei | Arial | sans-serif |
| Display | Poster-style sans, for giant years and numbering | Microsoft YaHei | Arial Black | sans-serif |
| Quote | Serif quotation, for the manifesto and notable lines | SimSun | Cambria | serif |

- **Title stack**: "Microsoft YaHei", Arial, sans-serif
- **Body stack**: "Microsoft YaHei", Arial, sans-serif
- **Display stack**: "Arial Black", "Microsoft YaHei", sans-serif
- **Quote stack**: SimSun, Cambria, serif
- **Role rationale**: Display makes years like 1919/1925/1933 into page anchors; Quote uses serif against sans-serif for an editorial contrast, reserved for the manifesto and quotations.

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 22 |
| Title | 40 |
| Subtitle | 28 |
| Lead | 26 |
| Annotation | 16 |
| Footnote | 13 |
| Cover title | 72 |
| Display | 120 |
| Quote | 34 |
| Kicker | 15 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: kicker (number + chapter) → assertion title → a single focal point (year/image/primitive) → body copy and captions
- **Composition tendency**: Asymmetric editorial columns; photos span columns or sit in primitive windows; the dark page (P11) and the full-bleed photo page (P07) break the paper rhythm
- **Cross-page continuity**: The vermilion circle runs through as a motif—the big red circle on the cover shrinks to a seal on the manifesto page (P02); the three work pages (P08–P10) share one "display stand" structure, with the primitive of the left object window shifting circle→square→triangle in turn; the header consistently carries one thin rule + page number + "BAUHAUS 1919–1933"
- **Spacing posture**: Varies by rhythm—dense pages are compact, anchor/breathing pages leave generous white space
- **Spacing anchors**: page margin 64 px · block gap 32 px · column gutter 40 px · corner radius 0 px · body leading 1.5

## VI. Icon Usage Specification

- **Primary bundled library**: none

| Icon Path | Suitable Scenarios |
| --- | --- |

## VII. Visualization Reference List

| Page | Family | Template | Usage |
| --- | --- | --- | --- |
| P03 | chart | gantt_chart | Place the Weimar, Dessau and Berlin phases and the three directors' tenures on one timeline scaled to real year lengths |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dessau_building.jpg | 3827×2983 | 1.28 | Original Dessau building photo (derivation master, used in original color on P07) | Photo | Full-bleed background, workshop-wing glass curtain wall on the right, title in the sky/dark area on the left | adaptive | web | Sourced | Bauhaus Dessau building by Walter Gropius, exterior, workshop wing glass curtain wall and bridge visible, daylight, Wikimedia Commons CC/PD | none | local |
| dessau_duotone.jpg | 1800×1403 | 1.28 | Cover hero visual: duotone of the school building | Photo | Placed in a giant square window, with a vermilion circle overlapping one corner as the cover hook | adaptive | web | Sourced | Derived from dessau_building.jpg; treatment=duotone; ink black #161616 × paper white #F2EEE5 | none | local |
| feininger_cathedral.jpg | 3272×4912 | 0.67 | P02 manifesto-cover woodcut "Cathedral" | Artwork | Show the work in full (no crop), with the serif manifesto quotation alongside | no-crop | web | Sourced | Lyonel Feininger, Cathedral (Kathedrale), woodcut, title page of the Bauhaus Manifesto 1919, Wikimedia Commons public domain scan | none | local |
| workshop_scene.jpg | 2752×1536 | 1.79 | P05 workshop atmosphere image | Scene | Placed in a large rectangular window on the right, split by a column rule, with the dual-mentor workshop structure on the left | adaptive | ai | Generated | An empty Weimar-era workshop: wooden looms and yarn in the foreground, metal-workshop lathes and copper vessels in the mid-ground, morning light slanting in from high windows; no people, no text, no signage; quiet shadows around the edges for cropping | none | local |
| mt8_lamp.jpg | 2152×1908 | 1.13 | P08 Wagenfeld table lamp | Product | Placed in a circular window, with the shade's sphere concentric with the circle | adaptive | web | Sourced | Wagenfeld table lamp MT8 / WG24, glass base, opal glass dome, chrome shaft, isolated or museum shot, Wikimedia Commons CC | none | local |
| wassily_chair.jpg | 2500×1953 | 1.28 | P09 Breuer B3 tubular-steel chair | Product | Placed in a square window, with the chair's steel tubes aligned to the square frame | adaptive | web | Sourced | Marcel Breuer Wassily chair B3, chrome tubular steel and black leather, three-quarter view, plain background, Wikimedia Commons CC | none | local |
| tel_aviv_white_city.jpg | 3264×2448 | 1.33 | P12 Tel Aviv White City building (one landing point of the exile) | Photo | Embedded in a triangle/trapezoid window as one landing point on the route map | adaptive | web | Sourced | White City Tel Aviv Bauhaus International Style building, curved balconies, white facade, Wikimedia Commons CC | none | local |

- **Plan repair (2026-10-24, Step 5)**: bauhaus_masters_1926.jpg had no qualified candidate after multiple variants and pages through Wikimedia/Openverse; the original of bayer_universal.png is copyright-protected (Bayer died in 1985) and is not in any open-license library. Both rows were removed from the plan: P06 became a purely typographic index of figures, and P10 switched to a native letter-specimen diagram.

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Filename**: match each SVG filename under `notes/`
- **Content**: Develop the explanation and transitions page by page; use only facts with a fact_id in the research file, and present conflicts (Itten's departure date, the basis for student counts) as described in the research file
- **Total duration**: About 25 minutes
- **Notes style**: conversational, narrative + explanation
- **Presentation purpose**: Explain the Bauhaus timeline, method, works and exile, so listeners leave with the judgment of "a method, not a style"
