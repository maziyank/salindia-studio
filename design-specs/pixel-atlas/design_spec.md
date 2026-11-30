<!-- ppt-master-schema: design-spec/v1 -->
# pixel_breakfast_atlas_20260903 - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | pixel_breakfast_atlas_20260903 |
| Canvas Format | PPT 16:9 · 1280×720 |
| Page Count | 16 |
| Primary Language | zh-CN |
| Target Audience | General viewers interested in food culture, with no background in the restaurant business or local chronicles; they recognize a few breakfasts but cannot explain each one's region, era, or method |
| Communication Intent | Present representative breakfasts from various regions side by side in the form of an atlas; each entry first gives verifiable region, main ingredients, era, flavor, and how it is eaten, then ends with cross-regional commonalities and two points of contention; no central thesis, no ranking |
| Desired Audience Outcome | Viewers can identify each of the 11 regional breakfasts one by one, name each city and key characteristic, know which numbers are sourced and which have no verifiable source obtained this time, and can repeat the set of commonalities: "carb-dominant, a bowl of hot soup, fresh-made and eaten on the spot" |
| Core Message / Ask / Action | Chinese breakfast is 11 distinct local calling cards; their commonalities lie in carb-based staples, a bowl of hot soup, and fresh-made on-the-spot eating, while their differences lie in ingredients, flavor, and era |
| Delivery Context | Mainly a relaxed popular-science presentation with a live speaker (about 12 minutes); secondarily an atlas-style electronic document for browsing after the event |
| Artifact Afterlife | Included in a public example library as a reusable reference for pixel-style atlas decks; editable native text and tables must be retained |
| Reading Mode | balanced |
| Content Strategy | Balanced: use the facts in the research supplement as the sole content source, reorganized by atlas entry; every number must carry its source year, and any field with no verifiable source obtained this time is shown as NO DATA—no estimation, no filling in |
| Design Style | 8-bit atlas: the briefing's side-by-side, equally weighted skeleton + pixel-art's strict pixel grid and limited palette; large food sprites on a dark tiled floor with HUD stat panels and an atlas progress bar |
| AI Image Acquisition Path | auto |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — the user explicitly requested "speaker notes page by page" |
| Custom Animations | enabled — the user explicitly requested running customize-animations after final QA and re-exporting |
| Narration Audio | disabled — the user did not request narration audio; workflow default |
| Created Date | 2026-09-03 |

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | PPT 16:9 |
| Dimensions | 1280 × 720 |
| viewBox | `0 0 1280 720` |
| Margins | 64px on all sides; the bottom tiled strip occupies y=656..720, body text must not enter it |
| Content Area | x=64..1216, y=64..656 |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Mode References**: briefing
- **Mode Behavior**: Use the briefing's neutral, complete skeleton to make an atlas: page titles are entry names rather than claims; the 11 entry pages share identical shape and weight for comparison and lookup; each page's core message says what this page "displays" rather than what it "proves"; entries are ordered by atlas number No.01–No.11, preceded by a page on how to read it plus commonalities and followed by a controversy page and a comparison table; the whole deck has no conclusion page.
- **Visual style**: custom
- **Visual Style References**: pixel-art
- **Visual Style Behavior**: Strict pixel grid, no anti-aliasing, blocky outlines, no gradients, no filters, no shadows; on a dark night-blue background sits a bottom tiled strip; entry pages frame the content area with HUD corner brackets, divide columns with stepped pixel dividers, and highlight the current entry with an 11-cell atlas progress bar at the bottom; a large food sprite sits firmly on the left of the page with whitespace around it, and depth is conveyed only by palette layering (bright top, dark bottom).
- **Theme**: Atlas (Pokédex)—each page is one archive slot: number, name, city, sprite, HUD stat panel, key points. The recurring motif is "atlas progress bar + HUD corner brackets," advancing slot by slot across the 11 entry pages, reused as a fixed pattern with only the highlighted cell changing.
- **Tone**: Relaxed, restrained, verifiable; the neutral announcer feel of a game console—no sentimentality, no ranking

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | `#1A1C2C` | Deck-wide night-blue background, the dark stage of a pixel game |
| Secondary background | `#2B2F4A` | HUD panels and entry-card backplates |
| Primary | `#EF8A3C` | Main color: primary color of food sprites, entry numbers, filled cells of the progress bar |
| Accent | `#FFCD4D` | Highlight: current progress cell, key values, bright parts of lettering outlines |
| Secondary accent | `#41A6B5` | Cool-direction tags: light flavor/no heat/regional cells |
| Body text | `#F4F0E6` | Warm white body text |
| Secondary text | `#A0A8C0` | Captions, source years, NO DATA |
| Divider | `#4A5578` | Stepped pixel dividers and HUD borders |
| Surface | `#232741` | Raised panel layer (bar grooves inside stat panels) |
| Grid | `#3A4266` | Fine grid lines of the tiled strip and empty bar grooves |
| Outline | `#0F1020` | 1-pixel dark outline (all blocky shapes) |
| Block shade | `#C25A22` | Dark pixels of primary (bright-top, dark-bottom layering) |
| Positive | `#7BD455` | Low level/light flavor of stat bars |
| Negative | `#E4453A` | High level/high heat of stat bars |

