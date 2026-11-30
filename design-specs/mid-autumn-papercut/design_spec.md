<!-- ppt-master-schema: design-spec/v1 -->
# mid_autumn_papercut_default - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | mid_autumn_papercut_default_ppt169_20260902 |
| Canvas Format | PPT 16:9 (1280×720) |
| Page Count | 16 |
| Primary Language | zh-CN |
| Target Audience | Ordinary Chinese readers and listeners with lived experience of the Mid-Autumn Festival but no systematic historical knowledge; they know Chang'e, mooncakes, and reunion, but don't know which layer of text each of these claims comes from |
| Communication Intent | First use one verifiable material clue (the migration of the word "mooncake") to turn Mid-Autumn from habit into history; then explain which generation added each familiar image; finally return to today's holiday and numbers, so listeners see they stand at the end of this line |
| Desired Audience Outcome | Listeners can name the three key moments in Mid-Autumn's evolution from ritual to festival (Rites of Zhou—Tang poetry—Northern Song fixation), can explain that the word "mooncake" predates "giving mooncakes at Mid-Autumn," can point out that Chang'e turning into a toad does not come from the Huainanzi, and are willing to retell one of these to someone this Mid-Autumn |
| Core Message / Ask / Action | Mid-Autumn was never always thus: every layer of it—rite, poem, cake, legend, lanterns, listings, holiday—has a traceable date of addition; knowing these dates makes tonight's moon look better |
| Delivery Context | Primary: an offline cultural talk before Mid-Autumn 2026, with a speaker, about 25 minutes; secondary: circulated afterward in communities as independently readable illustrated material |
| Artifact Afterlife | Kept and forwarded as reusable cultural popularization material; each cited historical fact can be traced back to a fact number in sources/ |
| Reading Mode | balanced |
| Content Strategy | Free reconstruction: the source material is a list of facts organized by research gaps, not a page structure; re-sequence it along a narrative arc and add transitions and turns, but every externally verifiable assertion may only come from recorded facts, with no extrapolation |
| Design Style | Moon Rising Over the Eastern Hills — night paper-cut narrative (custom narrative + custom paper-cut) |
| AI Image Acquisition Path | auto |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — explicit user instruction (client brief: "Speaker notes on") |
| Custom Animations | enabled — latest explicit user instruction (client change: this deck serves as a gallery example and needs per-object custom animation, not just page transitions; object-level choreography is completed in the customize-animations stage) |
| Narration Audio | disabled — explicit user instruction (client brief: "narration off") |
| Created Date | 2026-09-02 |

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | PPT 16:9 |
| Dimensions | 1280 × 720 |
| viewBox | `0 0 1280 720` |
| Margins | 56 top/bottom, 72 left/right |
| Content Area | x 72–1208, y 56–664 |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Mode References**: narrative
- **Mode Behavior**: narrative's situation → tension → resolution runs through the whole deck, cut into four acts for this subject: Act One lays out the "familiar but unexplainable" situation; Act Two makes the first turn with "the word 'mooncake' predates giving mooncakes"; Act Three makes the second turn with "the toad transformation is not in the Huainanzi" (turning the audience's existing knowledge itself into the conflict); Act Four returns to the present with listings, holidays, and numbers, closing the mood with a Su Shi ci poem. Page titles are written as sentences advancing the arc, not labels; chapter pages only carry the act change, not the argument.
- **Visual style**: custom
- **Visual Style References**: paper-cut
- **Visual Style Behavior**: Fully adopts paper-cut's layered cut-paper system—forms defined by slightly irregular cut edges with no strokes, each color value one sheet of paper, 8–12% soft shadow falling between layers, paper surface with fine grain; composition uses three geometries: "a large cut circle (the moon) anchoring the frame," "a die-cut window revealing the layer beneath," and "stacked wave-paper layers building up from the bottom." The only customization replaces paper-cut's usual warm-white tabletop with a deep indigo night field: the bottom sheet is night, and the upper sheets are moonlight gold, cinnabar red, and rice white, so the layering reads through luminance rather than warmth. Card grids are prohibitively replaced by "free stacking of paper scraps": content blocks sit on cut paper scraps, which may bleed, rotate slightly, and overlap one another.
- **Theme**: The moon rising from the sea, waxing all the way — one paper-cut moon is kept as a continuous state throughout the deck, from a thin sliver at the cover's lower right, changing phase, size, and position page by page through the acts, to rising to the center of the frame as the largest full moon on the final page; three paper-cut components—cloud band, osmanthus sprig, and distant mountain ridge—are reused across pages to build the registered depth of foreground/midground/background layers
- **Tone**: Calm, full of night air, tactile; not festive-ized, not a greeting card

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #131A33 | Night-scene ground sheet, the deck's page background color |
| Secondary background | #1E2748 | Indigo paper scraps one layer up, carrying content blocks and tables |
| Primary | #E8B04B | Moonlight gold — dominant foreground paper layer, page titles, key numbers, the moon itself |
| Accent | #D4453A | Cinnabar red — small accent scraps cut from the top layer, seal-style marks, turning-point annotations (not for body text) |
| Secondary accent | #7FA8C9 | Moonlit teal — notes, hairlines, secondary cues, water surface and distant mountains |
| Body text | #F2ECE0 | Rice-white xuan-paper color, body text and quotations |
| Secondary text | #B9C2D8 | Captions, figure notes, source labels |
| Divider | #33406B | Dividers, paper seams, table column lines |
| Surface | #26305A | A further raised paper face, used for table headers, quote blocks, and other layers that need to be distinguished from secondary background |
| Scrim | #0C1026 | Darkening layer over full-frame images, keeping text on images readable |
| Block shade | #0E1329 | Paper-layer soft shadow color, one step darker than the ground sheet |

