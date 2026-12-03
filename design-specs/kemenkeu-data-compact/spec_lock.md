<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- primary_language: id-ID
- audience: Directorate analysts, budget officers, and leadership teams inside the Ministry of Finance who read figures before they read prose.
- objective: Present a data-dense performance report in which headline figures, tables, and charts are legible on a single page and every page ends on a clear reading of the numbers.
- core_message: Numbers become decisions when they are laid out with discipline.
- consumption_mode: balanced

## mode
- mode: custom
- mode_references: data-report, performance-dashboard
- mode_behavior: A shallow header names the page, a tinted rail carries the headline figures or insights, and the remaining area is reserved for the table or chart; the deck opens on a split cover, moves through a banded chapter opener, and closes on a blue statement page.

## visual_style
- visual_style: custom
- visual_style_references: swiss-grid, data-journalism, government-report
- visual_style_behavior: White canvas, 40 px margins, and one shared header geometry across all content layouts; blue carries structure, yellow marks the signal, black carries the reading; tinted panels group data instead of boxes, and density is controlled by spacing rather than by shrinking type.

## colors
- background: #FFFFFF
- secondary_bg: #FEF1D0
- primary: #005FAC
- primary_80: #337FBD
- primary_60: #669FCD
- primary_40: #99BFDE
- primary_20: #CCDFEE
- accent: #FAB715
- accent_80: #FBC544
- accent_60: #FCD473
- accent_40: #FDE2A1
- accent_20: #FEF1D0
- body_text: #000000
- secondary_text: #333333
- tertiary_text: #666666
- divider: #CCCCCC
- surface: #FFFFFF
- on_primary: #FFFFFF

## typography
- font_family: Arial, Helvetica, sans-serif
- title_family: Arial, Helvetica, sans-serif
- body_family: Arial, Helvetica, sans-serif
- display_family: Arial, Helvetica, sans-serif
- chapter_title_family: Arial, Helvetica, sans-serif
- chapter_number_family: Arial, Helvetica, sans-serif
- body: 16
- title: 30
- subtitle: 20
- annotation: 12
- footnote: 11
- display: 54
- chapter_title: 46
- chapter_number: 72
- quote: 38
- hero_number: 34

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
- kemenkeu_data_cover_master: Kemenkeu Data Cover
- kemenkeu_data_master: Kemenkeu Data

## pptx_layouts
- cover: kemenkeu_data_cover_master | Cover | template:01_cover
- toc: kemenkeu_data_master | Agenda | template:02_toc
- chapter: kemenkeu_data_master | Chapter Band | template:03_chapter
- content: kemenkeu_data_master | Content Dense | template:04_content
- content_table: kemenkeu_data_master | Data Table | template:04a_content_table
- content_chart: kemenkeu_data_master | Chart Focus | template:04b_content_chart
- ending: kemenkeu_data_cover_master | Closing | template:05_ending

## page_pptx_layouts
- P01: cover
- P02: toc
- P03: chapter
- P04: content
- P05: content_table
- P06: content_chart
- P07: ending

## page_layouts
- P01: 01_cover
- P02: 02_toc
- P03: 03_chapter
- P04: 04_content
- P05: 04a_content_table
- P06: 04b_content_chart
- P07: 05_ending

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
- Yellow text on white; yellow is a fill or a rule only
