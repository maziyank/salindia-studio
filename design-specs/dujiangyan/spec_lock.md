<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- primary_language: zh-CN
- audience: General adult readers and liberal-arts listeners who know Dujiangyan only from textbooks
- objective: First clearly explain how the three main works split the water, discharge sediment, and divert water, then use the mnemonic, the annual repairs, and today's irrigation-district data to show why it is still running, so that listeners can retell the division of labor among the three and give one concrete number showing that it still runs today
- core_message: Dujiangyan is not a relic but a system still in operation, using a three-tier division of labor that follows the water's force and annual repairs written into the system to carry a plan from 256 BCE to today
- consumption_mode: balanced

## mode
- mode: custom
- mode_references: instructional, narrative
- mode_behavior: Advances through five passages of problem - mechanism decomposition - mechanism reassembly - institution - today: opening with the contradiction of simultaneous floods and droughts on the Chengdu Plain, using three parallel pages to decompose the Fish Mouth / Flying Sand Weir / Bottle-Neck Channel, then returning all three to the same master diagram to explain the sequence of actions during a flood, and finally transitioning from the water-control mnemonic and annual repair system to today's irrigation-district numbers to resolve the opening contradiction; each page title is written as a retellable mechanism judgment.

## visual_style
- visual_style: custom
- visual_style_references: blueprint, data-journalism
- visual_style_behavior: The layout is the drawing - thin single-color frames, leader lines, dimension brackets, and a very faint texture grid on the dark ground make up the entire structure, with almost no solid color blocks or rounded corners; principle pages let the schematic serve as the layout skeleton, with text attached at leader-line endpoints and a drawing title block kept in the corner; data pages switch to a multi-column grid, hairline dividers, monospace numbers, oversized hero numbers, and a footer source line, with charts spanning the main column as the page's spine; the whole deck has only one warm accent color, used to mark the one item currently being discussed.

## colors
- background: #0B1B2E
- secondary_bg: #11263D
- primary: #4A90C2
- accent: #E8A33D
- secondary_accent: #7FD1C3
- body_text: #D6E4F0
- secondary_text: #93AEC8
- divider: #1E3A57
- surface: #16314C
- grid: #17304A

## typography
- font_family: Microsoft YaHei, Consolas, sans-serif
- title_family: SimHei, Consolas, sans-serif
- body_family: Microsoft YaHei, Consolas, sans-serif
- display_family: SimHei, Consolas, sans-serif
- annotation_family: Microsoft YaHei, Consolas, sans-serif
- footnote_family: Microsoft YaHei, Consolas, sans-serif
- lead_family: Microsoft YaHei, Consolas, sans-serif
- body: 24
- title: 42
- subtitle: 32
- annotation: 18
- cover_title: 88
- chapter_title: 56
- lead: 30
- display: 72
- footnote: 16

## icons
- library: tabler-outline
- stroke_width: 2
- inventory: tabler-outline/droplet, tabler-outline/mountain, tabler-outline/arrows-split, tabler-outline/ripple, tabler-outline/ruler-measure, tabler-outline/calendar-repeat, tabler-outline/award, tabler-outline/wheat, tabler-outline/alert-triangle, tabler-outline/chart-line, tabler-outline/map-pin, tabler-outline/topology-star, tabler-outline/wave-sine, tabler-outline/history

## images
- p01: images/dujiangyan_weir_aerial.jpg | source=web | crop=adaptive
- p09: images/dujiangyan_channel_scene.jpg | source=web | crop=adaptive

## page_rhythm
- P01: anchor
- P02: anchor
- P03: dense
- P04: breathing
- P05: dense
- P06: dense
- P07: dense
- P08: dense
- P09: breathing
- P10: dense
- P11: dense
- P12: dense
- P13: breathing
- P14: anchor

## page_visualizations
- P05: chart/stacked_bar_chart
- P11: chart/line_chart
- P12: table/record_table

## pptx_structure
- mode: flat

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
