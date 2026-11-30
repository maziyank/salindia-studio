<!-- ppt-master-schema: design-spec/v1 -->
# first_aid_kit_zh_xhs_20260917 - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | first_aid_kit_zh_xhs_20260917 |
| Canvas Format | Xiaohongshu (RED) 1242×1660, 3:4 portrait |
| Page Count | 9 |
| Primary Language | zh-CN |
| Target Audience | Ordinary mainland-China households reading Xiaohongshu (non-medical), often families with children or elderly members who want to equip a first-aid kit in one go |
| Communication Intent | First let readers grasp the "four complete categories" skeleton and equip accordingly, then have them clear out old medicines they should not keep, and finally teach the two most common on-site procedures; education and mobilization carry equal weight, with mobilization first |
| Desired Audience Outcome | Readers can equip a kit from the list, clear out red/purple mercurochrome-type antiseptics and expired medicines, give the kit a fixed location and a 3-month check point, and handle cuts or burns by procedure rather than folk remedies |
| Core Message / Ask / Action | A first-aid kit is not stockpiling medicine: it is "bleeding control and dressing + disinfection + common medicines + tools" all four complete, kept in a fixed place, and checked every 3 months; clear out red/purple antiseptics and expired medicines today |
| Delivery Context | Primarily self-reading on mobile through a Xiaohongshu image carousel, with no speaker, so each card must make sense even when shared on its own; secondarily a projected talk for a community first-aid class |
| Artifact Afterlife | The master checklist that readers long-press to save; reusable material for community classes |
| Reading Mode | text |
| Content Strategy | Freely reorganize the research material into a carousel narrative, with page order and titles determined by the communication goal; but all medical statements carry a source and year, and when domestic and international positions conflict, take the domestic official position and note the disputed items on the page |
| Design Style | Handbook First-Aid Class (custom mode + custom visual style, warm rice-paper hand-drawn notebook) |
| AI Image Acquisition Path | auto |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — user's exact words: "I'll also use the PPT for community talks"; enabled per the latest explicit user intent upon delegated confirmation |
| Custom Animations | enabled — user's exact words: "there should be animations"; enabled per the latest explicit user intent upon delegated confirmation, covering per-page object animations plus Morph transitions between adjacent pages |
| Narration Audio | disabled — the user did not mention narration; workflow default adopted upon delegated confirmation |
| Created Date | 2026-09-17 |

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | Xiaohongshu |
| Dimensions | 1242 × 1660 |
| viewBox | `0 0 1242 1660` |
| Margins | 88 px on all four sides; an additional 104-px source strip at the bottom |
| Content Area | x 88–1154 (width 1066), y 88–1468 (height 1380); the source strip occupies y 1468–1572 |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Mode References**: instructional
- **Mode Behavior**: Advance in the learning order of "skeleton first, then each category, then error correction, then application, and finally two on-site procedures plus one master table"; page titles say what the page teaches rather than stating a thesis; the four categories at the same level unfold side by side in the same shape and at the same depth so readers can map them mentally; every handling step gives the action first, then the parameters, then a "what not to do" note, and the note always hangs beside the step it explains rather than becoming its own paragraph.
- **Visual style**: custom
- **Visual Style References**: sketch-notes, editorial
- **Visual Style Behavior**: sketch-notes supplies the main texture—warm rice-paper ground, black-ink outlines with a slight hand tremor, soft color blocks slightly overflowing their edges, sparse hand-drawn ornaments and wavy arrows, fully flat with no shadows; editorial supplies the vertical hierarchy a portrait format needs—a kicker, hairline dividers, a vertical rule running down the page that content hangs on, oversized numerals or numbers as page anchors, and uneven asymmetric columns. The division of labor: shapes and texture belong to hand drawing, order and hierarchy belong to editorial layout, so the notebook feel never degrades into a messy doodle board.
- **Theme**: An open family first-aid notebook—each page like a handwritten note on warm rice paper, held together across nine pages by a vertical rule running down the left and a consistent set of hand-drawn rounded cards; the cross-page motif is the "first-aid box opening and closing": the cover is a closed box, P02 opens into four cells, P07/P08 become the same hand-drawn step chain, and P09 gathers into one savable master table.
- **Tone**: Reliable, restrained, not frightening; like a patient community nurse writing it out for you line by line on paper

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #FBF6EC | Main warm rice-paper ground, consistent across all nine pages |
| Secondary background | #F2E8D5 | Zone color blocks, alternating table rows, secondary card grounds |
| Primary | #1F6F5C | Ink green: page titles, vertical rule, main icons, and positive structural color |
| Accent | #D94F3D | First-aid red, used only for oversized heading type, cross/warning graphics, and highlight marks—never as body color |
| Secondary accent | #E8A33D | Warm orange: reminder notes, check intervals, time parameters |
| Body text | #2B2A26 | Ink black body copy and hand-drawn outline strokes |
| Secondary text | #6B6558 | Captions, sources, page-number indicators |
| Divider | #D9CDB8 | Hairlines, table rules, card edges |

