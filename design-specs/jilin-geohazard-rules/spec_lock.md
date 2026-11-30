<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- primary_language: zh-CN
- audience: Project management personnel from natural resources authorities at the provincial, municipal, and county levels, and from participating units such as survey, design, construction, and supervision organizations
- objective: Interpret page by page the background, basis, framework, regulatory content, and features of the "Administrative Measures for Geological Hazard Treatment Engineering Projects of Jilin Province," so that listeners understand the procedures and time limits of registry entry, implementation, acceptance, and maintenance, and can find their own unit's responsibilities
- core_message: The "Measures" standardize geological hazard treatment engineering project management into a complete set of operating procedures from registry entry, implementation, and acceptance to operational maintenance and whole-process supervision
- consumption_mode: balanced

## mode
- mode: custom
- mode_references: briefing
- mode_behavior: Briefing is the sole foundation: neutral, complete, and searchable page by page; the 20 pages of the source draft correspond one to one, with order and text unchanged verbatim, page titles follow the source draft's chapter-style topical titles, peer articles share the same form and weight, and emphasis is strengthened only on the keywords, time limits, and prohibitions already marked in the source draft, without creating conclusion sentences.

## visual_style
- visual_style: custom
- visual_style_behavior: A government-regulation manual: white paper; the header has a dark topical title on the left, a blue chapter tag, and a circular department emblem at the top right, and the left segment of the thin divider below the header carries a blue mountain-ridge motif; article headings use a full-width blue band (white text, yellow-highlighted keywords); parallel articles use same-size light-blue panels or numbered rows, with numbers rendered as large blue numerals or circular number plates; processes and time limits use numbered tracks with connector lines; 6px small corner radius, with a slight drop shadow only on screenshot cards; two levels of emphasis: bold blue for keywords, bold red for time limits, prohibitions, and key conclusions; screenshots are presented as white-bordered cards, and clip art keeps its original look with a thin frame added.

## colors
- background: #FFFFFF
- secondary_bg: #EEF4FB
- primary: #0070C0
- accent: #D7141A
- secondary_accent: #E07A1F
- body_text: #1F2328
- secondary_text: #5A6472
- divider: #C9D6E5
- title_text: #0B2A5B
- highlight: #FFC000
- panel_edge: #5B9BD5

## typography
- font_family: "Microsoft YaHei", Arial, sans-serif
- title_family: "Microsoft YaHei", Arial, sans-serif
- body_family: "Microsoft YaHei", Arial, sans-serif
- numeral_family: Arial, "Microsoft YaHei", sans-serif
- body: 24
- title: 36
- subtitle: 28
- annotation: 18
- cover_title: 56
- lead: 26
- numeral: 32
- footnote: 14

## icons
- library: tabler-filled
- inventory: tabler-filled/book, tabler-filled/database, tabler-filled/building-bridge-2, tabler-filled/clipboard-check, tabler-filled/shield-check, tabler-filled/eye, tabler-filled/file-text, tabler-filled/scale, tabler-filled/zoom-check, tabler-filled/calendar, tabler-filled/clock, tabler-filled/archive, tabler-filled/list-check, tabler-filled/writing-sign, tabler-filled/map-pin, tabler-filled/circle-check, tabler-filled/mountain, tabler-filled/rosette, tabler-filled/flag, tabler-filled/alert-triangle, tabler-filled/briefcase

## images
- logo: images/1.jpeg | source=user | crop=adaptive
- p03_notice: images/2.png | source=user | crop=no-crop
- p04_gov: images/3.png | source=user | crop=adaptive
- p04_mnr: images/4.png | source=user | crop=no-crop
- p04_flk: images/5.png | source=user | crop=no-crop
- p07_procure: images/6.jpeg | source=user | crop=no-crop
- p07_lifelong: images/7.jpeg | source=user | crop=no-crop
- p12_subcontract: images/8.jpeg | source=user | crop=no-crop

## page_rhythm
- P01: anchor
- P02: anchor
- P03: dense
- P04: dense
- P05: dense
- P06: dense
- P07: dense
- P08: dense
- P09: dense
- P10: dense
- P11: dense
- P12: breathing
- P13: dense
- P14: dense
- P15: dense
- P16: dense
- P17: dense
- P18: breathing
- P19: dense
- P20: anchor

## pptx_structure
- mode: flat

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
- Do not change a single word of the content, and do not change the number of pages or page order (user)
