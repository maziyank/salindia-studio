<!-- ppt-master-schema: design-spec/v1 -->
# What Is a PPT - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | What Is a PPT |
| Canvas Format | PPT 16:9 (1280×720) |
| Page Count | 17 |
| Target Audience | Knowledge workers, students, and office professionals who need to create or review presentations — they know how to use PowerPoint, but mostly treat a PPT as just "making a few slides" and lack a systematic understanding of the essence of this medium |
| Communication Intent | Systematically explain "what a PPT really is": it is at once a communication medium, an editable document, a delivery vehicle, and a native file structure; explain why people make presentations, when PowerPoint should and should not be used, what a good PPT is, and correct the common misconception that "a PPT = a few pretty pages of images" |
| Desired Audience Outcome | After watching, the audience can distinguish the several meanings of "PPT," understand the PowerPoint native object model, judge whether a task is really suited to a presentation, and ask the right key questions before making their next PPT |
| Core Message / Ask / Action | A PPT is not a stack of static pages, but a communication product that is ordered, modular, editable, and in continuous circulation — first figure out what task the audience needs to accomplish, and only then does the tool serve the communication |
| Delivery Context | Suitable both as a narrated explanatory presentation (with a presenter) and for independent reading; about 15-20 minutes per session |
| Artifact Afterlife | Reused long-term as reference material for understanding the essence of PPT, as training handouts, and as introductory reading for teams |
| Reading Mode | balanced |
| Content Strategy | balanced default: on the premise of staying faithful to all the facts and relationships in the source document, restructure the ten sections into a three-act narrative of "deconstruct → reconstruct → method"; it may reorganize, distill, and add transitions, but must not introduce new facts beyond the source material |
| Design Style | Custom "blueprint × editorial": built on the editorial magazine grid and hierarchy, with pages discussing structure/object models layered with blueprint schematic linework and annotation vocabulary; ink blue on warm-paper light ground, with red as the single accent |
| Formula Policy | text-only |
| AI Image Acquisition Path | auto |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Created Date | 2026-07-24 |

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | PPT 16:9 |
| Dimensions | 1280 × 720 |
| viewBox | `0 0 1280 720` |
| Margins | 40px safe margin on all sides |
| Content Area | 1200 × 640 (safe area, starting at 40,40) |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Visual style**: custom
- **Theme**: technical editorial — the core metaphor that "a PPT is a structured native package" runs through the layout: the body area is a clear magazine grid, and the structure area is a refined engineering blueprint schematic
- **Tone**: clear, rational, credible, with an engineering feel that is not cold; the restrained editorial red marks only structure and emphasis
- **Mode References**: instructional, pyramid
- **Mode Behavior**: a three-act structure. Act One, "deconstruct," first dismantles the multiple meanings conflated under "PPT" and creates cognitive tension (so we have been talking about different things all along); Act Two, "reconstruct," rebuilds layer by layer — from communication medium to object model to template, using instructional's concept breakdown so each page covers only one concept and parallels can be compared; each key page uses pyramid's conclusion-first approach, with the title itself as the assertion. Act Three, "method," lands on "the questions to ask every time you make a PPT," turning cognition into an executable method loop.
- **Visual Style References**: editorial, blueprint
- **Visual Style Behavior**: on top of editorial's magazine grid, fine dividers, and strong vertical hierarchy of kicker → title → lead → body, the pages discussing "structure/object models" are layered with blueprint schematic linework and annotation vocabulary — fine monochrome frames, isometric/axonometric schematics, dimension lines, leader arrows, coordinate/designation labels, and a very low-opacity grid background. The body area keeps editorial clarity and whitespace; the structure-diagram area lets the linework breathe on the light ground. A single editorial red serves as the accent, following the engineering-drawing convention of "one highlight color."

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #FFFFFF | Main page base color, magazine white field |
| Secondary background | #F4F1EA | Warm paper secondary ground: sidebars, panels, structure-diagram backing, quote blocks |
| Primary | #1A2B4A | Ink blue: titles, main blueprint linework color, main text structure, borders |
| Accent | #C8102E | Editorial red: single emphasis, key paths, current items, divider emphasis marks |
| Secondary accent | #5E7089 | Secondary blue-gray: kickers, secondary annotations, auxiliary lines, captions |
| Body text | #22262B | Near-black body text, readable for long text |

### AI Image Strategy

