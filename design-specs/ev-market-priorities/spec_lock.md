<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- primary_language: zh-CN
- audience: The OEM's executive team and the heads of overseas business/strategy
- objective: Get management to accept the three judgments "the US stalls, Europe diverges, emerging markets accelerate" and to approve the three-tier market priorities and a product cadence led by PHEV
- core_message: The center of gravity for growth has shifted from Europe and the US to emerging markets; for 2026-2028, invest in tiers and open low-penetration markets with PHEV
- consumption_mode: text

## mode
- mode: pyramid

## visual_style
- visual_style: custom
- visual_style_references: swiss-minimal
- visual_style_behavior: White-background consulting decision document (document density, not presentation density): each page has an action title of two lines or fewer at the top, a gray units/subtitle line beneath the title, then a thin dark horizontal rule; a small text tracker and a "DISCUSSION DRAFT" sticker at the top right, a page number at the bottom right, and a footer with numbered footnotes plus a source line; the body area has two to three evidence panels side by side in the left two-thirds (each with a bold subhead and a units line), and the right third is a "Key Messages" numbered bullet column, with numbered dot callouts on charts corresponding to the points; purely flat, separated only by 1px hairlines and white space, with no cards, rounded corners, shadows, or gradients; navy for the main series and titles, electric blue for only the single emphasis on the page, gray for everything else, and dark full-bleed only on the cover and section pages; tables are hairline-rule tables, with numbers right-aligned in Arial.

## colors
- background: #FFFFFF
- secondary_bg: #F2F2F2
- primary: #051C2C
- accent: #2251FF
- secondary_accent: #8FB8FF
- body_text: #333333
- secondary_text: #7F7F7F
- divider: #B7B7B7
- grid: #E3E3E3
- surface: #F7F7F7
- negative: #B3261E

## typography
- font_family: Microsoft YaHei
- title_family: Microsoft YaHei
- body_family: Microsoft YaHei
- data_family: Arial
- display_family: Arial
- body: 14
- title: 24
- subtitle: 14
- lead: 16
- annotation: 12
- footnote: 10
- display: 40
- data: 12

## icons
- library: none
- inventory: none

## page_rhythm
- P01: anchor
- P02: breathing
- P03: dense
- P04: dense
- P05: dense
- P06: dense
- P07: dense
- P08: dense
- P09: dense
- P10: dense
- P11: breathing
- P12: dense
- P13: breathing
- P14: anchor

## page_visualizations
- P03: chart/dual_axis_line_chart
- P04: chart/stacked_bar_chart
- P05: chart/line_chart
- P06: chart/horizontal_bar_chart
- P07: chart/grouped_bar_chart
- P08: chart/stacked_area_chart
- P09: chart/waterfall_chart
- P10: table/comparison_matrix
- P12: table/record_table
- P14: table/metric_table

## pptx_structure
- mode: flat
- template_reuse_scope: style

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
