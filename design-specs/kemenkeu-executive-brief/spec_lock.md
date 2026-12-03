<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- primary_language: id-ID
- audience: Senior officials and directorate leads inside the Ministry of Finance who already know the subject and expect a decision-ready summary.
- objective: Present a compact executive brief in which every page states one claim, the supporting figures are readable at a glance, and the closing leaves a clear next step.
- core_message: Institutional authority comes from clarity, not decoration.
- consumption_mode: balanced

## mode
- mode: custom
- mode_references: executive-brief, corporate-report
- mode_behavior: One claim per page, a 36 px title that names the claim, and a single body area that holds the evidence; the deck opens with a full-bleed blue cover, moves through a chapter block, and closes on a blue statement page.

## visual_style
- visual_style: custom
- visual_style_references: swiss-grid, government-report, minimal-editorial
- visual_style_behavior: White canvas, 40 px margins, and a strict header geometry shared by every content layout; blue carries structure, yellow marks the signal, black carries the reading; hairlines replace boxes, and density is controlled by spacing rather than by shrinking type.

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
- body: 17
- title: 36
- subtitle: 22
- annotation: 13
- footnote: 12
- display: 50
- chapter_title: 44
- chapter_number: 120
- quote: 40
- hero_number: 52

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
- kemenkeu_brief_cover_master: Kemenkeu Brief Cover
- kemenkeu_brief_body_master: Kemenkeu Brief Body

## pptx_layouts
- cover: kemenkeu_brief_cover_master | Cover | template:01_cover
- toc: kemenkeu_brief_body_master | Agenda | template:02_toc
- chapter: kemenkeu_brief_body_master | Chapter Opener | template:03_chapter
- content: kemenkeu_brief_body_master | Title and Content | template:04_content
- content_two_col: kemenkeu_brief_body_master | Two Column Content | template:04a_content_two_col
- content_kpi: kemenkeu_brief_body_master | KPI Cards | template:04b_content_kpi
- ending: kemenkeu_brief_cover_master | Closing | template:05_ending

## page_pptx_layouts
- P01: cover
- P02: toc
- P03: chapter
- P04: content
- P05: content_two_col
- P06: content_kpi
- P07: ending

## page_layouts
- P01: 01_cover
- P02: 02_toc
- P03: 03_chapter
- P04: 04_content
- P05: 04a_content_two_col
- P06: 04b_content_kpi
- P07: 05_ending

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
- Yellow text on white; yellow is a fill or a rule only
