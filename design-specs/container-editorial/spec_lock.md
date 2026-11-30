<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- primary_language: zh-CN
- audience: Members of the company book club, from various departments and not logistics specialists, who are generally skeptical about "how could an iron box be so important"
- objective: Enter through that one ship in 1956 and clearly explain the two mechanisms of standardization and intermodal transport, account for the costs and today's scale, so that listeners can retell the three conditions for success and two sets of quantitative comparisons with years, and are willing to speak up on "what is the next container"
- core_message: What changed the world is not the iron box, but that everyone agreed to use the same box
- consumption_mode: balanced

## mode
- mode: custom
- mode_references: narrative, showcase
- mode_behavior: Opening with the concrete numbers of that one ship on April 26, 1956, the deck advances along a tension arc of "the cost of the old world -> that one ship -> why it did not change the world immediately -> how the standard was established -> war pushed it into Asia -> the cost and today's scale -> the question left to the room," closing each chapter with a debatable judgment; page rhythm is one claim per page, numbers appear as large type at the layout's focal point, and explanations are left to the speaker and notes.

## visual_style
- visual_style: custom
- visual_style_references: photo-editorial, editorial, data-journalism
- visual_style_behavior: Full-bleed photographs carry the argument, with each page's image touching at least one canvas edge, and text in reversed white set over a black gradient scrim; hierarchy is established by a 6 px orange short bar as the starting stroke and a fixed 24 px block spacing, with body text flowing from the top left; each page layout that contains external facts carries a 16 px source line within the 80 px bottom margin stating the source and year, and self-built classification frameworks are marked "Compiled" at the right end of the page; the only hot accent color is container orange, used only for numbers and one keyword.

## colors
- background: #0B1220
- secondary_bg: #16212F
- primary: #4A86B4
- accent: #E2761C
- secondary_accent: #BCD4E8
- body_text: #E8EFF6
- secondary_text: #C7D3DE
- divider: #2B3A4C
- scrim: #000000
- surface: #16212F
- image_rendering: custom
- image_rendering_references: corporate-photo, editorial
- image_rendering_behavior: Lines and materials follow the documentary photographic language of corporate-photo - real focal lengths and natural light, retaining actual texture and true depth of field, without illustration, and with no text, signage lettering, or recognizable trademarks within the frame; composition and color discipline follow editorial - one primary focal zone, alignment to invisible column lines, and a low-contrast quiet area left for overlaid text, with color grading converging to deep blue-black plus a single touch of container orange; historical passages stay within the same photographic language but are desaturated with warm-gray highlights and slight grain, while contemporary passages keep full-color cool night scenes; depth comes from light rather than filters.

## typography
- font_family: Microsoft YaHei, Cambria, sans-serif
- title_family: SimHei, Cambria, sans-serif
- body_family: Microsoft YaHei, Cambria, sans-serif
- display_family: SimHei, Cambria, sans-serif
- chapter_title_family: SimHei, Cambria, sans-serif
- chapter_number_family: Cambria, SimHei, serif
- quote_family: SimHei, Cambria, sans-serif
- hero_number_family: Cambria, SimHei, serif
- body: 24
- title: 40
- subtitle: 30
- annotation: 20
- footnote: 16
- display: 64
- chapter_title: 52
- chapter_number: 56
- quote: 44
- hero_number: 150

## icons
- library: tabler-outline
- stroke_width: 2
- inventory: icons/tabler-outline/ruler.svg, icons/tabler-outline/lock.svg, icons/tabler-outline/stack-2.svg, icons/tabler-outline/ship.svg, icons/tabler-outline/clock.svg, icons/tabler-outline/world.svg

## images
- p01: images/cover_night_gantry.jpg | source=ai | crop=adaptive
- p02: images/chapter1_duotone.jpg | source=ai | crop=adaptive
- p03: images/breakbulk_1950s.jpg | source=ai | crop=adaptive
- p04: images/idealx_deck.jpg | source=ai | crop=adaptive
- p05: images/quote_blur.jpg | source=ai | crop=adaptive
- p07: images/iso_container_doors.jpg | source=ai | crop=adaptive
- p08a: images/std_band_size.jpg | source=slice | crop=adaptive
- p08b: images/std_band_lock.jpg | source=slice | crop=adaptive
- p08c: images/std_band_count.jpg | source=slice | crop=adaptive
- p09: images/vietnam_supply_port.jpg | source=ai | crop=adaptive
- p11a: images/scale_cell_piers.jpg | source=slice | crop=adaptive
- p11b: images/scale_cell_elizabeth.jpg | source=slice | crop=adaptive
- p11c: images/scale_cell_yard.jpg | source=slice | crop=adaptive
- p11d: images/scale_cell_megaship.jpg | source=slice | crop=adaptive
- p12: images/closing_shanghai_dawn.jpg | source=ai | crop=adaptive

## page_rhythm
- P01: anchor
- P02: anchor
- P03: dense
- P04: dense
- P05: breathing
- P06: anchor
- P07: anchor
- P08: dense
- P09: dense
- P10: breathing
- P11: dense
- P12: anchor

## pptx_structure
- mode: structured
- template_reuse_scope: layout
- template_adherence: strict

## pptx_masters
- editorial_bleed_master: Editorial Bleed

## pptx_layouts
- hero_full: editorial_bleed_master | Hero Full | template:01_hero_full
- hero_side_scrim: editorial_bleed_master | Hero with Side Scrim | template:02_hero_side_scrim
- split_bleed: editorial_bleed_master | Split Bleed | template:03_split_bleed
- split_bleed_reverse: editorial_bleed_master | Split Bleed Reverse | template:04_split_bleed_reverse
- chapter_full: editorial_bleed_master | Chapter Full | template:05_chapter_full
- quote_over_image: editorial_bleed_master | Quote over Image | template:06_quote_over_image
- triptych: editorial_bleed_master | Triptych | template:07_triptych
- image_grid_four: editorial_bleed_master | Four-Image Grid | template:08_image_grid_four
- full_statement: editorial_bleed_master | Full Statement | template:09_full_statement
- closing_full: editorial_bleed_master | Closing Full | template:10_closing_full

## page_pptx_layouts
- P01: hero_full
- P02: chapter_full
- P03: split_bleed
- P04: split_bleed_reverse
- P05: quote_over_image
- P06: full_statement
- P07: chapter_full
- P08: triptych
- P09: hero_side_scrim
- P10: full_statement
- P11: image_grid_four
- P12: closing_full

## page_layouts
- P01: 01_hero_full
- P02: 05_chapter_full
- P03: 03_split_bleed
- P04: 04_split_bleed_reverse
- P05: 06_quote_over_image
- P06: 09_full_statement
- P07: 05_chapter_full
- P08: 07_triptych
- P09: 02_hero_side_scrim
- P10: 09_full_statement
- P11: 08_image_grid_four
- P12: 10_closing_full

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