- **Image Rendering**: custom
- **Visual**: technical blueprint linework fused with magazine infographics: fine schematic lines + isometric structures + a few solid color blocks and annotations
- **Mood**: clear, rational, with an engineering feel, like a carefully laid-out technical manual
- **Image Rendering Behavior**: with blueprint's schematic linework, grid, and annotations as the skeleton, layered with editorial infographic solid blocks and hierarchical typography; crisp single line weight (perceived as about 1.5px), right angles and precise curves, elements simplified into schematic forms (boxes, connectors, anchor points, designation marks), with an optional very low-opacity (5-8%) grid backing; fine lines, no photographs, no gradient noise, no material shadows. All image colors inherit the presentation palette: ink blue #1A2B4A as the main linework color, editorial red #C8102E as the single highlight, white/warm paper #F4F1EA as the field, and blue-gray #5E7089 for secondary lines. Used to draw abstract concepts as "readable structure diagrams."
- **Image Rendering References**: blueprint, editorial

## IV. Typography System

### Font Plan

| Role | Chinese | English | Fallback tail |
| --- | --- | --- | --- |
| Title | Microsoft YaHei | Arial | sans-serif |
| Body | Microsoft YaHei | Consolas | monospace |

- **Title stack**: `"Microsoft YaHei", Arial, sans-serif`
- **Body stack**: `"Microsoft YaHei", Consolas, monospace`

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 24 |
| Title | 42 |
| Subtitle | 32 |
| Annotation | 18 |
| Footnote | 16 |

## V. Layout Principles

### Page Structure

- **Header area**: top 40-96px zone, with the kicker (small blue-gray text/designation) + the main title (assertion style); an optional fine ink-blue divider or half-width rule line may sit under the title
- **Content area**: magazine grid, preferring asymmetric 2:1 / 3:7 columns with vertical rule lines suspending the content; structure pages let the blueprint schematic serve as the skeleton, with body text/annotations hanging on the leader lines and grid
- **Footer area**: page-number designation at the bottom left (e.g. `P07 / 17`), source line at the right (Footnote, blue-gray); both use the Footnote size

### Spacing Specification

| Element | Current Project |
| --- | --- |
| Safe margin | 40px |
| Content block gap | 24-32px |
| Icon-text gap | 12px |

## VI. Icon Usage Specification

- **Primary bundled library**: tabler-outline
- **Brand-logo library**: none

| Purpose | Icon Path | Page |
| --- | --- | --- |
| Software/application | icons/tabler-outline/app-window.svg | P02 |
| Presentation activity | icons/tabler-outline/presentation.svg | P02, P08 |
| Ordered document/Deck | icons/tabler-outline/stack-2.svg | P02 |
| Slideshow | icons/tabler-outline/player-play.svg | P02 |
| Digital file package | icons/tabler-outline/file-zip.svg | P02, P11 |
| Transformation/intent | icons/tabler-outline/transform.svg | P04 |
| Target outcome | icons/tabler-outline/target.svg | P04, P16 |
| Inform | icons/tabler-outline/info-circle.svg | P05 |
| Explain | icons/tabler-outline/bulb.svg | P05, P08 |
| Persuade | icons/tabler-outline/speakerphone.svg | P05 |
| Decide | icons/tabler-outline/checkbox.svg | P05 |
| Align | icons/tabler-outline/users-group.svg | P05 |
| Teach | icons/tabler-outline/school.svg | P05 |
| Report and accountability | icons/tabler-outline/report.svg | P05 |
| Mobilize | icons/tabler-outline/flag.svg | P05 |
| Archive and handover | icons/tabler-outline/archive.svg | P05 |
| Sequence | icons/tabler-outline/list-numbers.svg | P06 |
| Modularity | icons/tabler-outline/layout-grid.svg | P06 |
| Multimedia combination | icons/tabler-outline/photo.svg | P06 |
| Speaking support | icons/tabler-outline/microphone.svg | P06, P09 |
| Reading support | icons/tabler-outline/book.svg | P06, P09 |
| Editable | icons/tabler-outline/edit.svg | P06, P16 |
| Organize and transport | icons/tabler-outline/transfer.svg | P06 |
| Document/report | icons/tabler-outline/file-text.svg | P07 |
| Spreadsheet | icons/tabler-outline/table.svg | P07 |
| Whiteboard canvas | icons/tabler-outline/layout-board.svg | P07 |
| Video | icons/tabler-outline/movie.svg | P07, P09 |
| Web application | icons/tabler-outline/browser.svg | P07 |
| Mixed scenarios | icons/tabler-outline/arrows-shuffle.svg | P09 |
| Theme | icons/tabler-outline/palette.svg | P11, P12 |
| Slide Master | icons/tabler-outline/template.svg | P11, P12 |
| Slide Layout | icons/tabler-outline/layout.svg | P11, P12 |
| Placeholder | icons/tabler-outline/rectangle.svg | P11 |
| Slide | icons/tabler-outline/square.svg | P11 |
| Notes | icons/tabler-outline/notes.svg | P11 |
| Package relationships | icons/tabler-outline/link.svg | P11 |
| Facts layer | icons/tabler-outline/checklist.svg | P13 |
| Communication layer | icons/tabler-outline/message-2.svg | P13, P16 |
| Narrative layer | icons/tabler-outline/route.svg | P13 |
| Cognition layer | icons/tabler-outline/brain.svg | P13, P14 |
| Visual layer | icons/tabler-outline/eye.svg | P13, P16 |
| Native runtime layer | icons/tabler-outline/settings.svg | P13 |
| Questioning | icons/tabler-outline/help-circle.svg | P16 |
| Audience | icons/tabler-outline/users.svg | P16 |
| Core message | icons/tabler-outline/bulb.svg | P16 |
| Reuse and repetition | icons/tabler-outline/refresh.svg | P16 |

