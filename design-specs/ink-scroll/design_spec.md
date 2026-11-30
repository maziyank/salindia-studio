<!-- ppt-master-schema: design-spec/v1 -->
# A Thousand Li of Rivers and Mountains · The Blue-Green of an Eighteen-Year-Old - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | A Thousand Li of Rivers and Mountains · The Blue-Green of an Eighteen-Year-Old |
| Canvas Format | PPT 16:9 (1280×720) |
| Page Count | 14 |
| Primary Language | zh-CN |
| Target Audience | General cultural audience interested in Chinese art and history: they know the name "A Thousand Li of Rivers and Mountains" and "Only This Green", but most have seen only a small section of it in front of a display case or on a screen, and do not know who painted it, how it was painted, or why it is so rarely seen |
| Communication Intent | First let people "see" the painting (its length, colors, details), then explain clearly the story of an eighteen-year-old boy completing it in half a year and its nine-hundred-year journey, and finally turn "precious and rare" into an actionable invitation: go see it the next time it opens, and look slowly |
| Desired Audience Outcome | After listening, viewers can retell three things: it was painted by the eighteen-year-old Ximeng within half a year, the pigments are azurite and malachite built up in layers, and it was first opened in full only in 2017; and they take to heart "go see it when it is exhibited again" |
| Core Message / Ask / Action | A blue-green scroll nearly twelve meters long is half a year's work of an eighteen-year-old boy, and also a relay between countless hands over nine hundred years; it opens very rarely and is worth waiting once for and seeing once |
| Delivery Context | Mainly a live in-person sharing with a speaker (cultural salon / book club / lecture, about 15 minutes), with the pages supporting the narration rather than replacing it; secondarily a text-and-image edition for independent browsing after the sharing |
| Artifact Afterlife | Preserved as material and an example that can be narrated again; the sources page keeps the provenance for verification |
| Reading Mode | presentation |
| Content Strategy | balanced (default): research facts take precedence, the narrative order is built by this deck, and quotations are transcribed verbatim |
| Design Style | Blue-green silk scroll · narrative storytelling: the narrative mode carries the arc of "familiarity—tension—turning point—looking back—invitation"; visually grounded in ink-wash's discipline of whitespace and seals, replacing the near-monochrome of ink with three mineral colors—azurite, malachite, and ochre; the warm silk ground is the main field, and the deep blue-ink field appears only at tension and resolution |
| AI Image Acquisition Path | auto |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — final Stage-2 proactive policy (default true) |
| Custom Animations | enabled — final Stage-2 proactive policy: adjacent beats share different viewports of the same painting and the same seal, and the carry-over relationship needs object-level animation to express |
| Narration Audio | disabled — final Stage-2 proactive policy (default false) |
| Created Date | 2026-09-07 |

