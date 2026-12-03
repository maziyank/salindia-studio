<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- primary_language: id-ID
- audience: Senior leadership, external stakeholders, and public audiences who will read the message as much as hear it.
- objective: Deliver a policy statement or reform narrative in a written voice, with one clear argument per page and a narrow margin that keeps the text measure tight.
- core_message: Say one thing well; let the type carry the argument.
- consumption_mode: reflective

## mode
- mode: custom
- mode_references: keynote-statement, policy-speech
- mode_behavior: A yellow masthead band and a single black hairline frame every page; the same header geometry supports an index list, a blue statement divider, a dense content page, a pull quote, and a two-column spread.

## visual_style
- visual_style: custom
- visual_style_references: editorial-print, literary-minimal, government-report
- visual_style_behavior: White canvas, 40 px margins, and short text measures; Georgia carries the voice and Arial carries the data; yellow marks the page edge and blue marks the institution.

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
- title_family: Georgia, serif
- body_family: Arial, Helvetica, sans-serif
- display_family: Georgia, serif
- chapter_title_family: Georgia, serif
- chapter_number_family: Georgia, serif
- quote_family: Georgia, serif
- body: 14
- title: 40
- subtitle: 20
- annotation: 11
- footnote: 11
- display: 64
- chapter_title: 48
- chapter_number: 150
- quote: 32
- hero_number: 48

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
- P05: breathing
- P06: dense
- P07: anchor

## pptx_structure
- mode: structured
- template_reuse_scope: layout
- template_adherence: strict

## pptx_masters
- kemenkeu_editorial_cover_master: Kemenkeu Editorial Cover
- kemenkeu_editorial_master: Kemenkeu Editorial

## pptx_layouts
- cover: kemenkeu_editorial_cover_master | Cover | template:01_cover
- toc: kemenkeu_editorial_master | Contents Index | template:02_toc
- chapter: kemenkeu_editorial_master | Statement Divider | template:03_chapter
- content: kemenkeu_editorial_master | Editorial Content | template:04_content
- content_quote: kemenkeu_editorial_master | Pull Quote | template:04a_content_quote
- content_columns: kemenkeu_editorial_master | Two Columns | template:04b_content_columns
- ending: kemenkeu_editorial_cover_master | Closing | template:05_ending

## page_pptx_layouts
- P01: cover
- P02: toc
- P03: chapter
- P04: content
- P05: content_quote
- P06: content_columns
- P07: ending

## page_layouts
- P01: 01_cover
- P02: 02_toc
- P03: 03_chapter
- P04: 04_content
- P05: 04a_content_quote
- P06: 04b_content_columns
- P07: 05_ending

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
- Yellow text on white; yellow is a band, a rule, or a block behind black text only
- Serif type in yellow