### AI Image Strategy

- **Image Rendering**: custom
- **Image Rendering References**: pixel-art
- **Image Rendering Behavior**: Strict 8-bit pixel grid, zero anti-aliasing, completely consistent pixel size; a retro palette limited to within 14 colors; blocky silhouettes with 1-pixel dark outlines (one step darker than the fill color) defining contours; depth conveyed only by bright-top/dark-bottom palette layering, with no gradients, no blur, no drop shadows; orthogonal or slightly top-down view, no perspective vanishing point.
- **Visual**: High-contrast pixel sprites on a dark background—food becomes recognizable iconified entities (bowl rims, noodle textures, and steam blocks are all built from discrete pixel blocks); accessories and HUD elements are small blocky shapes on the same grid
- **Mood**: Nostalgic, restrained, collectible—like a 90s handheld-RPG item atlas page, where items lie quietly in dark slots waiting to be browsed

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Sturdy sans-serif with strong blocky mass, able to hold up the pixel frame | Microsoft YaHei | Microsoft YaHei | None (single specific font name) |
| Body | Neutral, legible sans-serif | Microsoft YaHei | Microsoft YaHei | None (single specific font name) |
| Display | Oversized headings and closing words, used in bold within the same family as Title | Microsoft YaHei | Microsoft YaHei | None (single specific font name) |
| Data | Monospace, machine-readable feel, carrying HUD values and price years | Consolas | Consolas | None (single specific font name) |
| Index | Monospace, machine-readable atlas numbers, large blocky mass | Consolas | Consolas | None (single specific font name) |
| Annotation | Neutral small text | Microsoft YaHei | Microsoft YaHei | None (single specific font name) |
| Footnote | Neutral smallest text, carrying Fact IDs and years | Microsoft YaHei | Microsoft YaHei | None (single specific font name) |

- **Typography upgrade (Reference)**: If the target machine has dot-matrix fonts such as Press Start 2P / VT323 installed, Title and Data can be swapped wholesale for true pixel glyphs; this export does not depend on it, and pixel glyphs are handled by AI lettering
- **Title stack**: Microsoft YaHei
- **Body stack**: Microsoft YaHei
- **Display stack**: Microsoft YaHei
- **Data stack**: Consolas
- **Index stack**: Consolas
- **Annotation stack**: Microsoft YaHei
- **Footnote stack**: Microsoft YaHei
- **Role rationale**: Using Consolas for Data and Index is the only family switch—HUD values, prices, and years are read in alignment page by page, and atlas numbers No.01–No.11 recur across the 11 entry pages and the closing page and must be given a machine-readable feel distinct from the Chinese titles; the two differ in size by a factor of two, so they are listed as two separate anchors. Display shares the same family as Title and gets its own anchor only for the oversized type on cover and closing pages.

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 24 |
| Title | 44 |
| Subtitle | 32 |
| Annotation | 18 |
| Display | 64 |
| Data | 20 |
| Index | 40 |
| Footnote | 16 |
| Lead | 30 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: Entry pages read from the large sprite on the left → number and name at top right → HUD stat panel at middle right → two or three key points at bottom right → progress bar at the bottom for orientation; the eye sweeps across once, with no Z-shaped backtracking
- **Composition tendency**: A two-zone structure, left-heavy and right-light; the left zone holds a single dominant sprite with whitespace around it, and the right zone frames the information stack with HUD corner brackets; cover, commonalities, controversy, table, and closing pages each get their own composition and do not follow the entry template
- **Cross-page continuity**: The bottom tiled strip, HUD corner brackets, and 11-cell atlas progress bar recur on all 11 entry pages, with only the highlighted cell changing; each food sprite is used once and not reused, while accessories and HUD elements are reused across pages at the same scale
- **Spacing posture**: varies—dense on entry pages, breathing on commonalities and controversy pages, anchor on cover and closing pages
- **Spacing anchors**: Page margin 64px; block spacing 32px; column gutter 32px; corner radius 0px (pixel discipline, always right angles); body line height 36px

