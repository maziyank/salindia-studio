<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- primary_language: zh-CN
- audience: Decision-makers in energy, power, and industrial investment and their staff, familiar with LCOE but whose sense of prices is stuck at 2018-2020
- objective: First correct outdated price perceptions and explain the mechanisms behind cost declines, then proactively surface the turning of the cost curve and grid-side constraints, so decision-makers can articulate the learning-rate mechanism, the shift of the cost center, and the 2021 inflection point, and in the next investment ranking place grid-connection location and dispatchability ahead of module prices
- core_message: Solar PV is already the cheapest new power source in most markets, but it will not automatically keep getting cheaper; what determines project value is no longer module price but grid-connection location and dispatchability
- consumption_mode: balanced

## mode
- mode: pyramid

## visual_style
- visual_style: swiss-minimal

## colors
- background: #FFFFFF
- secondary_bg: #F2F2F2
- primary: #111111
- accent: #C8102E
- secondary_accent: #6E6E6E
- body_text: #1A1A1A
- secondary_text: #6E6E6E
- divider: #D4D4D4
- grid: #E8E8E8

## typography
- font_family: "Microsoft YaHei", Arial, sans-serif
- title_family: "Microsoft YaHei", Arial, sans-serif
- body_family: "Microsoft YaHei", Arial, sans-serif
- display_family: "Arial Black", "Microsoft YaHei", sans-serif
- numeral_family: "Arial Black", "Microsoft YaHei", sans-serif
- data_family: Arial, "Microsoft YaHei", sans-serif
- body: 24
- title: 44
- subtitle: 32
- lead: 30
- annotation: 18
- footnote: 16
- display: 96
- numeral: 160
- data: 20

## icons
- library: tabler-outline
- stroke_width: 1.5
- inventory: tabler-outline/solar-panel, tabler-outline/building-factory-2, tabler-outline/battery-3, tabler-outline/plug-connected, tabler-outline/clock, tabler-outline/trending-down, tabler-outline/trending-up, tabler-outline/alert-triangle, tabler-outline/link, tabler-outline/arrow-narrow-right

## page_rhythm
- P01: anchor
- P02: dense
- P03: dense
- P04: anchor
- P05: breathing
- P06: dense
- P07: dense
- P08: breathing
- P09: dense
- P10: dense
- P11: breathing
- P12: dense
- P13: dense
- P14: dense
- P15: anchor

## page_visualizations
- P02: chart/line_chart
- P03: chart/horizontal_bar_chart
- P06: chart/area_chart
- P09: chart/stacked_bar_chart
- P10: chart/line_chart
- P12: chart/column_chart
- P13: chart/grouped_bar_chart
- P14: table/comparison_matrix

## pptx_structure
- mode: flat

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
- No soft shadows, no gradients (user)
- Do not compute your own averages (user)
- Write NO DATA for unavailable data; do not estimate (user)
- Do not degrade for native (user)