### AI Image Strategy

- **Image Rendering**: custom
- **Image Rendering References**: paper-cut
- **Visual**: Layered paper-cut craft — forms defined by slightly hand-irregular cut boundaries, with no strokes at all; each color is a separate sheet of paper, with 8–12% soft shadow between layers producing real thickness; paper surface has 10–15% opacity paper-fiber grain; shapes are simplified into recognizable paper cuts rather than illustrations. All elements are built on the night-indigo ground sheet from four sheets: moonlight gold, cinnabar red, rice white, and moonlit teal
- **Mood**: Handmade lantern paper at night — warmth comes from the texture of the paper rather than color temperature; like folk paper-cut window flowers backlit, quiet, tactile, with a hint of ceremony
- **Image Rendering Behavior**: Fully inherits the paper-cut preset's line quality, texture, depth, and material (cut edges, paper grain, layered soft shadows, cardstock material), changing only its default warm-white ground sheet to this deck's deep indigo night field, and specifying that layering contrast be built through luminance differences; figures are always simplified to silhouette level, with no facial detail.

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Kai script / Chinese title lettering with brushstroke character | KaiTi | Georgia | serif |
| Body | Neutral sans / readable on screen and in projection | Microsoft YaHei | Arial | sans-serif |
| Quote | Kai script / classical quotations | KaiTi | Georgia | serif |
| Data | Neutral sans / tables and dense annotations | Microsoft YaHei | Arial | sans-serif |
| Annotation | Neutral sans | Microsoft YaHei | Arial | sans-serif |
| Footnote | Neutral sans | Microsoft YaHei | Arial | sans-serif |
| Hero number | Serif figures / weighty Latin numerals | Georgia | Georgia | serif |