Additionally locked semantic-neutral layers and polarity roles: `surface` #FFFDF7 (card paper), `block-shade` #EFE3CC (low-saturation ground for hand-drawn color blocks), `positive` #3F8F5B (keep / correct practice), `warning` #E8A33D (precautions), `negative` #C0392B (clear out / prohibited practice). Accent and negative contrast against the paper ground at roughly 3.8:1, so they are used only for type and graphics at 56 px and above; body copy and notes always use body text or secondary text.

### AI Image Strategy

- **Image Rendering**: custom
- **Image Rendering References**: sketch-notes
- **Visual**: Black-ink hand-drawn line art on warm rice paper, with lines bearing a slight hand tremor and even weight; color blocks are low-saturation soft flat fills derived from ink green, warm orange, and first-aid red, slightly overflowing their outlines for the offset look of hand coloring; objects are simplified to just recognizable, no anatomical-level detail; ample white space, with no shadows, gradients, or highlights.
- **Mood**: Gentle and reliable, like a hand-drawn explainer poster on a community clinic wall, or a diagram a teacher sketched for you in a teaching notebook
- **Image Rendering Behavior**: Hand-drawn teaching-notebook style—black-ink outlines with a slight hand tremor, color blocks derived from the deck's three roles of ink green, warm orange, and first-aid red as low-saturation soft flat fills slightly overflowing their outlines, and 8–12% paper grain on the surface; depth is entirely flat, with no shadows or gradients; occasional very small hand-drawn ornaments (short strokes, dots) add warmth. All nine images share the same stroke width and the same coloring offset, which guarantees consistency.

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Sans-serif / heavy, like a whiteboard title written in marker on paper | SimHei | Arial Black | sans-serif |
| Body | Sans-serif / humanist and clear, comfortable for long mobile reading | Microsoft YaHei | Arial | sans-serif |
| Display | Sans-serif / ultra-bold, for the cover title | SimHei | Arial Black | sans-serif |
| Hero number | Sans-serif / ultra-bold, for page hero numbers (3 months, 20 minutes) | SimHei | Arial Black | sans-serif |
| Annotation | Sans-serif / clear small type, same family as body to keep a third font flavor off the notebook pages | Microsoft YaHei | Arial | sans-serif |
| Footnote | Sans-serif / clear small type, carrying the source strip and page-order indicators | Microsoft YaHei | Arial | sans-serif |

