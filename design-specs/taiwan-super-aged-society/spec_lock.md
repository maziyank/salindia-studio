<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- primary_language: zh-Hant-TW
- audience: General public attending a public lecture, who have lived experience of population aging but are unfamiliar with statistical terms such as population projections and dependency ratios
- objective: Clearly explain the definition of a super-aged society and the time gap by which Taiwan crosses three thresholds, use the NDC projections to explain the mechanisms of births, life expectancy, and age structure, then connect to labor, caregiving, and published policy directions, so that listeners can state that Taiwan crosses 20% by the end of 2025 and that going from 14% to 20% takes only 7 years, and understand the structural changes that follow
- core_message: 20% is not the endpoint: Taiwan is aging faster than most countries, and what changes next is the entire structure of birth, work, and caregiving
- consumption_mode: balanced

## mode
- mode: custom
- mode_references: pyramid, instructional
- mode_behavior: Each page title is the page's single leading judgment sentence, and the subtitle gives the key number and comparison in one line; the whole deck advances in the learning order of "threshold -> cause -> structure -> impact -> published responses," defining terms before using them, keeping parallel concepts identical in form and depth; every data page states its source and projection scenario.

## visual_style
- visual_style: custom
- visual_style_references: data-journalism, editorial
- visual_style_behavior: A data-journalism layout on warm white paper: charts are the spine of the page, and text wraps around the charts rather than being boxed into cards; division is made with hairline rules, column rules, and a horizontal scale ruler running across, key numbers are set in column-width-scale large type, and the source line is fixed at the page bottom. Brick red marks only thresholds, the elderly population, and key years; deep blue carries the main body and working age; sage green carries births and the young; shadows are almost never used, and depth comes only from the image's tonal treatment and cutout shapes.

## colors
- background: #F6F3EC
- secondary_bg: #ECE6DA
- primary: #1F3A5F
- accent: #B5462F
- secondary_accent: #5E8C6A
- body_text: #1E232B
- secondary_text: #5A6270
- divider: #D5CCBC
- grid: #E3DCCF
- surface: #FFFFFF
- image_rendering: custom
- image_rendering_references: screen-print
- image_rendering_behavior: The image is composed of 2-4 flat color blocks, with forms as clean cutout silhouettes whose edges carry a slight handmade feel, with no gradients; transition areas use halftone dots of varying density, and the whole is covered with roughly 12% paper grain and slight misregistration. The subject is Taiwanese everyday street scenes and people (the elderly, children, caregivers), composed with large areas of whitespace and geometric framing. No text, numbers, signage lettering, or logos appear in the image.

## typography
- font_family: 'Segoe UI', 'Microsoft JhengHei', sans-serif
- title_family: 'Segoe UI', 'Microsoft JhengHei', sans-serif
- body_family: 'Segoe UI', 'Microsoft JhengHei', sans-serif
- body: 24
- title: 40
- subtitle: 30
- annotation: 18
- lead: 28
- footnote: 14
- cover_title: 72
- hero: 88

## icons
- library: tabler-filled
- inventory: tabler-filled/user, tabler-filled/man, tabler-filled/woman, tabler-filled/baby-carriage, tabler-filled/briefcase, tabler-filled/school, tabler-filled/medical-cross, tabler-filled/heart, tabler-filled/home, tabler-filled/hourglass, tabler-filled/external-link, tabler-filled/file-analytics, tabler-filled/flag, tabler-filled/bed

## images
- cover: images/cover_street_duotone.jpg | source=ai | crop=adaptive
- hands: images/hands_generations.jpg | source=ai | crop=adaptive
- care: images/care_home.jpg | source=ai | crop=adaptive

## page_rhythm
- P01: anchor
- P02: breathing
- P03: dense
- P04: dense
- P05: dense
- P06: anchor
- P07: dense
- P08: dense
- P09: dense
- P10: dense
- P11: dense
- P12: breathing
- P13: dense
- P14: dense
- P15: anchor

## page_visualizations
- P05: table/metric_table
- P07: chart/line_chart
- P08: chart/butterfly_chart
- P09: chart/butterfly_chart
- P10: chart/stacked_bar_chart
- P11: chart/stacked_bar_chart

## pptx_structure
- mode: flat

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
