# ppt169_indie_bookstore_zine_guide_20260517 - Design Spec

> Human-readable design narrative — rationale, audience, style, color choices. Read once by downstream roles for context.
>
> Machine-readable execution contract: `spec_lock.md` (color / typography / icon / image short form). Executor re-reads `spec_lock.md` before every SVG page to resist context-compression drift. Keep both in sync; on divergence, `spec_lock.md` wins.

## I. Project Information

| Item | Value |
| ---- | ----- |
| **Project Name** | ppt169_indie_bookstore_zine_guide_20260517 |
| **Canvas Format** | PPT 16:9 (1280×720) |
| **Page Count** | 18 |
| **Design Style** | A) General Versatile + Risograph zine print craft / DIY poster aesthetics |
| **Target Audience** | Beginner readers interested in independent publishing / zines / art books; reusable for indie bookstore promotion, design teaching, and city culture talks |
| **Use Case** | Offline talks / café screenings / design school onboarding / culture media re-creative assets |
| **Created Date** | 2026-05-17 |

---

## II. Canvas Specification

| Property | Value |
| -------- | ----- |
| **Format** | PPT 16:9 |
| **Dimensions** | 1280×720 |
| **viewBox** | `0 0 1280 720` |
| **Margins** | Left/right 60px / top/bottom 50px |
| **Content Area** | 1160×620 |

---

## III. Visual Theme

### Theme Style

- **Style**: Risograph zine — misregistered spot color + halftone dots + limited palette + zine handmade roughness
- **Theme**: Light theme (warm beige paper base)
- **Tone**: Print-craft feel, poster feel, DIY tension, retro indie-publishing character

### Color Scheme