- **Title stack**: SimHei, Arial Black, sans-serif
- **Body stack**: Microsoft YaHei, Arial, sans-serif
- **Display stack**: SimHei, Arial Black, sans-serif
- **Hero number stack**: SimHei, Arial Black, sans-serif
- **Annotation stack**: Microsoft YaHei, Arial, sans-serif
- **Footnote stack**: Microsoft YaHei, Arial, sans-serif
- **Role rationale**: Display shares a family with Title but stands alone as an anchor, since the 128-px cover title and 96-px hero numbers recur across nine pages and cannot rely on the Executor's ±2-px band; Annotation / Footnote share the Body family and differ only by size role, declared separately so the source strip, notes, and page-order indicators keep the same size across nine pages.

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 44 |
| Title | 80 |
| Subtitle | 56 |
| Annotation | 32 |
| Display (cover title) | 128 |
| Hero number | 96 |
| Lead | 52 |
| Kicker | 36 |
| Step number | 48 |
| Table cell | 36 |
| Footnote | 26 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: Portrait reading top to bottom—kicker → page title → one core judgment → block content → bottom source strip; each page gets only one visual protagonist (an illustration, a hero number, a step chain, or a table), with everything else receding into support.
- **Composition tendency**: Vertical stacking first, horizontal splits at most in halves; a vertical rule (ink-green hairline with nodes) running down the full left side carries the continuity of "this is the same notebook"; category content uses uneven top/bottom band zones rather than a uniform card grid; every page has at least one place where content breaks its zone boundary (an illustration crossing a line, a numeral escaping its box) to break the grid feel.
- **Cross-page continuity**: The vertical rule, kicker position, bottom source strip, and page-order indicators stay the same across nine pages; illustration style, stroke width, and coloring offset stay the same; card rounding and color-block usage stay the same. What varies is the zoning rhythm, the protagonist type, and the dominant block color.
- **Spacing posture**: variable by page rhythm—generous whitespace on anchor pages (P01/P02/P09), tighter block gaps on dense pages (P03–P08) while line spacing stays unchanged
- **Spacing anchors**: page margin 88px · block gap 48px · column gutter 40px · corner radius 28px · body leading 72px

## VI. Icon Usage Specification

- **Primary bundled library**: tabler-outline
- **Stroke Width**: 2

| Icon Path | Suitable Scenarios |
| --- | --- |
| tabler-outline/first-aid-kit | First-aid kit itself; identity mark for the overview, cover, and master table |
| tabler-outline/bandage | Bleeding-control and dressing category; band-aid and dressing items |
| tabler-outline/vaccine-bottle | Disinfection category; bottled items such as iodophor and saline |
| tabler-outline/pills | Common-medicines category; medicine items grouped by purpose |
| tabler-outline/thermometer | Thermometer in the tools category; vital-sign measurement |
| tabler-outline/scissors | Round-tipped scissors in the tools category; cutting clothing stuck to skin |
| tabler-outline/droplet | Rinsing, saline, and running-water actions |
| tabler-outline/flame | Burn theme marker |
| tabler-outline/alert-triangle | Precautions, disputed items, judgments that require medical care |
| tabler-outline/trash | Clearing out; expired-medicine disposal |
| tabler-outline/calendar-repeat | Self-check every 3 months; annual full review |
| tabler-outline/clock-hour-3 | Time parameters (rinse duration, soak duration, tourniquet time limit) |
| tabler-outline/phone-call | Dialing 120; emergency contact numbers |
| tabler-outline/ban | Prohibited practices (red/purple antiseptics, ice packs, popping blisters) |
| tabler-outline/hand-stop | Direct-pressure bleeding control; the pressing-with-palm action |
| tabler-outline/mask | Surgical masks; protection before assisting |
| tabler-outline/shield-check | Protection in place; confirmation of correct practice |
| tabler-outline/cut | Cut theme marker |
| tabler-outline/tools | Master marker for the tools category |
| tabler-outline/bottle | Liquid items (alcohol, iodine tincture, hydrogen peroxide) and old medicine bottles to clear out |
| tabler-outline/stethoscope | Medical care; professional treatment |
| tabler-outline/medical-cross | First-aid identity mark; master-table page header |
| tabler-outline/snowflake | Do not use ice packs; cold-temperature contraindications |
| tabler-outline/bath | Storage contraindication: not in the bathroom |
| tabler-outline/clipboard-list | Five check steps; checklists and records |
| tabler-outline/home | Storage location; household settings |
| tabler-outline/bulb | Flashlight; tips and fun facts |
| tabler-outline/emergency-bed | Transport to hospital; judgments that require medical care |
| tabler-outline/circle-number-1 | Procedure step number |
| tabler-outline/circle-number-2 | Procedure step number |
| tabler-outline/circle-number-3 | Procedure step number |
| tabler-outline/circle-number-4 | Procedure step number |
| tabler-outline/circle-number-5 | Procedure step number |
| tabler-outline/arrow-narrow-right | Direction of advance between steps |

