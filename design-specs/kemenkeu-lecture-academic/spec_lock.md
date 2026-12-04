<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- primary_language: id-ID
- audience: Students in Kemenkeu training courses, lecturers, and guest instructors teaching fiscal policy, budgeting, and public finance.
- objective: Teach a topic in a lecture sequence — objectives, worked example, comparison, key takeaways — so the class can follow the argument and leave with four sentences they remember.
- core_message: Explain one idea per page; the worked example is where learning happens.
- consumption_mode: lecture

## mode
- mode: custom
- mode_references: lecture-deck, teaching-sequence, academic-slides
- mode_behavior: A blue top edge and a hairline footer frame every page; the same header geometry supports a title cover, an agenda outline, a section divider, a reading page with a takeaway rail, a three-step worked example, an aspect comparison table, a numbered takeaways page, and a closing block.

## visual_style
- visual_style: custom
- visual_style_references: academic, institutional, clean-editorial
- visual_style_behavior: White canvas with 80 px side margins; blue carries structure and section labels, yellow marks attention and numeration, near-black carries the reading; tinted panels hold summaries, never long prose; no shadows, no gradients.

## colors
- background: #FFFFFF
- secondary_bg: #F7F9FC
- primary: #005FAC
- primary_80: #337FBD
- primary_60: #669FCD
- primary_40: #99BFDE
- primary_20: #CCDFEE
- accent: #FAB715
- accent_20: #FEF1D0
- dark_panel: #001322
- body_text: #111111
- secondary_text: #333333
- tertiary_text: #666666
- muted_text: #999999
- divider: #E4E9F0
- rule_strong: #CCCCCC
- surface: #F7F9FC
- on_primary: #FFFFFF

## typography
- font_family: Arial, Helvetica, sans-serif
- title_family: Arial, Helvetica, sans-serif
- body_family: Arial, Helvetica, sans-serif
- display_family: Arial, Helvetica, sans-serif
- section_title_family: Arial, Helvetica, sans-serif
- section_number_family: Arial, Helvetica, sans-serif
- body: 16
- title: 30
- subtitle: 20
- annotation: 12
- footnote: 11
- display: 48
- section_title: 44
- section_number: 120
- hero_number: 36
- quote: 18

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
- P07: breathing
- P08: anchor

## pptx_structure
- mode: structured
- template_reuse_scope: layout
- template_adherence: strict

## pptx_masters
- kemenkeu_lecture_cover_master: Kemenkeu Lecture Cover
- kemenkeu_lecture_master: Kemenkeu Lecture

## pptx_layouts
- cover: kemenkeu_lecture_cover_master | Lecture Cover | template:01_cover
- agenda: kemenkeu_lecture_master | Agenda Outline | template:02_agenda
- section: kemenkeu_lecture_master | Section Divider | template:03_section
- content: kemenkeu_lecture_master | Content and Takeaway | template:04_content
- content_example: kemenkeu_lecture_master | Worked Example | template:04a_example
- content_comparison: kemenkeu_lecture_master | Aspect Comparison | template:04b_comparison
- summary: kemenkeu_lecture_master | Key Takeaways | template:05_summary
- closing: kemenkeu_lecture_cover_master | Closing and Q&A | template:06_closing

## page_pptx_layouts
- P01: cover
- P02: agenda
- P03: section
- P04: content
- P05: content_example
- P06: content_comparison
- P07: summary
- P08: closing

## page_layouts
- P01: 01_cover
- P02: 02_agenda
- P03: 03_section
- P04: 04_content
- P05: 04a_example
- P06: 04b_comparison
- P07: 05_summary
- P08: 06_closing

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
- Yellow text on white; yellow is a fill, a rule, or a numeral at 20 px or larger only
- White text on white; white copy appears only on the blue cover panel, the blue question block, the dark comparison head, and the blue closing block
- Body copy above 16 px inside the content or takeaway areas; the takeaway rail holds one short statement, not a paragraph