| Role | HEX | Purpose |
| ---- | --- | ------- |
| **Background (paper)** | `#F5EFE0` | Warm beige faux kraft / recycled paper page base |
| **Secondary bg** | `#EAE2CC` | Slight tonal variation for cards / sections |
| **Primary (Riso Federal Blue)** | `#1E4DBC` | Main blocks, title strokes, key graphics |
| **Accent (Riso Fluorescent Pink)** | `#FF5C8A` | High-contrast color, the other layer of misregistration, decoration |
| **Secondary accent (Mustard)** | `#E8A02E` | Third color <5%, for focal emphasis |
| **Body text** | `#1A1A1A` | Near-black (mimicking Riso ink's impure black) |
| **Secondary text** | `#5A5A5A` | Annotations, page numbers, captions |
| **Tertiary text** | `#8C8275` | Very faint background text |
| **Border/divider** | `#1A1A1A` | Main dividers always near-black (zine print feel) |

> **Hard Riso aesthetic constraints**: misregistration 1–3px, halftone dot texture, overlapping identical color blocks producing an optical third color. Simulated in SVG with several offset color blocks + opacity + halftone `<pattern>`.

### AI Image Strategy

- **Image Rendering**: `screen-print`
- **Image Palette**: `duotone`

> Pre-locked by the user (bypasses the three-candidate presentation). screen-print × duotone is a ✓✓ recommended pairing in the matrix. All AI images use the same rendering + palette, with HEX injected from the solid values above (Federal Blue + Fluorescent Pink + occasional Mustard).

### Gradient Scheme

> Risograph zines generally avoid gradients (they violate flat spot-color logic); only in rare cases is stop-opacity used to mimic paper bleed.

```xml
<!-- Paper halftone bleed (subtle, 0.05–0.12 opacity) -->
<radialGradient id="paperHalftone" cx="50%" cy="50%" r="60%">
  <stop offset="0%" stop-color="#F5EFE0" stop-opacity="0"/>
  <stop offset="100%" stop-color="#5A5A5A" stop-opacity="0.08"/>
</radialGradient>
```

---

## IV. Typography System

### Font Plan

**Typography direction**: Contrast approach — zine punk DIY tension; titles use the Impact poster font, body uses YaHei, annotations use monospaced Consolas for a "typewriter/photocopier" feel

| Role | Chinese | English | Fallback tail |
| ---- | ------- | ------- | ------------- |
| **Title** | `"Microsoft YaHei"` | `Impact, "Arial Black"` | `sans-serif` |
| **Body** | `"Microsoft YaHei", "PingFang SC"` | `Arial` | `sans-serif` |
| **Emphasis** | `SimHei` | `Impact, "Arial Black"` | `sans-serif` |
| **Code (annotation)** | — | `Consolas, "Courier New"` | `monospace` |

**Per-role font stacks**:

- Title: `Impact, "Arial Black", "Microsoft YaHei", sans-serif`
- Body: `"Microsoft YaHei", "PingFang SC", Arial, sans-serif`
- Emphasis: `Impact, "Arial Black", SimHei, "Microsoft YaHei", sans-serif`
- Code: `Consolas, "Courier New", monospace`

### Font Size Hierarchy

**Baseline**: Body font size = **20px** (moderate zine info density, between dense 18 and relaxed 24)

| Purpose | Ratio to body | Example @ body=20 | Weight |
| ------- | ------------- | ----------------- | ------ |
| Cover title (Impact display) | 4-5x | 80-100px | Heavy |
| Chapter / section opener | 2.5-3x | 50-60px | Bold |
| Page title | 1.6-2x | 32-40px | Bold |
| Hero number / display emphasis | 2.5-4x | 50-80px | Heavy |
| Subtitle | 1.2-1.4x | 24-28px | SemiBold |
| **Body content** | **1x** | **20px** | Regular |
| Annotation / caption | 0.7-0.85x | 14-17px | Regular |
| Page number / footnote | 0.55-0.65x | 11-13px | Regular |

---

## V. Layout Principles

### Page Structure

- **Header area**: 60px tall (page number + section marker + decorative rule)
- **Content area**: 600px tall (main information zone)
- **Footer area**: 40px tall (page number + footer decorative rule)

### Layout Pattern Library

> **Principle — proportion follows information weight, not a rigid grid.** The zine aesthetic encourages breaking the even grid, deliberate "messy" placement, and retaining the counterpoint between whitespace and high density.

| Pattern | Suitable Scenarios |
| ------- | ----------------- |
| **Single column centered** | Cover / back cover / display outro |
| **Asymmetric split (3:7 / 2:8)** | Section image + display title / single hero + sidebar |
| **Top-bottom split** | Banner image + multi-column content |
| **Three/four column cards** | Four waves / city side-by-side / tools list |
| **Full-bleed + floating text** | hero_page cover / Jimbocho / Berlin |
| **Figure-text overlap** | Display text overlapping image edges (zine classic) |
| **Negative-space-driven** | Breathing pages — single element + ample whitespace |
| **Z-pattern waterfall** | Step-based pages (eight-page fold / Risograph process) |

### Spacing Specification

**Universal**:

| Element | Recommended Range | Current Project |
| ------- | ---------------- | --------------- |
| Safe margin from canvas edge | 40-60px | **60px left/right / 50px top/bottom** |
| Content block gap | 24-40px | **32px** |
| Icon-text gap | 8-16px | **12px** |

**Card-based layouts** (used on P12 table / P08 content-type grid / P10 three-city side-by-side / P13 two-fair cards / P14-P15 vertical_list):

| Element | Recommended Range | Current Project |
| ------- | ---------------- | --------------- |
| Card gap | 20-32px | **24px** |
| Card padding | 20-32px | **24px** |
| Card border radius | 8-16px | **0px** (Risograph aesthetic = hard edges, no rounding) |
| Three-column card width | 360-380px each | **360px** |

**Non-card containers** (breathing pages / hero pages):

- Line-height: 1.5x body (= 30px @ body 20)
- Full-bleed text placement: display titles overlapping image edges is a common technique
- Information is laid out by weight; "column width" is not back-calculated

---

## VI. Icon Usage Specification

### Source

- **Built-in icon library**: `templates/icons/chunk-filled/` (thick solid geometry, best matched to Riso spot-color mass)
- **Library lock**: **chunk-filled** (single library for the whole deck; mixing is forbidden)
- **Usage method**: SVG placeholder `<use data-icon="chunk-filled/icon-name" .../>`

### Recommended Icon List

| Purpose | Icon Path | Page |
| ------- | --------- | ---- |
| zine / magazine / book | `chunk-filled/book` | P03, P14 |
| Open book | `chunk-filled/book-open` | P02 (TOC) |
| Multiple books / bookshelf | `chunk-filled/books` | P09, P10, P11 |
| Newspaper | `chunk-filled/newspaper` | P04 |
| Sticky note / short piece | `chunk-filled/sticky-note` | P08 |
| Printer | `chunk-filled/printer` | P05, P06 |
| Copy / duplicate | `chunk-filled/copy` | P06 |
| Ink / brush | `chunk-filled/brush` | P05 |
| Scissors (zine-folding tool) | `chunk-filled/scissors` | P07 |
| Pencil / content creation | `chunk-filled/pencil` | P08 |
| Pen nib / writing | `chunk-filled/pen-nib` | P08 |
| Toolbox | `chunk-filled/toolbox` | P07 |
| Map | `chunk-filled/map` | P12 |
| Map pin / location | `chunk-filled/map-pin` | P09, P10, P11, P12 |
| Globe / global | `chunk-filled/globe` | P09 |
| Calendar / book fair | `chunk-filled/calendar` | P13 |
| Clock | `chunk-filled/clock` | P13 |
| Heart / favorite | `chunk-filled/heart` | P15 |
| Star / recommended | `chunk-filled/star` | P12 |
| Flag / action | `chunk-filled/flag` | P16 |
| Arrow right | `chunk-filled/arrow-right` | Multiple |
| Circular arrow | `chunk-filled/circle-arrow-right` | P02, P16 |
| Building / bookstore | `chunk-filled/building` | P12 |
| Shopping bag / shop | `chunk-filled/shopping-bag` | P14 |
| Folders / collection | `chunk-filled/folders` | P15 |
| Grid / library | `chunk-filled/grid` | P02 |
| Hand / handmade | `chunk-filled/hand` | P07, P16 |
| Users / community | `chunk-filled/users` | P04 (Riot grrrl) |

---

## VII. Visualization Reference List

> Catalog read: 71 templates

| Page | Template | Path | Summary-quote (verbatim from `charts_index.json`) | Usage |
| ---- | -------- | ---- | ------------------------------------------------- | ----- |
| P02 | agenda_list | `templates/charts/agenda_list.svg` | "Pick for table of contents, meeting agendas, or presentation roadmap — numbered items + brief description + duration / owner per row. Skip for substantive content lists (use vertical_list) or single-page section dividers (use a cover layout)." | TOC of the 18-page deck (5 sections + briefs + page ranges) |
| P04 | timeline | `templates/charts/timeline.svg` | "Pick for 3-8 milestone events on a horizontal time axis (no duration). Skip for tasks with start/end ranges (use gantt_chart) or vertical layout (use roadmap_vertical)." | Four waves of zine history (amateur publishing 1920s / sci-fi 1930s / punk 1976 / Riot grrrl 1991 / contemporary 2010s) = 5 milestones |
| P05 | vertical_list | `templates/charts/vertical_list.svg` | "Pick for 3-6 numbered key points each with a short description — design principles, core tenets, action items, key takeaways, recommendations, executive summary points. Skip for icon-style cards (use icon_grid) or sequential steps (use numbered_steps)." | 4 major Risograph visual traits: limited palette / misregistration / halftone texture / ink smell |
| P06 | numbered_steps | `templates/charts/numbered_steps.svg` | "Pick for 3-6 horizontal sequential steps with numeric emphasis — how-it-works section, getting-started guide, methodology overview, implementation phases. Skip if steps need connector arrows (use process_flow) or named output artifacts (use pipeline_with_stages)." | 5-step Risograph workflow: digital image → burn master → wrap drum → ink roller → multiple passes |
| P07 | numbered_steps | `templates/charts/numbered_steps.svg` | "Pick for 3-6 horizontal sequential steps with numeric emphasis — how-it-works section, getting-started guide, methodology overview, implementation phases. Skip if steps need connector arrows (use process_flow) or named output artifacts (use pipeline_with_stages)." | 4-step eight-page fold: fold → key cut → assemble → fill content |
| P08 | icon_grid | `templates/charts/icon_grid.svg` | "Pick for 4-9 parallel features/capabilities/services as icon cards — feature grid, service lineup, benefits matrix, brand values, product highlights. Skip for sequential ordering (use numbered_steps) or hierarchical layers (use pyramid_chart)." | 6 major zine content types: sketches / poetry + manifestos / recipe illustrations / personal writing / collage / comics |
| P10 | vertical_pillars | `templates/charts/vertical_pillars.svg` | "Pick for 1×3 / 1×4 / 1×5 vertical column layout where each pillar = one independent category with title + bullets — PEST (Political/Economic/Social/Technological), four-pillar strategy overview, side-by-side independent categories. Skip for 2×2 quadrant (use quadrant_text_bullets), pricing tiers (use comparison_columns), or 2×2 parallel aspects (use labeled_card)." | Three cities, three stores side-by-side: Shakespeare and Company (Paris) / Daunt + Word on the Water (London) / Strand + Yu and Me (New York) |
| P12 | basic_table | `templates/charts/basic_table.svg` | "Pick for plain tabular text/number grid, 3-8 columns. Skip if cells need visual bars (use consulting_table) or qualitative scores (use harvey_balls_table)." | Map of 15 zine-friendly indie bookstores in mainland China (bookstore / city / specialty / zine inclination, 4 columns) |
| P13 | labeled_card | `templates/charts/labeled_card.svg` | "Pick for 3-4 parallel aspects of one subject with per-aspect titles + short body (self-introduction, four-pillar overview, capability quadrant). Skip for plain feature lists (use icon_grid), sequential steps (use numbered_steps), or strategic quadrants (use quadrant_text_bullets / matrix_2x2)." | Two book-fair cards: abC (founded 2015, Beijing + Shanghai) + UNFOLD (high booth fees, heavy footfall) |
| P14 | vertical_list | `templates/charts/vertical_list.svg` | "Pick for 3-6 numbered key points each with a short description — design principles, core tenets, action items, key takeaways, recommendations, executive summary points. Skip for icon-style cards (use icon_grid) or sequential steps (use numbered_steps)." | 4 tips for browsing indie bookstores: check curation / allow 1 hour / bring cash / ask before photographing |
| P15 | vertical_list | `templates/charts/vertical_list.svg` | "Pick for 3-6 numbered key points each with a short description — design principles, core tenets, action items, key takeaways, recommendations, executive summary points. Skip for icon-style cards (use icon_grid) or sequential steps (use numbered_steps)." | 4 tips for collecting zines: start from interest / bag and protect / follow creators on IG / attend zine fairs |
| P16 | numbered_steps | `templates/charts/numbered_steps.svg` | "Pick for 3-6 horizontal sequential steps with numeric emphasis — how-it-works section, getting-started guide, methodology overview, implementation phases. Skip if steps need connector arrows (use process_flow) or named output artifacts (use pipeline_with_stages)." | First-zine action list, 4 steps: pick a theme / fold an A4 / fill 8 pages / print 10 and give them out |

**Runners-up considered**:

- `roadmap_vertical` | rejected for P04: the timeline data are "event milestones" on a horizontal chronological axis (no duration); roadmap_vertical suits "project milestones + status", and this page is a cultural-history axis, better matched to timeline
- `agenda_list` | rejected for P02, backup `vertical_list`: agenda_list includes duration/owner columns matching "TOC + page ranges" semantics; vertical_list is a "principles/key points" list, semantically mismatched
- `process_flow` | rejected for P06: process_flow has connector arrows suited to approval flows; the Riso workflow is a "craft process" with no branching or approvals, so numbered_steps is lighter
- `icon_grid` | rejected for P08, since the content types themselves are icon_grid (used as the primary choice); rejected for P14/P15 because P14/P15 are "principle key points", not "capabilities/features"
- `consulting_table` | rejected for P12: the table is plain text + qualitative labels (★), with no micro-bar data visualization; basic_table is the right call

---

## VIII. Image Resource List

> The `#<id>` entries in the Layout pattern column are all verbatim references to `references/image-layout-patterns.md` (Part 1 Primary + Part 2 Modifiers). Image-as-canvas coverage (#38–#46) is handled by P07 + P09.

| Filename | Dimensions | Ratio | Purpose | Type | Layout pattern | Acquire Via | Status | Reference | text_policy | page_role |
| -------- | --------- | ----- | ------- | ---- | -------------- | ----------- | ------ | --------- | ----------- | --------- |
| cover_hero.jpg | 1280×720 | 1.78 | P01 cover hero | Background | `#1 Full-bleed background with floating title + #27 Linear gradient mask for text legibility + #29 Two-stop scrim — opaque on text side, transparent on focal side` | ai | Pending | "A risograph print studio scene: a hand-pulled silkscreen 'pull' of a two-color zine sheet rising from a paper stack; ink rollers and color drums visible in the lower edge; left side reserved as calm flat color block for large title overlay; bold silhouette composition" | none | hero_page |
| zine_history_collage.jpg | 760×420 | 1.81 | P03 decorative image: what a zine is | Illustration | `#13 Narrow vertical image strip + giant horizontal title + #21 Rounded rectangle crop` | ai | Pending | "Collage silhouette of stacked zines across eras: a sci-fi pulp magazine corner, a punk fanzine front, a riot grrrl xeroxed page, a modern art-book spine — overlapping at slight angles like a desk pile; the stack is the only motif, off-white paper background visible behind" | none | local |
| risograph_machine.jpg | 720×900 | 0.80 | P05 Risograph process sidebar | Illustration | `#18 Image as full-height sidebar column + #21 Rounded rectangle crop` | ai | Pending | "Front-three-quarter view of a vintage Risograph duplicator (Riso EZ200 era), boxy industrial silhouette, two color drums visible through a side panel slot, paper tray protruding from front; clean stencil-cut machine outline, no operator, isolated against off-white paper field" | none | local |
| risograph_process_banner.jpg | 1280×280 | 4.57 | P06 process banner | Diagram | `#14 Horizontal banner strip cutting through mid-section + #29 Two-stop scrim` | ai | Pending | "Horizontal silkscreen frieze depicting Risograph workflow: from left to right — a digital file glyph, a stencil master sheet, a wrapped color drum, an inked roller pressing paper, a paper output stack; five stages connected by subtle ink-trail lines; bold stencil silhouettes, no text labels on the image" | none | local |
| zine_folding_hands.jpg | 1080×720 | 1.50 | P07 eight-page fold hero | Illustration | `#38 Background image + annotation cards with bezier leader lines + #21 Rounded rectangle crop` | ai | Pending | "Overhead view of two hands folding a single A4 sheet into an 8-page zine; the sheet partially folded mid-crease, scissors and pencil nearby; composition leaves four open negative-space pockets in corners for native SVG annotation cards to overlay; soft top-down vantage" | none | local |
| jimbocho_hero.jpg | 1280×720 | 1.78 | P09 Jimbocho hero | Background | `#1 Full-bleed background with floating title + #29 Two-stop scrim + #27 Linear gradient mask for text legibility` | ai | Pending | "Tokyo Jimbocho bookstore street at evening: rows of paper-lantern shop signs glowing, stacked secondhand books spilling onto sidewalk shelves, narrow alley vanishing into perspective; bold silhouette of pedestrian browsing in foreground; cinematic poster framing" | none | hero_page |
| three_cities_triptych.jpg | 1160×400 | 2.90 | P10 three cities, three stores triptych | Illustration | `#56 Image triptych + #21 Rounded rectangle crop + #70 Image with thin colored matte frame` | ai | Pending | "Three-panel triptych baked in one image, panels equal width separated by 4px gutters. Left panel: Paris's Shakespeare and Company exterior — narrow green-fronted shop with cobbled foreground. Middle panel: London Word-on-the-Water bookbarge on canal at dusk. Right panel: New York Strand Bookstore corner with the red awning visible. All three panels in matching screen-print silhouette style, unified color treatment for visual continuity" | none | local |
| berlin_bucherbogen.jpg | 1280×720 | 1.78 | P11 Berlin hero | Background | `#1 Full-bleed background with floating title + #12 Faded image as backdrop with oversized overlay text` | ai | Pending | "Berlin Bücherbogen under S-Bahn arches: arched brick vault interior, light spilling from book-lined walls under the curved ceiling, a single train rumble silhouette implied above; central calm zone reserved for huge overlay title; atmospheric depth via halftone gradation" | none | hero_page |
| zine_fair_scene.jpg | 720×720 | 1.00 | P13 book-fair atmosphere | Illustration | `#2 Left-third image + right text body + #21 Rounded rectangle crop + #70 Image with thin colored matte frame` | ai | Pending | "Art-book-fair booth aisle scene: rows of low tables stacked with zines and small-press books, a few visitor silhouettes browsing, hand-lettered booth signs visible but unreadable, ceiling string-lights overhead; bold flat composition, no readable text in scene" | none | local |
| zine_action_outro.jpg | 1280×720 | 1.78 | P18 back-cover outro hero | Background | `#1 Full-bleed background with floating title + #12 Faded image as backdrop with oversized overlay text + #29 Two-stop scrim` | ai | Pending | "Single open hand from above holding up a small folded zine toward the viewer; the zine cover slightly halftoned; rest of canvas is open paper field; composition designed to host enormous closing-line typography overlay in upper region" | none | hero_page |

> **User-provided photos** (in `sources/`, available as visual references for Image_Generator prompts — not embedded directly): `riso_ez200_printer.jpg`, `risograph_two_color_print.jpg`, `shakespeare_and_company_paris.jpg`, `jimbocho_yaguchi_koga.jpg`, `jimbocho_used_books.jpg`, `sanseido_bookstore.jpg`. The Strategist does not list them as §VIII resource rows (to avoid clashing with the ai hero rows); Image_Generator may refer to their composition and mood when writing prompts.

---

## X. Speaker Notes Requirements

- **Filename**: One-to-one with SVG names (`01_cover.svg` → `notes/01_cover.md`)
- **Style**: conversational (suited to café / talk settings, not formal)
- **Total duration**: ~12-15 minutes (40-50 seconds per page)
- **Purpose**: inspire (make people want to make a zine, not just know about zines)

---

## XI. Technical Constraints Reminder

### SVG Generation Must Follow

1. viewBox: `0 0 1280 720`
2. Background uses `<rect>` elements with `#F5EFE0` paper color
3. Text wrapping uses `<tspan>` (`<foreignObject>` FORBIDDEN)
4. Transparency defaults to `fill-opacity` / `stroke-opacity`; `rgba()` remains converter-compatible
5. FORBIDDEN: `mask`, `<style>`, `class`, `foreignObject`, `textPath`, `animate*`, `script`
6. Text characters: raw Unicode (`—`, `→`, `©`, NBSP); HTML named entities (`&nbsp;`, `&mdash;`) FORBIDDEN. XML reserved chars escape as `&amp; &lt; &gt; &quot; &apos;`
7. **Risograph aesthetic specifics**:
   - Misregistration simulated by overlaying offset color blocks (e.g. a copy of the same shape in Federal Blue and Fluorescent Pink offset 1-3px)
   - Halftone dots simulated with `<pattern>` + small circles (dot density controls tone)
   - Cards have no rounding (border-radius: 0) — consistent with Riso print craft
8. `clipPath` may only be applied to `<image>` elements; cards / blocks are described with native `<rect>`
9. Icons are restricted strictly to the 27 in the `chunk-filled/` library list; for missing icons find the nearest substitute within the library, no library mixing

### PPT Compatibility Rules

- Set opacity per child element by default; `<g opacity="...">` is convertible but triggers an approximate-fidelity warning
- Image transparency via an overlay layer (`<rect fill="bg-color" opacity="0.x"/>`)
- Inline styles only; external CSS and `@font-face` FORBIDDEN
- The Impact font is a PPT built-in display font and safe to use; Microsoft YaHei / Consolas are likewise preinstalled on Windows

---

## ✅ Design spec complete.

Next step:
- Images include AI generation → Invoke Image_Generator