## VII. Visualization Reference List

(No catalog chart references; all visualizations in this presentation are custom structure diagrams and information layouts — see each page's Layout in §IX.)

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Layout pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cover_identities.jpg | 1280×720 | 16:9 | Cover main visual: turning "the multiple identities of PPT" into a conceptual metaphor | AI Illustration | #73 Full-bleed poster image + side title stack | adaptive | ai | Generated | A central presentation page/document object cracking outward and unfolding into multiple isometric schematic panels and wireframes, a metaphor for the same thing being at once software, an activity, a document, a screening, and a file package; blueprint linework + a few solid blocks, with a calm area on the right of the composition for the title | none | hero_page |
| five_meanings.jpg | 960×720 | 4:3 | "The five meanings of PPT" conceptual illustration | AI Illustration | #3 Right-third image + left text body | adaptive | ai | Generated | A "PPT" symbol scattering to the right into five distinct schematic panels (app window, lectern, ordered page stack, play triangle, file package), each in a unified style but a different form, with a blueprint infographic texture | none | local |
| object_model.jpg | 1280×720 | 16:9 | PowerPoint native object model: isometric exploded view of the package structure | AI Illustration | #41 Background image + measurement lines and module tags (engineering overlay) | adaptive | ai | Generated | An isometric exploded-layer schematic of a presentation package: thin planes of Theme, Slide Master, Slide Layout, and Slide stacked in staggered layers from top to bottom, connected layer to layer by leader lines; pure blueprint linework, isometric projection, a very low-opacity grid base, one spot of editorial red highlighting the current layer, without any text | none | hero_page |
| quality_layers.jpg | 720×900 | 4:5 | The six-layer quality section of "what makes a good PPT" | AI Illustration | #3 Right-third image + left text body | adaptive | ai | Generated | A vertically layered section/stack schematic: six thin layers narrowing in turn from bottom to top (facts → communication → narrative → cognition → visual → native runtime), like an engineering section drawing, blueprint linework + one fine solid block per layer, without text | none | local |
| ppt_is_not.jpg | 800×800 | 1:1 | The contrasting concept diagram of "what a PPT is not" | AI Illustration | #2 Left-third image + right text body | adaptive | ai | Generated | Contrasting schematic: on the left, a stack of decorative, disconnected flat pages is negated by a diagonal editorial red line; on the right, the same content is organized into a structured package connected by leader lines, forming a contrast of "flat images vs. a structured product," in a blueprint linework style, without text | none | local |

## X. Speaker Notes Requirements

- **Filename**: same as each SVG file, placed under `notes/` (e.g. `01_cover.svg` → `notes/01_cover.md`)
- **Content**: explanatory and patiently instructive in tone (instructional base + pyramid, giving the conclusion sentence first on each page); first give the page's assertion, then add 2-3 supporting points and a transition; faithful to the source document's facts and no new facts from outside the source; external sources (Microsoft, ECMA-376, Yates & Orlikowski, Mayer, Bartsch & Cobern, Kosslyn, etc.) are named in the notes
- **Total duration**: about 15-20 minutes
- **Notes style**: conversational
- **Presentation purpose**: instruct (explain concepts) as the main purpose, together with inform and report (clarify misconceptions, provide methods)
