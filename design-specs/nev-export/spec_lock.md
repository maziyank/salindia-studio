<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- primary_language: zh-CN
- audience: Half Chinese colleagues (industry research, sales, and strategy) and half overseas partners (dealers and joint-venture parties); both sides are familiar with the industry but differ in their grasp of Chinese statistical bases and policy details
- objective: Use clearly defined public data to explain the scale and structure of 2025 overseas expansion and the causality of tariffs and localization, so that both Chinese and foreign parties can describe the landscape with the same set of numbers and reach consensus that the 2026 growth focus shifts to overseas production
- core_message: In 2025 China's new energy vehicle exports doubled to 2.615 million units (CAAM basis), with the growth model shifting from selling whole vehicles to making vehicles locally and building networks; the 2026 increment depends on overseas capacity and the price-commitment mechanism
- consumption_mode: balanced

## mode
- mode: custom
- mode_references: briefing, pyramid
- mode_behavior: The first page of each section gives a quotable judgment sentence first, pages within the section lay out facts and bases in an equal-weight, skimmable manner, titles state judgments rather than topic words, and the close distills the judgments of the four sections into topics both sides can use together.

## visual_style
- visual_style: custom
- visual_style_references: data-journalism, swiss-minimal, editorial
- visual_style_behavior: A hard 12-column grid and large whitespace carry same-page bilingual text, with the Chinese main line on top and the English sub-line below, marked as a secondary layer by smaller type, secondary text color, and a thin line on the left edge; multi-column evidence density, micro-captions, and a persistent source bar come from data-journalism layouts, while Chinese serif titles and Latin serif subtitles form a hierarchical intertext, corners are square, decoration is near zero, and layering relies only on the grid and thin rule lines.

## colors
- background: #FFFFFF
- secondary_bg: #F2F4F7
- primary: #0E3A66
- accent: #D4541E
- secondary_accent: #2E7D8F
- body_text: #1B2430
- secondary_text: #5C6673
- divider: #D8DEE6
- surface: #FAFBFC
- grid: #E8ECF1
- positive: #2E7D32
- negative: #C62828
- warning: #F57C00
- image_rendering: custom
- image_rendering_references: editorial, minimalist-swiss
- image_rendering_behavior: Flat vector editorial illustration, 1.5px equal-width deep-blue outlines and pure flat color blocks, depth from overlapping masses rather than gradients, matte paper texture, a quiet and quotable mood, containing no brand logos and no text.

## typography
- font_family: Microsoft YaHei
- title_family: SimSun
- body_family: Microsoft YaHei
- en_title_family: Cambria
- en_body_family: Cambria
- display_family: SimSun
- body: 22
- title: 40
- subtitle: 28
- lead: 26
- annotation: 17
- footnote: 14
- display: 64
- en_title: 24
- en_body: 18

## icons
- library: chunk-filled
- inventory: icons/chunk-filled/ship.svg, icons/chunk-filled/factory.svg, icons/chunk-filled/truck.svg, icons/chunk-filled/plug.svg, icons/chunk-filled/globe.svg, icons/chunk-filled/map-pin.svg, icons/chunk-filled/chart-bar.svg, icons/chunk-filled/chart-line.svg, icons/chunk-filled/table.svg, icons/chunk-filled/percent.svg, icons/chunk-filled/shield-check.svg, icons/chunk-filled/circle-exclamation.svg, icons/chunk-filled/circle-checkmark.svg, icons/chunk-filled/calendar.svg, icons/chunk-filled/coin.svg, icons/chunk-filled/building.svg, icons/chunk-filled/target.svg, icons/chunk-filled/arrow-trend-up.svg

## images
- p01: images/cover_port_roro.jpg | source=ai | crop=adaptive
- p09: images/local_plant.jpg | source=ai | crop=adaptive
- p11: images/charging_array.jpg | source=ai | crop=adaptive

## page_visualizations
- P04: chart/donut_chart
- P05: chart/column_chart
- P07: chart/horizontal_bar_chart
- P08: table/metric_table
- P10: table/record_table

## page_rhythm
- P01: anchor
- P02: anchor
- P03: breathing
- P04: dense
- P05: dense
- P06: breathing
- P07: dense
- P08: dense
- P09: breathing
- P10: dense
- P11: dense
- P12: dense
- P13: breathing
- P14: dense
- P15: anchor

## pptx_structure
- mode: flat

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
- Do not use real brand logos (user)
