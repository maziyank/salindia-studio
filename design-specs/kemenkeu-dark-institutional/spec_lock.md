<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- primary_language: id-ID
- audience: Directors, steering committees, and internal decision forums meeting in a dim room or on a projected screen.
- objective: Present a serious institutional readout where structure, risk, and headline numbers are visible at a glance without a bright page behind them.
- core_message: Authority is quiet; the structure does the talking.
- consumption_mode: executive

## mode
- mode: custom
- mode_references: board-briefing, risk-review
- mode_behavior: A yellow top edge and a hairline footer frame every page; the same header geometry supports an index, a blue chapter panel, a dense content page, a four-tile KPI row, and a comparison matrix.

## visual_style
- visual_style: custom
- visual_style_references: dark-institutional, government-report, board-deck
- visual_style_behavior: Black canvas with 40 px margins; blue panels carry structure, yellow marks attention, and white carries the reading; brand tints are mixed over black to stay in palette while remaining legible in low light.

## colors
- background: #000000
- secondary_bg: #001322
- primary: #005FAC
- primary_20_over_black: #001322
- primary_40_over_black: #00263D
- primary_text_on_dark: #99BFDE
- accent: #FAB715
- accent_20_over_black: #322504
- body_text: #FFFFFF
- secondary_text: #CCCCCC
- tertiary_text: #999999
- divider: #262626
- row_alt: #0A0A0A
- surface: #001322
- on_primary: #FFFFFF

## typography
- font_family: Arial, Helvetica, sans-serif
- title_family: Arial, Helvetica, sans-serif
- body_family: Arial, Helvetica, sans-serif
- display_family: Arial, Helvetica, sans-serif
- chapter_title_family: Arial, Helvetica, sans-serif
- chapter_number_family: Arial, Helvetica, sans-serif
- body: 14
- title: 30
- subtitle: 18
- annotation: 11
- footnote: 11
- display: 58
- chapter_title: 46
- chapter_number: 150
- hero_number: 46

## icons
- library: none
- inventory: none

## images
- logo: images/kemenkeu_logo.png | source=provided | crop=contain | format=png (pre-rendered from kemenkeu_logo.svg; SVG media does not render in PowerPoint)

## page_rhythm
- P01: anchor
- P02: breathing
- P03: anchor
- P04: dense
- P05: dense
- P06: dense
- P07: anchor

## pptx_structure
- mode: structured
- template_reuse_scope: layout
- template_adherence: strict

## pptx_masters
- kemenkeu_dark_cover_master: Kemenkeu Dark Cover
- kemenkeu_dark_master: Kemenkeu Dark

## pptx_layouts
- cover: kemenkeu_dark_cover_master | Cover | template:01_cover
- toc: kemenkeu_dark_master | Contents Index | template:02_toc
- chapter: kemenkeu_dark_master | Chapter Panel | template:03_chapter
- content: kemenkeu_dark_master | Content Dense | template:04_content
- content_stats: kemenkeu_dark_master | KPI Quartet | template:04a_content_stats
- content_matrix: kemenkeu_dark_master | Comparison Matrix | template:04b_content_matrix
- ending: kemenkeu_dark_cover_master | Closing | template:05_ending

## page_pptx_layouts
- P01: cover
- P02: toc
- P03: chapter
- P04: content
- P05: content_stats
- P06: content_matrix
- P07: ending

## page_layouts
- P01: 01_cover
- P02: 02_toc
- P03: 03_chapter
- P04: 04_content
- P05: 04a_content_stats
- P06: 04b_content_matrix
- P07: 05_ending

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
- Blue 100 as small text on black; use #99BFDE instead
- Yellow body copy; yellow is a rule, a numeral, or a short label only
- Yellow text on blue below 44 px