## VI. Icon Usage Specification

- **Primary bundled library**: none

| Icon Path | Suitable Scenarios |
| --- | --- |

## VII. Visualization Reference List

| Page | Family | Template | Usage |
| --- | --- | --- | --- |
| P15 | table | record_table | Compare all 11 atlas entries row by row: number, name, city, carb staple, flavor tag, era of standardization, verifiable price |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dish_doujiao.png | 1090x1110 | 0.98:1 | No.01 Douzhi with Jiaoquan main sprite | Illustration element | Dominates the left zone, whitespace around, not in a container | no-crop | slice | Generated | Taken from sheet_food_a cell 1 | none | local |
| dish_jianbing.png | 1233x987 | 1.25:1 | No.02 Jianbing Guozi main sprite | Illustration element | Dominates the left zone, whitespace around | no-crop | slice | Generated | Taken from sheet_food_a cell 2 | none | local |
| dish_sidajingang.png | 1254x1212 | 1.03:1 | No.03 Shanghai Four Heavenly Kings main sprite | Illustration element | Dominates the left zone, four items arranged in a group | no-crop | slice | Generated | Taken from sheet_food_a cell 3 | none | local |
| dish_reganmian.png | 1254x1211 | 1.04:1 | No.04 Hot Dry Noodles main sprite | Illustration element | Dominates the left zone, whitespace around | no-crop | slice | Generated | Taken from sheet_food_a cell 4 | none | local |
| dish_changfen.png | 1274x1069 | 1.19:1 | No.05 Guangzhou Rice Noodle Rolls main sprite | Illustration element | Dominates the left zone, paired with a steamer accessory | no-crop | slice | Generated | Taken from sheet_food_a cell 5 | none | local |
| dish_changshafen.png | 1252x1151 | 1.09:1 | No.06 Changsha Rice Noodles main sprite | Illustration element | Dominates the left zone, whitespace around | no-crop | slice | Generated | Taken from sheet_food_a cell 6 | none | local |
| dish_xiaomian.png | 1254x1212 | 1.03:1 | No.07 Chongqing Xiaomian main sprite | Illustration element | Dominates the left zone, with a chili element alongside | no-crop | slice | Generated | Taken from sheet_food_a cell 7 | none | local |
| dish_roujiamo.png | 1233x1029 | 1.2:1 | No.08 Xi'an Roujiamo main sprite | Illustration element | Dominates the left zone, whitespace around | no-crop | slice | Generated | Taken from sheet_food_a cell 8 | none | local |
| dish_niuroumian.png | 1254x1130 | 1.11:1 | No.09 Lanzhou Beef Noodles main sprite | Illustration element | Dominates the left zone, whitespace around | no-crop | slice | Generated | Taken from sheet_food_a cell 9 | none | local |
| dish_xiaoguomixian.png | 1885x1189 | 1.59:1 | No.10 Yunnan Small-Pot Rice Noodles main sprite | Illustration element | Dominates the left zone, paired with a red copper pot accessory | no-crop | slice | Generated | Taken from sheet_food_b cell 1 | none | local |
| dish_kaobaozi.png | 1721x1230 | 1.4:1 | No.11 Xinjiang Roast Buns main sprite | Illustration element | Dominates the left zone, placed alongside milk tea | no-crop | slice | Generated | Taken from sheet_food_b cell 2 | none | local |
| dish_naicha.png | 1640x1353 | 40:33 | No.11 Salted Milk Tea companion sprite | Illustration element | Secondary element placed alongside the roast buns, one size smaller | no-crop | slice | Generated | Taken from sheet_food_b cell 3 | none | local |
| dish_doufunao.png | 1640x1353 | 40:33 | Main sprite for the savory-vs-sweet tofu pudding controversy page | Illustration element | Single piece on the page axis, with condiment labels on either side | no-crop | slice | Generated | Taken from sheet_food_b cell 4 | none | local |
| prop_bowl.png | 598x512 | 1.17:1 | Generic bowl accessory | Illustration element | Small element on the commonalities page, reused across pages at the same scale | no-crop | slice | Generated | Taken from sheet_props cell 1 | none | local |
| prop_chopsticks.png | 647x596 | 1.09:1 | Chopsticks accessory | Illustration element | Small element on the commonalities page, angled, not in a container | no-crop | slice | Generated | Taken from sheet_props cell 2 | none | local |
| prop_steamer.png | 579x630 | 0.92:1 | Steamer accessory | Illustration element | Secondary element on the rice noodle rolls page, abutting the main sprite's edge | no-crop | slice | Generated | Taken from sheet_props cell 3 | none | local |
| prop_cup.png | 427x631 | 0.68:1 | Soy milk paper cup accessory | Illustration element | Secondary element on the Four Heavenly Kings page | no-crop | slice | Generated | Taken from sheet_props cell 4 | none | local |
| prop_copperpot.png | 698x512 | 1.36:1 | Red copper pot accessory | Illustration element | Secondary element on the small-pot rice noodles page | no-crop | slice | Generated | Taken from sheet_props cell 5 | none | local |
| prop_spoon.png | 529x359 | 1.47:1 | Spoon accessory | Illustration element | Secondary element on the controversy page | no-crop | slice | Generated | Taken from sheet_props cell 6 | none | local |
| hud_chili.png | 394x557 | 0.71:1 | Heat-level row icon | Illustrated icon | Small leading icon of a HUD stat panel row, reused at the same size on 11 pages | no-crop | slice | Generated | Taken from sheet_hud cell 1 | none | local |
| hud_coin.png | 536x536 | 1:1 | Price row icon | Illustrated icon | Small leading icon of a HUD stat panel row | no-crop | slice | Generated | Taken from sheet_hud cell 2 | none | local |
| hud_clock.png | 536x537 | 1.0:1 | Era row icon | Illustrated icon | Small leading icon of a HUD stat panel row | no-crop | slice | Generated | Taken from sheet_hud cell 3 | none | local |
| hud_rice.png | 557x515 | 1.08:1 | Flavor row icon | Illustrated icon | Small leading icon of a HUD stat panel row | no-crop | slice | Generated | Taken from sheet_hud cell 4 | none | local |
| hud_steam.png | 475x515 | 0.92:1 | Steam block element | Illustrated icon | Accents above the entry-page sprite, with position and angle varying page by page | no-crop | slice | Generated | Taken from sheet_hud cell 5 | none | local |
| hud_star.png | 557x536 | 1.04:1 | Star element | Illustrated icon | Emphasis points on the table page and closing page | no-crop | slice | Generated | Taken from sheet_hud cell 6 | none | local |
| hud_tile.png | 556x557 | 1.0:1 | Tile block element | Illustrated icon | Tiling unit for the ground blocks on the commonalities page | no-crop | slice | Generated | Taken from sheet_hud cell 7 | none | local |
| hud_bracket.png | 578x557 | 1.04:1 | HUD corner bracket element | Illustrated icon | Four corners of the entry-page information area, recurring as a fixed pattern | no-crop | slice | Generated | Taken from sheet_hud cell 8 | none | local |
| hud_heart.png | 557x515 | 1.08:1 | Heart element | Illustrated icon | Collectible-feel accent on the closing page | no-crop | slice | Generated | Taken from sheet_hud cell 9 | none | local |
| scene_stall.png | 588x634 | 0.93:1 | Morning market pushcart stall | Illustration element | Grounded element at the bottom right of the commonalities page, meeting the bottom tiled strip | no-crop | slice | Generated | Taken from sheet_scene cell 1 | none | local |
| scene_signboard.png | 794x358 | 2.22:1 | Breakfast shop signboard lightbox | Illustration element | Top right of the cover, may extend beyond the canvas edge | no-crop | slice | Generated | Taken from sheet_scene cell 2 | none | local |
| scene_steamcloud.png | 714x301 | 2.37:1 | Wide steam cloud | Illustration element | Low-contrast backdrop behind the lettering on cover and commonalities pages | no-crop | slice | Generated | Taken from sheet_scene cell 3 | none | local |
| scene_ground.png | 1012x347 | 2.92:1 | Tiled strip band | Illustration element | Spread full-width along the bottom edge of cover and closing pages | no-crop | slice | Generated | Taken from sheet_scene cell 4 | none | local |
| player_stand.png | 373x649 | 0.57:1 | Player sprite · standing | Illustration element | Human-scale reference on the cover strip | no-crop | slice | Generated | Taken from sheet_player cell 1 | none | local |
| player_walk.png | 445x648 | 0.69:1 | Player sprite · walking | Illustration element | Moving marker on the atlas progress bar, at a different position on adjacent pages | no-crop | slice | Generated | Taken from sheet_player cell 2 | none | local |
| player_bowl.png | 360x649 | 0.55:1 | Player sprite · holding a bowl | Illustration element | Illustration for the "fresh-made, eaten on the spot" item on the commonalities page | no-crop | slice | Generated | Taken from sheet_player cell 3 | none | local |
| player_eat.png | 408x696 | 17:29 | Player sprite · eating | Illustration element | Placed alongside the "Dig in!" lettering on the closing page | no-crop | slice | Generated | Taken from sheet_player cell 4 | none | local |
| player_cheer.png | 529x696 | 0.76:1 | Player sprite · cheering | Illustration element | Placed alongside the "Atlas Complete" lettering on the closing page | no-crop | slice | Generated | Taken from sheet_player cell 5 | none | local |
| player_sit.png | 408x588 | 0.69:1 | Player sprite · squatting/sitting | Illustration element | Neutral position on the controversy page, seated between the savory and sweet sides | no-crop | slice | Generated | Taken from sheet_player cell 6 | none | local |
| letter_title.png | 4128x897 | 4.6:1 | Cover main title lettering "Chinese Breakfast Atlas" | Lettering | Lettering layer at the top of the cover, with a separately retained native editable title alongside | no-crop | slice | Generated | Taken from the sole cell of sheet_letter_title; exact string "Chinese Breakfast Atlas" | embedded | local |
| letter_kaichi.png | 1563x600 | 2.6:1 | Small lettering "Dig in!" | Lettering | Decorative element at bottom right of the commonalities page, abutting the stall element | no-crop | slice | Generated | Taken from sheet_letter_marks cell 1; exact string "Dig in!" | embedded | local |
| letter_complete.png | 2526x623 | 4.05:1 | Small lettering "Atlas Complete" | Lettering | Lettering layer on the closing page, with a separately retained native editable title alongside | no-crop | slice | Generated | Taken from sheet_letter_marks cell 2; exact string "Atlas Complete" | embedded | local |

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Filename**: match each SVG filename under `notes/`
- **Content**: Each page's notes start from the visible content of that page's final SVG and plainly read out what the page displays; numbers are repeated as shown on the page with their source years, and fields marked NO DATA are stated aloud as "no verifiable source obtained this time"; do not add facts not on the page, and do not create suspense or "so what" style wrap-ups
- **Total duration**: about 12 minutes (cover and closing about 30 seconds each, commonalities and controversy pages about 60 seconds each, the 11 entry pages about 45 seconds each, table page about 60 seconds)
- **Notes style**: conversational — a neutral, plain announcer tone, short sentences, numbers spoken clearly
- **Presentation purpose**: Present representative breakfasts from various regions side by side in atlas form, first giving verifiable region, main ingredients, era, flavor, and how it is eaten, then cross-regional commonalities and two points of contention; no central thesis