- **Title stack**: KaiTi, Georgia, serif
- **Body stack**: Microsoft YaHei, Arial, sans-serif
- **Quote stack**: KaiTi, Georgia, serif
- **Data stack**: Microsoft YaHei, Arial, sans-serif
- **Annotation stack**: Microsoft YaHei, Arial, sans-serif
- **Footnote stack**: Microsoft YaHei, Arial, sans-serif
- **Hero number stack**: Georgia, serif
- **Role rationale**: `quote` gets its own family because six pages carry classical texts and poetic lines, which need an identifiable quotation layer distinct from the body sans; `hero_number` gets Georgia because Kai numerals are loose at large sizes, and five places in the deck need large numbers (111, 518, Ⅹ-5, 107 million, 300,000 tons).

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 24 |
| Title | 42 |
| Cover title | 72 |
| Chapter title | 52 |
| Subtitle | 30 |
| Lead | 28 |
| Quote | 34 |
| Hero number | 88 |
| Data | 20 |
| Annotation | 18 |
| Footnote | 16 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: Each page starts with a paper-cut object carrying the visual weight (moon, cake, figure, or a full night scene), which then introduces a declarative title, and only last comes the explanatory text; the eye moves from image to text, top-down or right-to-left (following the side where the moon is)
- **Composition tendency**: Content sits on cut paper scraps rather than in a card grid; scraps may bleed, rotate slightly, and overlap; every page has at least one "die-cut window" or "large cut circle" doing the focusing; cutting a page evenly into equal-width, equal-weight columns is forbidden
- **Cross-page continuity**: The moon's phase and position form the deck's only continuous state; three paper-cut components—cloud band, osmanthus sprig, and distant mountain ridge—are reused across pages with changing scale and angle; four paper-cut words (Mid-Autumn / Moon Eve / Mooncake / Reunion) land on the cover and at the three act changes
- **Spacing posture**: Varies with page_rhythm — anchor pages leave large areas of the night-field ground sheet, dense pages let scraps come close while keeping soft shadows between layers visible, breathing pages hold only one main object plus one line
- **Spacing anchors**: page margin 72px; block gap 32px; column gap 40px; corner radius 0px (paper cuts have no rounded corners—edges rely on irregular cut paths); body line height 1.65

## VI. Icon Usage Specification

- **Primary bundled library**: none

| Icon Path | Suitable Scenarios |
| --- | --- |

## VII. Visualization Reference List

