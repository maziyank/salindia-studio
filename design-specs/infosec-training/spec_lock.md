<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- primary_language: zh-CN
- audience: Newly hired company employees (non-security professionals), who have signed a confidentiality agreement but have not yet encountered internal security policies
- objective: Make new employees acknowledge that their daily personal operations are the enterprise's risk exposure, learn executable actions in the order of accounts, data and devices, compliance red lines, and emergency reporting, and in the session state three legal red lines relevant to them, point out the flaws in a phishing email, and say to whom an anomaly should be reported within 4 hours
- core_message: The attacker's first-choice entry point is the employee, not the system; the law fines individuals and can also ban them from the industry; and timely reporting is an exemption clause, not the starting point of blame
- consumption_mode: balanced

## mode
- mode: custom
- mode_references: instructional, pyramid
- mode_behavior: The skeleton of the whole deck is instructional concept decomposition with a fixed teaching order, peer concepts are expanded in parallel with the same depth and structure, and the ending uses an in-session self-test to check comprehension; within each chapter, pyramid conclusion-first is borrowed, with titles written as judgment sentences rather than topic labels, evidence and legal provisions unfolded afterward, and the last page of each chapter closing with one executable "what you need to do."

## visual_style
- visual_style: custom
- visual_style_references: editorial, swiss-minimal, data-journalism
- visual_style_behavior: swiss-minimal handles the strict baseline grid, asymmetric column widths, large whitespace, and square corners with a single line weight; editorial handles the typographic hierarchy of kickers, thin rule lines, sidenote columns, pull quotes, and oversized numerals; data-journalism handles density organization on evidence pages - charts as the page's spine, full-bleed hero numbers, and a source line at the bottom of each page. Hierarchy is created by rule-line weight and solid color blocks, without shadows or glow; chapter pages invert the entire page to a solid deep-ink ground to carry the oversized numeral.

## colors
- background: #F7F4EE
- secondary_bg: #EBE6DC
- primary: #1F2A37
- accent: #C0392B
- secondary_accent: #1D6A73
- body_text: #232A31
- secondary_text: #5A6068
- divider: #D5CEC2
- surface: #FFFFFF
- grid: #E4DED3
- block_shade: #E0D9CC
- warning: #B26A00

## typography
- font_family: Microsoft YaHei, Arial, sans-serif
- title_family: SimSun, Cambria, serif
- body_family: Microsoft YaHei, Arial, sans-serif
- body: 24
- title: 44
- subtitle: 32
- annotation: 18
- cover_title: 88
- chapter_title: 56
- chapter_numeral: 160
- lead: 28
- data: 64
- footnote: 16

## icons
- library: chunk-filled
- inventory: chunk-filled/envelope, chunk-filled/fish, chunk-filled/triangle-exclamation, chunk-filled/shield-check, chunk-filled/key, chunk-filled/keyhole, chunk-filled/user, chunk-filled/users, chunk-filled/building, chunk-filled/eye, chunk-filled/clock, chunk-filled/hourglass-half-top, chunk-filled/phone, chunk-filled/comment, chunk-filled/magnifying-glass, chunk-filled/laptop, chunk-filled/wifi, chunk-filled/mobile, chunk-filled/floppy-disk, chunk-filled/arrow-up-from-bracket, chunk-filled/database, chunk-filled/book, chunk-filled/bug, chunk-filled/link, chunk-filled/circle-x, chunk-filled/circle-checkmark, chunk-filled/megaphone, chunk-filled/clipboard, chunk-filled/trash

## page_rhythm
- P01: anchor
- P02: anchor
- P03: anchor
- P04: dense
- P05: dense
- P06: dense
- P07: breathing
- P08: anchor
- P09: dense
- P10: dense
- P11: dense
- P12: dense
- P13: breathing
- P14: anchor
- P15: dense
- P16: breathing
- P17: dense
- P18: breathing
- P19: anchor
- P20: dense
- P21: dense
- P22: dense
- P23: dense
- P24: anchor
- P25: dense
- P26: dense
- P27: breathing
- P28: anchor

## page_visualizations
- P04: chart/pie_chart
- P05: chart/column_chart
- P06: table/record_table
- P09: table/comparison_matrix
- P12: chart/horizontal_bar_chart
- P16: chart/donut_chart
- P20: table/record_table
- P22: table/metric_table
- P26: table/record_table

## pptx_structure
- mode: flat

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
- Regulations and standards cite only publicly available official texts (Cybersecurity Law, Data Security Law, Personal Information Protection Law, GB/T 22239 Classified Protection 2.0, etc.) and mark the article numbers and years (user)
- Cases use only incidents publicly notified by regulators or CERT and mark the source and year (user)
