<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- primary_language: id-ID
- audience: Senior leadership, analysts, external stakeholders, and public readers who will read the material closely rather than skim it.
- objective: Present a long-form report or policy feature as a magazine spread: a strong masthead, a numbered feature opening, and text pages with a dominant lead, drop cap, pull quote, and running folio.
- core_message: One feature, told in print rhythm; the lead paragraph earns the page and the details follow.
- consumption_mode: reflective

## mode
- mode: custom
- mode_references: magazine-feature, editorial-print
- mode_behavior: A navy running head with gold rule frames every page; the feature opening puts an 88 px blue serif chapter number in its own left column with a gold separator rule; the body pages are single-measure text with a gold short rule, drop cap, and pull quote; the spread page alternates a narrow side column with a wide main column.

## visual_style
- visual_style: custom
- visual_style_references: magazine-editorial, editorial-print, government-report
- visual_style_behavior: White canvas, 48 px side margins, gold hairlines and navy running head; Georgia carries headlines, leads, and pull quotes while Arial carries standfirst, body, captions, and folio numbers; gold is only a rule or band, navy is the institution.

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
- feature_number_family: Georgia, serif
- lead_family: Georgia, serif
- drop_cap_family: Georgia, serif
- quote_family: Georgia, serif
- body: 13
- title: 38
- subtitle: 20
- lead: 20
- annotation: 11
- footnote: 10
- display: 56
- feature_number: 88
- drop_cap: 48
- quote: 24
- quote_display: 32
- standfirst: 17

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
- kemenkeu_magazine_cover_master: Kemenkeu Magazine Cover
- kemenkeu_magazine_master: Kemenkeu Magazine

## pptx_layouts
- cover: kemenkeu_magazine_cover_master | Magazine Cover | template:01_cover
- toc: kemenkeu_magazine_master | Contents | template:02_toc
- feature: kemenkeu_magazine_master | Feature Opening | template:03_feature
- content: kemenkeu_magazine_master | Feature Page | template:04_content
- content_lead: kemenkeu_magazine_master | Lead Page | template:04a_content_lead
- content_spread: kemenkeu_magazine_master | Sidebar Spread | template:04b_content_spread
- content_quote: kemenkeu_magazine_master | Pull Quote | template:04c_content_quote
- ending: kemenkeu_magazine_cover_master | Colophon | template:05_ending

## page_pptx_layouts
- P01: cover
- P02: toc
- P03: feature
- P04: content
- P05: content_lead
- P06: content_spread
- P07: content_quote
- P08: ending

## page_layouts
- P01: 01_cover
- P02: 02_toc
- P03: 03_feature
- P04: 04_content
- P05: 04a_content_lead
- P06: 04b_content_spread
- P07: 04c_content_quote
- P08: 05_ending

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
- Yellow text on white; yellow is a band, a rule, or a block behind black text only
- Serif type in yellow
- More than one dominant story per page; the feature pages keep a single text measure and push secondary facts to the sidebar