## VII. Visualization Reference List

| Page | Family | Template | Usage |
| --- | --- | --- | --- |
| P09 | table | record_table | List the four required categories and the two "clear out" rules item by item as a long-press-savable master table: one item per row, with columns for category / item / key points |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cover_kit.jpg | 1792×2400 | 3:4 | Cover key visual: an open household first-aid kit | Illustration | Full-bleed portrait background; the top third is left blank so the title and hook line sit on the paper, with objects concentrated in the lower two-thirds | adaptive | ai | Generated | Overhead view of an open fabric household first-aid kit with contents spread outward: gauze rolls, bandages, a band-aid box, a small iodophor bottle, cotton swabs, round-tipped scissors, tweezers, a thermometer, and disposable gloves. Portrait composition; the top third is blank warm rice paper, objects spread in a radial fan across the lower two-thirds, with the visual focus on the kit itself in the center | none | hero_page |
| kit_bandage.jpg | 715×688 | 1.04:1 | Bleeding-control and dressing category image | Illustrated icon | Icon to the left of the category heading, lined up with the other three cells on the same page at the same size | no-crop | slice | Generated | Derived from illus_sheet_a.png; cell=1 | none | local |
| kit_antiseptic.jpg | 685×682 | 1.00:1 | Disinfection category image | Illustrated icon | Icon to the left of the category heading, lined up with the other three cells on the same page at the same size | no-crop | slice | Generated | Derived from illus_sheet_a.png; cell=2 | none | local |
| kit_medicine.jpg | 757×656 | 1.15:1 | Common-medicines category image | Illustrated icon | Icon to the left of the category heading, lined up with the other three cells on the same page at the same size | no-crop | slice | Generated | Derived from illus_sheet_a.png; cell=3 | none | local |
| kit_tools.jpg | 819×726 | 1.13:1 | Tools category image | Illustrated icon | Icon to the left of the category heading, lined up with the other three cells on the same page at the same size | no-crop | slice | Generated | Derived from illus_sheet_a.png; cell=4 | none | local |
| no_old_drugs.jpg | 804×772 | 1.04:1 | Old medicine bottles and a broken blister pack that should be "cleared out" | Illustrated icon | Placed inside the prohibited block, overlapping the hand-drawn prohibition symbol | no-crop | slice | Generated | Derived from illus_sheet_b.png; cell=1 | none | local |
| kit_storage.jpg | 870×817 | 1.06:1 | Storage illustration: a first-aid kit in a drawer cabinet | Illustrated icon | Icon to the right of the storage block, side by side with the location items on the left | no-crop | slice | Generated | Derived from illus_sheet_b.png; cell=2 | none | local |
| cut_press.jpg | 860×837 | 1.03:1 | Illustration of direct-pressure bleeding control | Illustrated icon | Placed beside the step node of the "press" step, level with its number | no-crop | slice | Generated | Derived from illus_sheet_b.png; cell=3 | none | local |
| burn_water.jpg | 857×805 | 1.06:1 | Illustration of rinsing a burn under running tap water | Illustrated icon | Placed beside the step node of the "flush" step, level with its number | no-crop | slice | Generated | Derived from illus_sheet_b.png; cell=4 | none | local |

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Content**: Each page's notes walk through the final SVG's visible groups block by block, aimed at an on-site speaker for a community first-aid class; use the patient instructional tone, first stating what problem the page solves, then covering each block in the page's semantic order, and adding source details that would not fit on the page (publishing body and year) and differences in official guidance (e.g. 3 months in China vs 1 year for the American Red Cross; 15~30 minutes in China vs 20 minutes for NHS/ANZCOR); cite only facts already in `sources/first_aid_kit_zh_research.facts.json`, introduce no new external claims, and give no dosage advice
- **Total duration**: about 12–15 minutes (9 pages, 80–110 seconds each)
- **Notes style**: conversational (patient explanation, aimed at a non-medical audience)
- **Presentation purpose**: First let readers grasp the "four complete categories" skeleton and equip accordingly, then have them clear out old medicines they should not keep, and finally teach the two on-site procedures for cuts and burns
