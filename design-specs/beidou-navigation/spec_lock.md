<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- primary_language: zh-CN
- audience: General public visitors at a science-exhibition hall's looping-display area (including primary and secondary school students and their parents), who use phone maps daily but do not understand satellite navigation principles or the history of BeiDou's construction, with short dwell time and possibly joining midway
- objective: Use verifiable facts to clearly explain BeiDou's three-step path, three-orbit hybrid constellation, and unique short-message capability, so that visitors leave able to state "three steps, three orbits, short messages" and know that BeiDou is already in their phones
- core_message: BeiDou is not a "Chinese GPS" but a spatiotemporal infrastructure built along its own path - three steps completed, three orbits mixed, navigation and communication unified
- consumption_mode: presentation

## mode
- mode: custom
- mode_references: instructional, narrative
- mode_behavior: The skeleton uses instructional concept decomposition and stepwise progression, each scene advancing only one step of understanding, with the conclusion of the previous step as the premise of the next; the three-step section follows narrative tension (opening "only one test satellite, and users still had to send signals themselves," turning point "from active to passive," resolution "half a year early, 18 rockets and 30 satellites"). Pages explaining "how it works" use decomposition; pages telling "how it got here" use story-driven progression; all titles are written as declarative sentences, so viewers joining midway grasp each page's claim just by reading the title.

## visual_style
- visual_style: custom
- visual_style_references: dark-tech, blueprint, data-journalism
- visual_style_behavior: A continuous near-black deep-blue sky field serves as the base, over which a schematic-line language is used - thin solid lines, thin dashed lines, tick marks, leader lines, and annotations; all geometry is drawn with native shapes, and concept cards are not used to carry concepts; panels appear only when readings need to be separated from the sky field, with square corners and no rounding, lifted by 1px dividers rather than shadows. Below each external fact number is a tiny source line (source name + year), and the source line is the visual signature of the entire deck. Decoration density is low; apart from orbit arcs, tick marks, and that instrument beam running across the page, no purely decorative elements are added; large areas of whitespace are left for the sky field. Titles use a blunt-headed sans against the sky field, numbers are set in monospace as instrument readings, and the contrast between the two is this deck's typographic drama.

## colors
- background: #060B1A
- secondary_bg: #0E1730
- primary: #4EA8FF
- accent: #FFC24B
- secondary_accent: #35D0A5
- body_text: #D8E0F0
- secondary_text: #8FA0C0
- divider: #1E2B4A
- surface: #111C38
- grid: #1A2747
- scrim: #060B1A
- image_rendering: custom
- image_rendering_references: corporate-photo
- image_rendering_behavior: Real photography's lines and textures are the sole foundation, with natural lens bokeh, restrained shadow noise, and a continuous tonal transition from cool blue to near-black; materials are defined by light rather than outlines, and depth comes from depth of field and atmospheric perspective; restrained in a low-light documentary manner, with no stylized filters, gradient overlays, or glow effects.

## typography
- font_family: Microsoft YaHei, Arial, sans-serif
- title_family: SimHei, Arial, sans-serif
- body_family: Microsoft YaHei, Arial, sans-serif
- display_family: SimHei, Arial, sans-serif
- data_family: Consolas, Microsoft YaHei, monospace
- hero_number_family: Consolas, Microsoft YaHei, monospace
- footnote_family: Consolas, Microsoft YaHei, monospace
- year_family: Consolas, Microsoft YaHei, monospace
- display: 96
- hero_number: 88
- title: 52
- subtitle: 40
- year: 40
- lead: 36
- body: 30
- annotation: 22
- data: 22
- footnote: 18

## icons
- library: tabler-outline
- stroke_width: 3
- inventory: tabler-outline/satellite, tabler-outline/world, tabler-outline/clock, tabler-outline/broadcast, tabler-outline/map-pin, tabler-outline/message, tabler-outline/ship, tabler-outline/plane, tabler-outline/tractor, tabler-outline/bolt, tabler-outline/device-mobile, tabler-outline/route, tabler-outline/rocket, tabler-outline/target, tabler-outline/lifebuoy, tabler-outline/link, tabler-outline/antenna, tabler-outline/radar, tabler-outline/mountain, tabler-outline/map

## images
- p01: images/cover_orbit_earth_fit.jpg | source=ai | crop=adaptive
- p11: images/scene_night_sea_fit.jpg | source=ai | crop=adaptive
- p13: images/app_scene_muted.jpg | source=ai | crop=adaptive

## page_visualizations
- P05: table/comparison_matrix
- P08: chart/donut_chart
- P12: chart/horizontal_bar_chart

## page_rhythm
- P01: anchor
- P02: dense
- P03: anchor
- P04: dense
- P05: dense
- P06: dense
- P07: dense
- P08: breathing
- P09: dense
- P10: dense
- P11: dense
- P12: breathing
- P13: dense
- P14: anchor

## pptx_structure
- mode: flat

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
- Display text must never be filled with scene images or gradients; all titles use solid single-color type (user)
- Do not use numbers without a traceable source (user)
- Morph applies only to adjacent pages, not to native charts (user)