- **Template Application**: Adopts the narrative-keynote storytelling method and page-role vocabulary (opening image, familiar world, tension, evidence, human detail, turning point, reframing, meaning, resolution, sources), with each page doing only one beat and keeping only one dominant element; evidence pages hold only one number or one quotation with its source labeled; the sources page comes after the resolution, dense and quiet. Style does not provide structure or identity—the layout, palette, and fonts are all determined by this project; no persistent footer, page numbers, or progress bar are used.

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | PPT 16:9 |
| Dimensions | 1280 × 720 |
| viewBox | `0 0 1280 720` |
| Margins | 72 px left and right, 64 px top and bottom (full-bleed image pages may bleed) |
| Content Area | x 72–1208, y 64–656 |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Mode References**: narrative
- **Mode Behavior**: Uses the narrative's "situation—tension—turning point—looking back—invitation" as the sole skeleton: P01–P02 establish the familiar world (you have seen it, but not all the way through), P03–P04 tighten the tension (46 days, 77 characters), P05–P06 ground the abstract through people and craft, P07–P08 are the beat of evidence from the painting itself, P09 is the most restrained turning point (he left no name), P10–P11 look back at its journey and later evaluations, P12 tells how it lives today, P13 resolves into an invitation, P14 sources. Titles are written as sentences that push the beat forward rather than labels; one dominant element per page.
- **Visual style**: custom
- **Visual Style References**: ink-wash
- **Visual Style Behavior**: Takes ink-wash's discipline of silk-paper whitespace, minimal decoration, and a single seal as focal point, but replaces near-monochrome ink with the rich blue-green palette: azurite as the main color block and color for large areas of text, malachite as the second color band, ochre as the underpainting and warm transition, and cinnabar only in the seal and one accent point. Pages mainly use three carriers: full-bleed scroll viewports (details of the original), large text and a single seal on the warm silk ground, and transparent-background illustrations of minerals and painting tools; composition is unified by a low horizontal "horizon line" (a scroll band, a hairline, or an ochre base band), titles are large and airy, and body text is minimal; no card grids, no rounded containers, no drop shadows, with depth coming from whitespace and the weight of color blocks. When text sits over the original artwork, use a same-color-family scrim or a naturally quiet area of the image.
- **Theme**: Silk-scroll blue-green—a warm rice-colored silk field as the main ground, deep blue-ink fields for tension and resolution, and horizontal long-scroll viewports and a single cinnabar seal as motifs running through the whole deck (the seal keeps its identity and changes position across P04/P09/P10/P11, carrying the continuous narrative of "who left their name on this painting")
- **Tone**: Quiet, restrained, with a touch of wonder; like speaking in a lowered voice in front of a display case

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #F3ECDA | Warm rice silk, the main field base color |
| Secondary background | #10282C | Deep blue-ink field: base color of the cover's lower edge, tension pages, resolution page, and text-placement scrim |
| Primary | #2B5C8A | Azurite: large text, main color blocks, title emphasis |
| Accent | #B5382B | Cinnabar: the seal, the single accent point, used sparingly |
| Secondary accent | #3F8F6C | Malachite: second color band, sequence markers, table headers |
| Body text | #1F2422 | Ink-colored body text |
| Secondary text | #6E675B | Captions, provenance, footnotes |
| Divider | #D8CDB2 | Hairlines, table grid lines |

Additional stable roles: `ochre` #A8734A (ochre, base bands and transitions), `surface` #FAF6EC (the lighter first-level surface on the silk), `scrim` #10282C (base color of the text-placement layer, with opacity decided locally per page).

### AI Image Strategy

- **Image Rendering**: custom
- **Image Rendering References**: watercolor
- **Image Rendering Behavior**: The textured feel of blue-green heavy-color mineral pigments—forms are lightly outlined with ink lines, then volume is built up layer by layer with the granular mineral colors of azurite, malachite, and ochre, with opaque color, subtle grain and silk weave, and edges retaining a little watercolor-like bleeding; no flat fills and outlines of modern illustration, and no realistic photographic texture. Depth comes from the difference in color saturation front to back, with no drop shadows. The whole should look like a single object or figure from a Song-dynasty academy painting lifted out on its own.
- **Visual**: Transparent-background raw mineral stones, a pigment dish, a brush, a seal, a silk scroll, and a boy bent over his desk, plus a Slender Gold-style inscription of the four characters "A Thousand Li of Rivers and Mountains"
- **Mood**: Quiet, meticulous, with the fine precision of a court painting academy—like several objects laid out on a workbench in the restoration studio of the Palace Museum

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Regular script / expansive, with a sense of writing | KaiTi | Times New Roman | serif |
| Body | Modern sans-serif / neutral, clear | Microsoft YaHei | Arial | sans-serif |
| Display | Regular script / huge single characters or numbers | KaiTi | Times New Roman | serif |
| Quote | Regular script / quotations and inscriptions in original text | KaiTi | Times New Roman | serif |
| Annotation | Modern sans-serif / captions, provenance | Microsoft YaHei | Arial | sans-serif |

