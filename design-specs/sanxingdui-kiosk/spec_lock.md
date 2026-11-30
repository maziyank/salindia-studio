<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- primary_language: zh-CN
- audience: On-site visitors at the entrance of the Sanxingdui Museum exhibition hall, mainly individual visitors, parent-child families, and first-time visitors, who stand in front of the touchscreen and select on their own, with a single dwell time of about 1-3 minutes
- objective: Let visitors navigate to the exhibition area they want to see, take away at least one definite number and one highlight of one artifact, and know to check the official website for today's opening information
- core_message: Sanxingdui is a sacrificial site of an ancient Shu capital in the late Shang dynasty, and every major artifact can be pinned down to a definite pit number, date, and dimension
- consumption_mode: balanced

## mode
- mode: custom
- mode_references: instructional
- mode_behavior: Uses instructional's decompose-then-sequence as the sole skeleton, reworked into a touchscreen menu-style walkthrough - the home page splits out four tappable paths with their lengths marked, each exhibition area first uses a chapter page to explain what to see before unfolding step by step, and the seven key-artifact pages follow a fixed order and depth of the four items date, pit number, dimensions, and highlight for horizontal comparison; page titles state what the page teaches; each page is self-contained, and visitors can enter or exit from any entry point.

## visual_style
- visual_style: custom
- visual_style_references: dark-tech
- visual_style_behavior: Takes dark-tech's three features of dark ground, glow, and geometric precision and exchanges them for a bronze-and-gold vocabulary - near-black ink green laid full-bleed for depth, thin gold lines and giant low-opacity numerals floating behind the content layer, cards outlined with a 1px gold stroke rather than filled blocks, and near-square corners; attention is carried by local high-contrast gold while the rest is subdued; depth comes from outer glow and layering rather than drop shadows; artifact photographs are supported directly by the dark ground with a very light vignette and no frame; monospace is used only for labels requiring precise readings, such as dimensions and pit numbers.

## colors
- background: #0E1512
- secondary_bg: #17211D
- primary: #C9A227
- accent: #4FB9A5
- secondary_accent: #C6704A
- body_text: #E9E5D9
- secondary_text: #A8A396
- divider: #2A3630
- surface: #1D2A24
- scrim: #0E1512
- grid: #212C27

## typography
- font_family: Microsoft YaHei, Arial, sans-serif
- title_family: SimHei, Arial, sans-serif
- body_family: Microsoft YaHei, Arial, sans-serif
- data_family: Consolas, Microsoft YaHei, monospace
- display_family: SimHei, Arial, sans-serif
- body: 24
- title: 42
- subtitle: 32
- annotation: 18
- display: 72
- lead: 28
- data: 26
- nav_label: 20
- footnote: 16

## icons
- library: tabler-outline
- stroke_width: 2
- inventory: tabler-outline/home, tabler-outline/arrow-left, tabler-outline/arrow-right, tabler-outline/list, tabler-outline/ruler, tabler-outline/calendar, tabler-outline/shovel, tabler-outline/certificate, tabler-outline/star, tabler-outline/crown, tabler-outline/tree, tabler-outline/eye, tabler-outline/mask, tabler-outline/coin, tabler-outline/box, tabler-outline/flame, tabler-outline/building-bank, tabler-outline/clock, tabler-outline/ticket, tabler-outline/world, tabler-outline/map-pin, tabler-outline/phone

## images
- p01: images/sanxingdui_museum_exterior.jpg | source=web | crop=adaptive
- p08: images/bronze_standing_figure.jpg | source=web | crop=no-crop
- p09: images/bronze_sacred_tree.jpg | source=web | crop=no-crop
- p10: images/bronze_mask_protruding_eyes.jpg | source=web | crop=no-crop
- p11: images/gold_scepter.jpg | source=web | crop=no-crop

## page_visualizations
- P15: table/record_table

## page_rhythm
- P01: anchor
- P02: anchor
- P03: dense
- P04: dense
- P05: anchor
- P06: dense
- P07: anchor
- P08: dense
- P09: dense
- P10: dense
- P11: dense
- P12: dense
- P13: breathing
- P14: dense
- P15: dense
- P16: anchor

## pptx_structure
- mode: flat

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
