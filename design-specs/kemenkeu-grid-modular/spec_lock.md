<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- primary_language: id-ID
- audience: Working-level teams, programme owners, and decision committees inside the Ministry of Finance who compare options side by side.
- objective: Present several independent blocks of information on one page so that options, pillars, or milestones can be compared without losing the thread.
- core_message: Structure is the argument; the grid makes comparison possible.
- consumption_mode: balanced

## mode
- mode: custom
- mode_references: roadmap-review, options-paper
- mode_behavior: A black hairline header rule names the page, the body area is split into modules separated by hairlines, and the same header geometry supports a dense page, a 2 x 2 card grid, and a four-step timeline.

## visual_style
- visual_style: custom
- visual_style_references: swiss-grid, modular-typography, government-report
- visual_style_behavior: White canvas, 40 px margins, and a visible but light grid; blue carries structure, yellow marks position, black carries the reading; hairlines and top rules replace shadows and boxes.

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
- title: 32
- subtitle: 20
- annotation: 12
- footnote: 11
- display: 56
- chapter_title: 44
- chapter_number: 130
- quote: 40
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
- kemenkeu_grid_cover_master: Kemenkeu Grid Cover
- kemenkeu_grid_master: Kemenkeu Grid

## pptx_layouts
- cover: kemenkeu_grid_cover_master | Cover | template:01_cover
- toc: kemenkeu_grid_master | Agenda Grid | template:02_toc
- chapter: kemenkeu_grid_master | Chapter Grid | template:03_chapter
- content: kemenkeu_grid_master | Content Grid | template:04_content
- content_cards: kemenkeu_grid_master | Card Grid | template:04a_content_cards
- content_timeline: kemenkeu_grid_master | Timeline | template:04b_content_timeline
- ending: kemenkeu_grid_cover_master | Closing | template:05_ending

## page_pptx_layouts
- P01: cover
- P02: toc
- P03: chapter
- P04: content
- P05: content_cards
- P06: content_timeline
- P07: ending

## page_layouts
- P01: 01_cover
- P02: 02_toc
- P03: 03_chapter
- P04: 04_content
- P05: 04a_content_cards
- P06: 04b_content_timeline
- P07: 05_ending

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
- Yellow text on white; yellow is a fill or a rule only