- **Title stack**: KaiTi, Times New Roman, serif
- **Body stack**: Microsoft YaHei, Arial, sans-serif
- **Display stack**: KaiTi, Times New Roman, serif
- **Quote stack**: KaiTi, Times New Roman, serif
- **Annotation stack**: Microsoft YaHei, Arial, sans-serif
- **Role rationale**: Display carries the giant numbers and words of P01/P03/P12, Quote carries the inscriptions and original lines of verse of P04/P11, and Annotation carries all captions of the original artwork and provenance lines; all three recur throughout the deck.

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 28 |
| Title | 48 |
| Subtitle | 36 |
| Lead | 32 |
| Annotation | 20 |
| Footnote | 16 |
| Display | 120 |
| Quote | 34 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: First see the painting or large text, then a single line of title, and only last one or two lines of explanation; each page has only one dominant element
- **Composition tendency**: A sense of horizontal long scroll—full-bleed scroll viewports, low horizontal bands, titles hugging the lower or upper edge; abundant silk-ground whitespace; the seal as an asymmetrical counterweight
- **Cross-page continuity**: The same detail of the original changes only its viewport between adjacent pages (P07→P08); the same seal keeps its identity and changes position across P04/P09/P10/P11; the wording of captions and provenance lines is consistent throughout the deck
- **Spacing posture**: open; tension pages and the sources page may be denser
- **Spacing anchors**: page margin 72 px; block gap 32 px; column gutter 40 px; corner radius 0 px; body leading 44 px

## VI. Icon Usage Specification

- **Primary bundled library**: none

| Icon Path | Suitable Scenarios |
| --- | --- |

## VII. Visualization Reference List

