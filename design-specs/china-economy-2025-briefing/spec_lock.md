<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- primary_language: zh-CN
- audience: General readers with no statistics background who want to grasp the full picture of China's economy in 2025 within 15 minutes
- objective: Re-sequence the official figures from the statistical communique from a reader's perspective, so that readers build a coordinate system of total and structure and can judge the trend themselves; success means being able to restate five key numbers and three main trends
- core_message: In 2025, GDP reached CNY 140,187.9 billion, growing 5.0%; while population fell by 3.39 million and investment declined 3.8%, consumption, foreign trade, and new quality productive forces supported this growth rate
- consumption_mode: balanced

## mode
- mode: custom
- mode_references: briefing
- mode_behavior: Neutral, complete, and scannable; page titles state topics rather than claims, and each page's core message says what this page lays out; facts at the same level carry equal weight, without manufactured twists or suspense and without drawing conclusions for the reader; grouped from a reader's perspective with group labels, in a predictable order.

## visual_style
- visual_style: custom
- visual_style_references: data-journalism
- visual_style_behavior: Publication-grade density; charts are the spine of the layout, and the layout arranges around the visualization rather than boxing it into cards; hairline dividers and full-width rule lines replace heavy cards, with rule lines falling into statistical bands; sidebars cut into the grid to carry definitions; small-multiple strips are preferred over a single large chart; numbers are colored by meaning, and charts use a single-family color scale; overall flat, with no glow or decorative shadows.

## colors
- background: #F4F1EA
- secondary_bg: #FFFFFF
- primary: #123B57
- accent: #C0392B
- secondary_accent: #2E6F4E
- body_text: #1F2A30
- secondary_text: #5F6B72
- divider: #CFC7B8
- surface: #FFFFFF
- grid: #E4DED0
- positive: #2E6F4E
- warning: #C98B2E
- negative: #C0392B

## typography
- font_family: Microsoft YaHei
- title_family: SimSun
- body_family: Microsoft YaHei
- display_family: Times New Roman
- data_family: Arial
- annotation_family: Microsoft YaHei
- footnote_family: Microsoft YaHei
- body: 24
- title: 42
- subtitle: 32
- cover_title: 84
- display: 72
- lead: 30
- data: 20
- annotation: 18
- footnote: 16

## icons
- library: tabler-outline
- stroke_width: 2
- inventory: tabler-outline/chart-bar, tabler-outline/chart-line, tabler-outline/chart-pie, tabler-outline/building-factory-2, tabler-outline/plant-2, tabler-outline/building-store, tabler-outline/users, tabler-outline/home, tabler-outline/briefcase, tabler-outline/coin, tabler-outline/shopping-cart, tabler-outline/building-bridge-2, tabler-outline/ship, tabler-outline/world, tabler-outline/bolt, tabler-outline/leaf, tabler-outline/bulb, tabler-outline/cpu, tabler-outline/school, tabler-outline/heartbeat, tabler-outline/shield-check, tabler-outline/file-text, tabler-outline/link, tabler-outline/trending-up, tabler-outline/trending-down

## page_rhythm
- P01: anchor
- P02: breathing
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
- P14: dense
- P15: dense
- P16: breathing
- P17: anchor

## page_visualizations
- P03: chart/line_chart
- P04: chart/donut_chart
- P05: chart/waterfall_chart
- P06: table/hierarchical_table
- P07: chart/column_chart
- P08: chart/horizontal_bar_chart
- P09: chart/stacked_bar_chart
- P10: chart/horizontal_bar_chart
- P11: chart/grouped_bar_chart
- P12: table/metric_table
- P13: chart/pie_chart
- P14: chart/column_chart
- P15: table/metric_table

## pptx_structure
- mode: flat

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
- Do not write or estimate any figures not in the communique (write NO DATA where annotation is needed) (user)
- Write font-family as a single specific name, not a comma stack (user)
- Do not add audio effects (user)