| Page | Family | Template | Usage |
| --- | --- | --- | --- |
| P09 | table | comparison_matrix | Five schools as columns and four national-standard attributes as rows, comparing origin, crust craft, texture, and signature varieties across Guangzhou, Suzhou, Beijing, Chaozhou, and Yunnan |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cover_night_field.jpg | 2752×1536 | 18:10 | Cover full-frame night-scene ground sheet (clean full-canvas base layer) | Scene | Full-bleed ground, with the title and paper-cut components overlaid; the base layer holds no subject, the subject is carried by transparent cutouts | no-crop | ai | Generated | A layered paper-cut night sea and far shore: two or three waves of paper at the bottom form the sea surface, a large expanse of empty night above, an open area at the lower right reserved for the crescent, and the upper-left third kept low-density to carry the vertical title | none | hero_page |
| kaifeng_night_market.jpg | 2752×1536 | 18:10 | P05 full-frame scene of the Northern Song Kaifeng Mid-Autumn night market | Scene | Full-page field, bearing text after the darkening layer; a quiet area left in the right third | no-crop | ai | Generated | A layered paper-cut Song-dynasty city night market: silhouettes of tavern terraces, decorated archways, and dense lanterns and human silhouettes stacked in three layers from the bottom up, with the moon position left in the upper right half-veiled by clouds | none | hero_page |
| moon_full.png | 495×500 | 10:10 | Full moon — the endpoint of the continuous state | Illustration element | A large cut circle anchoring the frame, which text may overlap or bleed over | no-crop | slice | Generated | Cut from sheet_moon.png row 1 cell 1 | none | local |
| moon_gibbous.png | 490×492 | 10:10 | Waxing gibbous moon — the state at act changes | Illustration element | A small cut circle placed at a page corner, changing position with each act | no-crop | slice | Generated | Cut from sheet_moon.png row 1 cell 2 | none | local |
| moon_half.png | 254×500 | 10:20 | First-quarter moon — used as a die-cut window | Illustration element | A cut circular window revealing the layer beneath and the text | no-crop | slice | Generated | Cut from sheet_moon.png row 1 cell 3 | none | local |
| moon_crescent.png | 426×508 | 16:19 | Thin crescent — the starting point of the continuous state | Illustration element | Low at the cover's lower right, small and off-center, leaving room to rise | no-crop | slice | Generated | Cut from sheet_moon.png row 2 cell 1 | none | local |
| moon_veiled.png | 653×464 | 24:17 | Moon half-veiled by clouds | Illustration element | Overlaps the cloud band, serving as the breathing space in the night-market page's upper right | no-crop | slice | Generated | Cut from sheet_moon.png row 2 cell 2 | none | local |
| moon_reflection.png | 490×490 | 1:1 | Moon reflection on the water | Illustration element | Placed at the page's lower edge and half-covered by wave paper, hinting at boating and sleepless gazing | no-crop | slice | Generated | Cut from sheet_moon.png row 2 cell 3 | none | local |
| cloud_band.png | 647×275 | 14:6 | Auspicious cloud band — midground paper layer | Illustration element | Sweeps horizontally across the page, sitting between the moon and the text to establish the midground | no-crop | slice | Generated | Cut from sheet_moon.png row 3 cell 1 | none | local |
| osmanthus_sprig.png | 483×500 | 23:24 | Osmanthus sprig — corner component | Illustration element | Angles out from a page corner, may bleed, changes angle and scale across pages | no-crop | slice | Generated | Cut from sheet_moon.png row 3 cell 2 | none | local |
| mountain_ridge.png | 621×191 | 13:4 | Distant mountain ridge — background paper layer | Illustration element | The bottom-most paper-cut layer hugging the page's lower edge, establishing the horizon | no-crop | slice | Generated | Cut from sheet_moon.png row 3 cell 3 | none | local |
| change_e.png | 755×633 | 19:16 | Chang'e flying to the moon, in silhouette | Illustration element | The main figure, which the title may overlap, forming the foreground layer | no-crop | slice | Generated | Cut from sheet_legend.png row 1 cell 1 | none | local |
| wu_gang.png | 393×706 | 10:18 | Wu Gang felling the osmanthus tree, in silhouette | Illustration element | Placed as a pair with the tree, expressing the "no sooner cut than healed" cycle | no-crop | slice | Generated | Cut from sheet_legend.png row 1 cell 2 | none | local |
| osmanthus_tree.png | 704×623 | 17:15 | The osmanthus tree on the moon | Illustration element | On the same page as Wu Gang, as the object that is cut and regrows | no-crop | slice | Generated | Cut from sheet_legend.png row 1 cell 3 | none | local |
| jade_rabbit.png | 524×605 | 13:15 | Jade Rabbit pounding the elixir | Illustration element | In a kneeling pose, placed inside or beside the moon disc | no-crop | slice | Generated | Cut from sheet_legend.png row 2 cell 1 | none | local |
| toad.png | 579×481 | 12:10 | Toad | Illustration element | A small piece, juxtaposed with Chang'e to mark the later-added "toad transformation" layer | no-crop | slice | Generated | Cut from sheet_legend.png row 2 cell 2 | none | local |
| elixir_jar.png | 408×508 | 12:15 | Jar of immortality elixir | Illustration element | A small piece, the material evidence at the start of the narrative | no-crop | slice | Generated | Cut from sheet_legend.png row 2 cell 3 | none | local |
| fire_dragon.png | 797×912 | 14:16 | Tai Hang fire dragon dance | Illustration element | The largest piece on the custom page, running diagonally and allowed to bleed | no-crop | slice | Generated | Cut from sheet_custom.png row 1 cell 1 | none | local |
| lantern_tower.png | 624×912 | 13:19 | Pagoda-burning / tile-lamp tower | Illustration element | Grouped with the fire dragon, one size smaller | no-crop | slice | Generated | Cut from sheet_custom.png row 1 cell 2 | none | local |
| lantern_pole.png | 376×932 | 2:5 | Tall lantern poles of the "treeing Mid-Autumn" custom | Illustration element | A vertical component, used to break the horizontal rhythm | no-crop | slice | Generated | Cut from sheet_custom.png row 2 cell 1 | none | local |
| dice_bowl.png | 821×636 | 22:17 | Bobing dice bowl | Illustration element | A small piece seen from above, serving as a semantic cue for the "how to play" section | no-crop | slice | Generated | Cut from sheet_custom.png row 2 cell 2 | none | local |
| rabbit_lord.png | 891×1755 | 10:20 | Lord Rabbit clay figurine | Illustration element | The single protagonist of the listings page, seated frontally | no-crop | slice | Generated | Cut from sheet_figures.png cell 1 | none | local |
| walking_pair.png | 934×1678 | 10:18 | A pair of walkers on the moon-walking stroll | Illustration element | Small-scale human silhouettes, reused across the Lin'an and custom pages | no-crop | slice | Generated | Cut from sheet_figures.png cell 2 | none | local |
| cake_guang.png | 611×635 | 23:24 | Cantonese-style mooncake | Illustrated icon | Row label aligned with the table's first column; never placed in a container | no-crop | slice | Generated | Cut from sheet_mooncake.png row 1 cell 1 | none | local |
| cake_su.png | 629×503 | 10:8 | Suzhou-style mooncake | Illustrated icon | Same as above; also enlarged on P08 as evidence of "Southern Song pastry" | no-crop | slice | Generated | Cut from sheet_mooncake.png row 1 cell 2 | none | local |
| cake_jing.png | 602×592 | 10:10 | Beijing-style mooncake | Illustrated icon | Same as above; also enlarged on P08 as evidence of the "Ming-dynasty gift" | no-crop | slice | Generated | Cut from sheet_mooncake.png row 1 cell 3 | none | local |
| cake_chao.png | 599×604 | 10:10 | Chaozhou-style mooncake | Illustrated icon | Row label aligned with the table's first column | no-crop | slice | Generated | Cut from sheet_mooncake.png row 2 cell 1 | none | local |
| cake_dian.png | 633×504 | 10:8 | Yunnan-style mooncake | Illustrated icon | Row label aligned with the table's first column | no-crop | slice | Generated | Cut from sheet_mooncake.png row 2 cell 2 | none | local |
| cake_mold.png | 678×638 | 17:16 | Wooden mooncake mold | Illustration element | The main object on chapter and transition pages; a large bleed is allowed | no-crop | slice | Generated | Cut from sheet_mooncake.png row 2 cell 3 | none | local |
| letter_zhongqiu.png | 874×615 | 17:12 | Papercut lettering "Mid-Autumn" | Decorative lettering | Cover display layer, kept separate from the native title | no-crop | slice | Generated | Cut from sheet_lettering.png row 1 cell 1; the native title is retained separately | embedded | local |
| letter_yuexi.png | 845×620 | 15:11 | Papercut lettering "Moon Eve" | Decorative lettering | Act marker on the Act I chapter page | no-crop | slice | Generated | Cut from sheet_lettering.png row 1 cell 2; the chapter name also has native text | embedded | local |
| letter_yuebing.png | 871×614 | 17:12 | Papercut lettering "Mooncake" | Decorative lettering | Act marker on the Act II chapter page | no-crop | slice | Generated | Cut from sheet_lettering.png row 2 cell 1; the chapter name also has native text | embedded | local |
| letter_tuanyuan.png | 855×606 | 24:17 | Papercut lettering "Reunion" | Decorative lettering | Closing marker on the final page | no-crop | slice | Generated | Cut from sheet_lettering.png row 2 cell 2; the closing also has native text | embedded | local |
| cover_night_field_dawn.jpg | 1600×893 | 18:10 | Low-energy variant of the same scene for the final page | Derivative | A full-bleed base, one step darker and more golden than the cover, as the same sea that bookends open and close | no-crop | ai | Generated | Derived from cover_night_field.jpg; treatment=duotone+brightness | none | local |
| mooncake_mold_wash.png | 678×638 | 17:16 | Oversized low-contrast pattern behind the table pages | Derivative | An enlarged bleeding background pattern, placed under the table so it never competes with text for contrast | no-crop | ai | Generated | Derived from cake_mold.png; treatment=grayscale+brightness+fit | none | local |
| changee_flight_scrim.png | 755×633 | 19:16 | Far-layer ghost on the Chang'e page | Derivative | A far layer of the same subject: huge and low-contrast, registering depth against the crisp foreground cutout | no-crop | ai | Generated | Derived from change_e.png; treatment=desaturate+brightness | none | local |

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Filename**: match each SVG filename under `notes/`
- **Content**: Anchor each page's notes to the visible state on the page: first pick up the cliffhanger from the previous page, then state clearly the one judgment of this page, and finally raise the question that leads to the next page; classical quotations are paraphrased conversationally rather than read word for word; every externally verifiable number and year uses only the facts already cited on the page—notes must not introduce new external claims
- **Total duration**: about 25 minutes (16 pages, averaging 80–110 seconds each; chapter pages run shorter)
- **Notes style**: conversational — like chatting with the audience rather than reading a report; use rhetorical questions to create suspense, and handle data with colloquial phrasing such as "roughly a third"
- **Presentation purpose**: First use the migration of the word "mooncake" to turn Mid-Autumn from habit into history, then explain when each familiar image first joined in, and finally land back on today's holiday and numbers
