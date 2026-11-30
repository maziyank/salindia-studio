<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- primary_language: zh-CN
- audience: A visiting delegation from the provincial transport department, familiar with transport statistics conventions, who have not systematically read the 2024 Railway Statistical Bulletin
- objective: Fully report 2024 national railway data on transport operations, construction, equipment, network, and energy saving and emission reduction, so that the visitors can restate the key figures and their year-over-year direction and state the source of each number
- core_message: In 2024 national railway passenger transport reached a historic high (4.312 billion people, +11.9%), total freight volume rose steadily while turnover fell slightly, the network and equipment continued to expand, energy intensity edged up while major pollutants continued to decline
- consumption_mode: balanced

## mode
- mode: custom
- mode_references: pyramid, briefing
- mode_behavior: Open with pyramid by bringing the annual assessment up to the second page; the body advances through equally weighted sections in briefing style, with each section title written as a restatable assertion; within each section, give the numbers first and then the structure; the final page returns to three assertions to close.

## visual_style
- visual_style: custom
- visual_style_references: data-journalism, swiss-minimal, photo-editorial
- visual_style_behavior: Data pages draw on data-journalism for multi-column evidence density, margin notes, and a source strip at the bottom; swiss-minimal governs the left-aligned grid, square-cornered containers, hairline dividers, and generous whitespace (containers are always square-cornered, never stacked rounded cards); scene pages draw on photo-editorial for full-bleed photographs, a darkened quiet zone to carry text, and extremely small-format corner credits. High-density white data pages alternate with low-density dark scene pages.

## colors
- background: #FFFFFF
- secondary_bg: #F2F5F9
- primary: #0B3A6F
- accent: #C8102E
- secondary_accent: #1E6FB8
- body_text: #1E2733
- secondary_text: #5A6775
- divider: #D8DEE6
- surface: #F8FAFC
- grid: #E6EBF1
- scrim: #0A1B2E
- positive: #2E7D32
- negative: #C62828

## typography
- font_family: Microsoft YaHei, Arial, sans-serif
- title_family: SimHei, Arial, sans-serif
- body_family: Microsoft YaHei, Arial, sans-serif
- display_family: SimHei, Arial, sans-serif
- annotation_family: Microsoft YaHei, Arial, sans-serif
- footnote_family: Microsoft YaHei, Arial, sans-serif
- body: 24
- title: 40
- subtitle: 32
- cover_title: 76
- lead: 28
- display: 64
- annotation: 18
- footnote: 15

## icons
- library: chunk-filled
- inventory: icons/chunk-filled/train.svg, icons/chunk-filled/users.svg, icons/chunk-filled/truck.svg, icons/chunk-filled/box.svg, icons/chunk-filled/fire.svg, icons/chunk-filled/factory.svg, icons/chunk-filled/droplet.svg, icons/chunk-filled/seedling.svg, icons/chunk-filled/leaf.svg, icons/chunk-filled/recycle.svg, icons/chunk-filled/bridge.svg, icons/chunk-filled/route.svg, icons/chunk-filled/coin.svg, icons/chunk-filled/shield-check.svg, icons/chunk-filled/badge-check.svg, icons/chunk-filled/trophy.svg, icons/chunk-filled/lightbulb.svg, icons/chunk-filled/globe.svg, icons/chunk-filled/gauge-high.svg, icons/chunk-filled/file.svg

## images
- p01: images/fuxing_train.jpg | source=user | crop=adaptive
- p04: images/beijing_south_station.jpg | source=user | crop=adaptive
- p05: images/shanghai_hongqiao.jpg | source=user | crop=adaptive
- p09: images/fuxing_interior.jpg | source=user | crop=adaptive
- p10: images/danyang_kunshan_bridge.jpg | source=user | crop=adaptive
- p13: images/qinghai_tibet_railway.jpg | source=user | crop=adaptive
- p15: images/fuxing_train_wash.jpg | source=user | crop=adaptive

## page_visualizations
- P03: chart/column_chart
- P04: table/hierarchical_table
- P06: chart/column_chart
- P07: chart/horizontal_bar_chart
- P08: chart/area_chart
- P09: table/record_table
- P11: chart/line_chart
- P13: chart/line_chart

## page_rhythm
- P01: anchor
- P02: dense
- P03: dense
- P04: dense
- P05: breathing
- P06: dense
- P07: dense
- P08: dense
- P09: dense
- P10: dense
- P11: dense
- P12: dense
- P13: dense
- P14: breathing
- P15: anchor

## pptx_structure
- mode: flat

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
- Use only the numbers in the attachment (user)
- Do not use AI-generated images in place of real photographs (user)