| Page | Family | Template | Usage |
| --- | --- | --- | --- |
| P06 | table | record_table | Five layers of color: the pigment, mineral source, and role of each layer |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| scroll_start.jpg | 2349x1600 | 1.47:1 | Cover: the opening section of the scroll (including the Qianlong poem inscription and seals); P11 separately crops a detail of the poem area | Painting scan | Full bleed as the cover field, with the title and inscription placed over the upper part of the image or a quiet area of the water, and a deep blue scrim along the lower edge carrying the explanatory line | adaptive | web | Sourced | Public-domain Wikimedia Commons file "Wang Ximeng - A Thousand Li of River (Start).jpg": a high-resolution scan of the opening section of "A Thousand Li of Rivers and Mountains", blue-green peaks and water, landscape format; it must be a scan of the original in the Palace Museum collection, not a copy or a stage still | — | — |
| scroll_strip.png | 3840x154 | 24.94:1 | P02: the full scroll as a thin band spanning the page at its true proportions | Painting scan | Spans the entire page at its true aspect ratio, serving as the ruler for "you have only seen one section of it", with a small bracket marking the section commonly seen in a display case | no-crop | web | Sourced | Derived from scroll_complete.jpg; treatment=fit 3840x154; preserve the proportions of the full scroll | — | — |
| scroll_section1.jpg | 5354x1600 | 3.35:1 | P07–P08: the long bridge section, two pages sharing the same image and only moving the viewport (Executor swap: this section contains the famous pavilion bridge) | Painting scan | Full-bleed horizontal viewport, with P07 aimed at the long bridge and P08's viewport shifted left to the waterside village and fishing boats; title sits in the deep blue band above | adaptive | web | Sourced | Public-domain Wikimedia Commons file "A Thousand Li of Rivers and Mountains Section 1.jpg": a landscape detail from the middle of the scroll, landscape format | — | — |
| scroll_bridge.jpg | 7496x1600 | 4.68:1 | P07–P08: the long bridge section, two pages sharing the same image and only moving the viewport | Painting scan | Full-bleed horizontal viewport, with P07 aimed at the whole long bridge and P08's viewport shifted right to the waterside village and fishing boats; title sits in the sky whitespace at the top edge of the image | adaptive | web | Sourced | Public-domain Wikimedia Commons file "Wang Ximeng - A Thousand Li of River (Bridge).jpg": the famous cross-river long bridge section of the painting, a high-resolution landscape scan | — | — |
| scroll_river1_faded.png | 2560x543 | 4.71:1 | P10: the faded scroll band behind the journey timeline | Painting scan | Serves as a low-contrast horizontal base band across the lower half of the page, with the timeline nodes laid over it | adaptive | web | Sourced | Derived from scroll_river1.jpg; treatment=desaturate 0.55 + brightness 1.18 + fit 2560x543; lower the contrast so text stays readable | — | — |
| scroll_end.jpg | 7446x1600 | 4.65:1 | P13: the image field of the resolution page; a paper-text area at the end of the scroll in the same file is also used for the local crops of Cai Jing's inscription on P04 and Puguang's inscription on P11 | Painting scan | Full bleed, with the distant mountains and whitespace at the right end of the scroll carrying the invitation line, and a deep blue scrim along the lower edge for the caption | adaptive | web | Sourced | Public-domain Wikimedia Commons file "Wang Ximeng - A Thousand Li of River (End).jpg": the distant mountains and open water at the end of the scroll, landscape format | — | — |
| obj_azurite.png | 524x396 | 1.32:1 | P06: the mineral source of azurite | Illustration | On the same page as the table, serving as a physical anchor beside the "azurite" row | no-crop | slice | Generated | Derived from sheet_objects.png; treatment=slice; | none | local |
| obj_malachite.png | 522x368 | 1.42:1 | P06: the mineral source of malachite | Illustration | On the same page as the table, serving as a physical anchor beside the "malachite" row | no-crop | slice | Generated | Derived from sheet_objects.png; treatment=slice; | none | local |
| obj_ochre.png | 499x391 | 1.28:1 | P06: ochre | Illustration | On the same page as the table, serving as a physical anchor beside the "ochre" row | no-crop | slice | Generated | Derived from sheet_objects.png; treatment=slice; | none | local |
| obj_dish.png | 521x304 | 1.71:1 | P05: the pigment dish beside the boy | Illustration | A supporting small item on the figure page, placed near the "personally taught him the method" step of the sequence | no-crop | slice | Generated | Derived from sheet_objects.png; treatment=slice; | none | local |
| obj_brush.png | 512x567 | 1:1.11 | P05: the brush | Illustration | The closing-code object at the end of the sequence, "and thus he presented this painting" | no-crop | slice | Generated | Derived from sheet_objects.png; treatment=slice; | none | local |
| obj_seal.png | 286x529 | 1:1.85 | P04/P09/P10/P11: the recurring cinnabar seal | Illustration | An asymmetrical counterweight for the page and the motif of "the name", keeping its identity while changing position and size across the four pages | no-crop | slice | Generated | Derived from sheet_objects.png; treatment=slice; | none | local |
| obj_scroll.png | 589x354 | 1.66:1 | P02/P12: the rolled silk scroll | Illustration | The object for "opening/closing", at one end of the thin band on P02 and between the stage and the scroll on P12 | no-crop | slice | Generated | Derived from sheet_objects.png; treatment=slice; | none | local |
| obj_pine.png | 523x551 | 1:1.05 | P14: a quiet decoration on the sources page | Illustration | Placed in an empty diagonal corner of the source list, small and restrained | no-crop | slice | Generated | Derived from sheet_objects.png; treatment=slice; | none | local |
| fig_painter_desk.png | 961x1130 | 1:1.18 | P05: the boy painting at his desk | Illustration | The page's dominant figure, occupying the left or lower half, with the sequence text laid out around it | no-crop | slice | Generated | Derived from sheet_figures.png; treatment=slice; | none | local |
| fig_painter_scroll.png | 711x1152 | 1:1.62 | P09: the boy seen from behind, unrolling the scroll | Illustration | The only figurative element on the turning-point page, set opposite a single sentence and a seal | no-crop | slice | Generated | Derived from sheet_figures.png; treatment=slice; | none | local |
| fig_visitor.png | 409x1136 | 1:2.78 | P12: a contemporary viewer in front of the display case | Illustration | Placed alongside the "Only This Green" numbers, representing the people who see the painting today | no-crop | slice | Generated | Derived from sheet_figures.png; treatment=slice; | none | local |
| word_qianli.png | 3584x799 | 4.49:1 | P01: the cover lettering display layer | Lettering | Serves as the display layer of the cover laid over the whitespace above the image; the native title and subtitle exist independently, keeping them searchable and editable | no-crop | slice | Generated | Derived from sheet_lettering.png; treatment=slice; | embedded | hero_page |

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Filename**: match each SVG filename under `notes/`
- **Content**: Write the narration based on each page's final SVG; transcribe research facts and quotations verbatim, and do not add facts that are not in sources; each page carries over naturally from the previous one
- **Total duration**: about 15 minutes
- **Notes style**: conversational—like telling a story in a lowered voice in front of a display case
- **Presentation purpose**: First let people "see" the painting, then explain clearly the boy's half-year of painting and its nine-hundred-year journey, and finally land on the invitation "go see it the next time it opens, and look slowly"
