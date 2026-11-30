<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- primary_language: zh-CN
- audience: Chinese-speaking viewers interested in space history but not specialist readers, who know the name "Apollo moon landing" and remember one or two photos, but cannot clearly say how many things actually happened over those four years
- objective: Use full-bleed photographs to establish presence and a few precise numbers to string 1968-1972 into a timeline; the success criterion is that viewers can retell the four key moments, state the photographer and the time of each photo, and realize that more than half a century has passed since the last departure from the lunar surface
- core_message: From December 21, 1968 to December 19, 1972, 1,459 days, humanity reached the Moon nine times, landed six times, twelve people walked on the lunar surface, and then no one ever returned
- consumption_mode: presentation

## mode
- mode: custom
- mode_references: narrative
- mode_behavior: Travels the four years with situation -> tension -> resolution - 1968 sets the stakes, 1969 delivers, 1970 collapses, 1971-72 concludes; page titles are written as sentences that advance the story rather than labels; tension pages and breathing pages alternate according to the needs of the plot, without mechanical rotation; people, moments, and equipment are the handholds, while the abstract "human feat" is not used as an argument.

## visual_style
- visual_style: custom
- visual_style_references: photo-editorial
- visual_style_behavior: Full-bleed photographs are the page's spine, and text only identifies, counts, and captions; decoration consists only of hairline rules, numbered chapter marks, and small-type captions, and no cards, icons, or decorative shadows compete with the photographs for attention. Composition rotates among four types - an L-shaped text zone, a title straddling the light-dark boundary of a photo, an edge-breaking floating caption card, and falling back to an editorial multi-column text page when there is no photo; two adjacent pages never repeat the same type. Whitespace is given to text and bleed to photos; the text side is always a quiet neutral dark tone, and rust orange falls only on numerals, thin lines, and one or two keywords. The whole deck is flat, and the only permitted gradient is a directional scrim for text overlay.

## colors
- background: #0B0E11
- secondary_bg: #161A20
- primary: #E9E4D9
- accent: #D2622B
- secondary_accent: #6E7B8A
- body_text: #DAD5CA
- secondary_text: #98A0A9
- divider: #39414A
- scrim: #06080B
- surface: #1E242B

## typography
- font_family: Arial, Microsoft YaHei
- title_family: Times New Roman, SimSun
- body_family: Arial, Microsoft YaHei
- display_family: Times New Roman, SimSun
- body: 30
- title: 54
- subtitle: 40
- display: 78
- annotation: 22
- footnote: 18

## icons
- library: none
- inventory: none

## page_rhythm
- P01: anchor
- P02: breathing
- P03: dense
- P04: breathing
- P05: breathing
- P06: dense
- P07: breathing
- P08: dense
- P09: breathing
- P10: breathing
- P11: dense
- P12: anchor
- P13: anchor

## pptx_structure
- mode: flat

## page_visualizations
- P11: table/record_table

## images
- p01: images/01_launch.jpg | source=web | crop=adaptive
- p02: images/02_earthrise.jpg | source=web | crop=adaptive
- p04: images/03_ladder.jpg | source=web | crop=adaptive
- p05: images/04_visor.jpg | source=web | crop=adaptive
- p06: images/05_bootprint.jpg | source=web | crop=adaptive
- p07: images/06_apollo13_sm_mono.jpg | source=web | crop=adaptive
- p09: images/07_irwin_rover.jpg | source=web | crop=adaptive
- p10: images/08_schmitt_boulder.jpg | source=web | crop=adaptive
- p12: images/09_blue_marble.jpg | source=web | crop=adaptive
- p13: images/10_apollo11_liftoff.jpg | source=web | crop=adaptive

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
- Do not generate AI images to pass as photographs (user)
- Do not stack multiple treatments on the same image (user)
- Do not downgrade for the sake of native (user)
