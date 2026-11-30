<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- primary_language: zh-CN
- audience: Apple management and institutional investors, already familiar with the business and segment reporting
- objective: First establish the overall conclusion for FY2025 and then explain the source of each major change item by item, so that the audience can state the fact that growth and gross margin are concentrating in services, identify the base effect in net profit growth, locate the two contractions in Greater China and Wearables, and form a judgment on each of the three open questions
- core_message: FY2025 is healthy in aggregate and improving in quality, but growth and gross margin are concentrating in services at the same time, with risk concentrated in Greater China and Wearables; the +19.50% net profit growth includes a base effect caused by an FY24 one-time tax item, and the comparable basis is +7.72%
- consumption_mode: balanced

## mode
- mode: custom
- mode_references: briefing, pyramid
- mode_behavior: Present the period's results directly in briefing mode without recapping background the audience already has; then close each major change with a pyramid - the variance, the reason explaining most of it, the evidence, and the part not yet settled. Depth follows importance rather than layout symmetry, stable metrics are covered in one line, and metrics that moved get the full chain; page shapes stay stable across pages and periods for direct comparison.

## visual_style
- visual_style: custom
- visual_style_references: data-journalism, swiss-minimal
- visual_style_behavior: An accounting-ledger grid - regions are divided on paper white with hairline rules rather than cards and shadows, and columns and baselines are strictly aligned; each page fixes three zones - a top assertion line band, a central numbers/chart body, and a bottom source and basis line - whose positions stay the same across pages. Zero decoration: no gradients, no glow, no rounded KPI cards or dashboard chrome; states are double-encoded by color plus shape or symbol and remain readable in grayscale. Numbers use a monospace family and are right-aligned, grouped by alignment rather than containers; whitespace serves to separate results from explanations, not to dilute density.

## colors
- background: #FFFFFF
- secondary_bg: #F4F6F8
- primary: #1E293B
- accent: #2B6CB0
- secondary_accent: #2E7D5B
- body_text: #1E293B
- secondary_text: #64748B
- divider: #D8DEE6
- surface: #F4F6F8
- grid: #E8EDF2
- positive: #2E7D5B
- warning: #8A5A12
- negative: #B4342C
- series_alt: #7BA7D4

## typography
- font_family: Microsoft YaHei
- title_family: Microsoft YaHei
- body_family: Microsoft YaHei
- data_family: Consolas
- kpi_hero_family: Consolas
- body: 24
- title: 44
- subtitle: 30
- annotation: 18
- cover_title: 72
- lead: 28
- kpi_hero: 64
- data: 24
- footnote: 16

## icons
- library: tabler-outline
- stroke_width: 2
- inventory: tabler-outline/trending-up, tabler-outline/trending-down, tabler-outline/chart-bar, tabler-outline/world, tabler-outline/device-mobile, tabler-outline/cloud, tabler-outline/coin, tabler-outline/alert-triangle, tabler-outline/target, tabler-outline/file-text, tabler-outline/link, tabler-outline/calendar-stats, simple-icons/apple

## page_rhythm
- P01: anchor
- P02: breathing
- P03: dense
- P04: dense
- P05: dense
- P06: dense
- P07: dense
- P08: breathing
- P09: dense
- P10: breathing
- P11: dense
- P12: breathing
- P13: anchor
- P14: anchor

## page_visualizations
- P02: table/metric_table
- P03: chart/waterfall_chart
- P04: chart/column_chart
- P05: chart/column_chart, chart/line_chart, chart/stacked_bar_chart
- P06: chart/grouped_bar_chart
- P07: chart/stacked_bar_chart
- P08: chart/line_chart
- P09: table/comparison_matrix
- P11: chart/line_chart

## pptx_structure
- mode: flat
- template_reuse_scope: style

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
- No AI image generation and no web image search (user)
- Do not downgrade visuals for the sake of "native editability" (user)
- No sound effects and no path animation (user)
- Do not introduce facts beyond these two files (user)
