<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1024 768
- format: PPT 4:3

## communication
- primary_language: zh-CN
- audience: Adult listeners with no biology background (office workers, school parents, night owls), who know that not getting enough sleep feels bad but have never considered that sleep has an internal structure
- objective: Use a chain that starts from shared experience to present sleep as an active process with structure and function, so that listeners can themselves explain what each of the two forces - sleep pressure and the biological clock - is, who the 7-hour recommendation comes from, and point out that the brain-clearing hypothesis is still debated
- core_message: Sleep is not shutting down, but a stretch of active work arranged by two forces; treating it as time that can be borrowed at will has costs that can be verified
- consumption_mode: presentation

## mode
- mode: custom
- mode_references: instructional
- mode_behavior: Taught along a decompose-and-sequence skeleton, where each step is introduced by the question left outstanding by the previous step; each page adds only one necessary building block, analogy pages state their point of failure on the same page, and the closing returns to the opening shared experience to reinterpret it; titles state the idea in plain language, and terms appear only after the thing they refer to has appeared, with a plain-language gloss on the same page.

## visual_style
- visual_style: custom
- visual_style_references: paper-cut
- visual_style_behavior: Every element is a cut piece of paper, defined by layering rather than outlines: cut edges use slightly irregular polygons/paths, and layers are raised only by 8-12% soft shadows; the warm paper background serves as the tabletop, and content paper sits on top; at the bottom, a night-wave paper strip running across the whole deck is kept as a cumulative container, and the same element keeps the same position across adjacent pages for layering; the top layer may have small cutout windows revealing the layer beneath.

## colors
- background: #FBF5E9
- secondary_bg: #F0E4CE
- primary: #2E4A7D
- accent: #E08A32
- secondary_accent: #B4553E
- body_text: #2A2622
- secondary_text: #5C554C
- divider: #D9C9AC
- surface: #FFFDF7
- block_shade: #E6D8BE
- light_sleep: #6E8FBF
- image_rendering: custom
- image_rendering_references: paper-cut
- image_rendering_behavior: Colored cardstock collage with no outline strokes, only slightly irregular cut edges; each sheet has 12% paper texture, 10% soft shadow between layers, and no gradients or highlights; matte cardstock material with a warm handmade mood; the illustration must be explaining something, and no text appears within the image.

## typography
- font_family: Microsoft YaHei, Verdana, sans-serif
- title_family: Microsoft YaHei, Trebuchet MS, sans-serif
- body_family: Microsoft YaHei, Verdana, sans-serif
- data_family: Microsoft YaHei, Verdana, sans-serif
- body: 28
- title: 52
- subtitle: 36
- annotation: 20
- cover_title: 84
- lead: 34
- hero_number: 72
- footnote: 18

## icons
- library: tabler-filled
- inventory: tabler-filled/moon, tabler-filled/sun, tabler-filled/mug, tabler-filled/clock, tabler-filled/bed, tabler-filled/alert-triangle, tabler-filled/book, tabler-filled/link, tabler-filled/droplet, tabler-filled/steering-wheel, tabler-filled/calendar-week, tabler-filled/microscope, tabler-filled/bulb, tabler-filled/hourglass

## images
- p01: images/cover_night_third.jpg | source=ai | crop=adaptive
- p02: images/el_night_window.png | source=slice | crop=no-crop
- p07: images/el_water_vessel.png | source=slice | crop=no-crop
- p08: images/el_tide_arc.png | source=slice | crop=no-crop
- p09: images/el_coffee_block.png | source=slice | crop=no-crop
- p11: images/el_wheel_nod.png | source=slice | crop=no-crop
- p13: images/el_two_papers_question.png | source=slice | crop=no-crop
- p14: images/el_pillow_book.png | source=slice | crop=no-crop

## page_visualizations
- P04: chart/donut_chart
- P05: chart/line_chart
- P09: chart/line_chart
- P10: chart/horizontal_bar_chart
- P12: table/comparison_matrix

## page_rhythm
- P01: anchor
- P02: breathing
- P03: breathing
- P04: dense
- P05: dense
- P06: anchor
- P07: breathing
- P08: breathing
- P09: dense
- P10: dense
- P11: dense
- P12: dense
- P13: breathing
- P14: anchor
- P15: anchor

## pptx_structure
- mode: flat
- template_reuse_scope: style

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
- Do not invent numbers. If you cannot find one, omit it, or write it as a range and note "estimated" (user)
- Illustrations must "explain," not be floating molecules / glowing brains / lab stock vibes (user)
- Do not downgrade charts for this purpose (user)
