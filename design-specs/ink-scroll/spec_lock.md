<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- primary_language: zh-CN
- audience: General cultural audiences interested in Chinese art and history, most of whom have only seen a small section of this painting
- objective: Let listeners "see" this painting and retell three things (finished at age eighteen in half a year, five layers of mineral pigments built up, first fully unrolled in 2017), and keep "go see it when it is shown again, and look slowly" in mind
- core_message: A scroll of nearly twelve meters of blue-green is the work of half a year by an eighteen-year-old youth, and also a relay of countless hands over nine hundred years; it is rarely opened, and is worth your waiting once and looking once
- consumption_mode: presentation

## mode
- mode: custom
- mode_references: narrative
- mode_behavior: Uses narrative's situation-tension-turn-recollection-invitation as the sole skeleton: P01-P02 the familiar world, P03-P04 tension, P05-P06 the person and the craft, P07-P08 visual evidence, P09 the most restrained turn, P10-P11 recollection, P12 today, P13 invitation, P14 sources; titles are sentences that drive the beat, and each page has one dominant element.

## visual_style
- visual_style: custom
- visual_style_references: ink-wash
- visual_style_behavior: Adopts ink-wash's discipline of silk-paper whitespace, minimal decoration, and a single seal as the focal point, replacing near-monochrome ink with blue-green heavy mineral color: azurite as the primary color block and large type, malachite as the second color band, ochre as the backing ground and transition, and cinnabar appearing only in the seal and one point of emphasis; the carriers are a bleeding scroll viewport, silk-ground large type and seals, and mineral and painting-tool elements on transparent grounds; a single low horizontal line unifies the rhythm, with no card grids, rounded containers, or drop shadows; when text overlaps the painting, a same-hue scrim or a quiet area of the image is used.

## colors
- background: #F3ECDA
- secondary_bg: #10282C
- primary: #2B5C8A
- accent: #B5382B
- secondary_accent: #3F8F6C
- body_text: #1F2422
- secondary_text: #6E675B
- divider: #D8CDB2
- ochre: #A8734A
- surface: #FAF6EC
- scrim: #10282C
- image_rendering: custom
- image_rendering_references: watercolor
- image_rendering_behavior: The mineral-pigment texture of blue-green heavy color - ink lines lightly outlining forms, with volume built layer upon layer from the granular mineral colors of azurite, malachite, and ochre, the colors opaque with fine granulation and silk weave, and edges retaining a little watercolor-style bleed; no flat outlines and photographic texture, depth comes from the saturation difference between foreground and background, and no drop shadows are added.

## typography
- font_family: Microsoft YaHei, Arial, sans-serif
- title_family: KaiTi, Times New Roman, serif
- body_family: Microsoft YaHei, Arial, sans-serif
- display_family: KaiTi, Times New Roman, serif
- quote_family: KaiTi, Times New Roman, serif
- annotation_family: Microsoft YaHei, Arial, sans-serif
- body: 28
- title: 48
- subtitle: 36
- lead: 32
- annotation: 20
- footnote: 16
- display: 120
- quote: 34

## icons
- library: none
- inventory: none

## images
- scroll_start: images/scroll_start.jpg | source=web | crop=adaptive
- scroll_strip: images/scroll_strip.png | source=web | crop=no-crop
- scroll_section1: images/scroll_section1.jpg | source=web | crop=adaptive
- scroll_bridge: images/scroll_bridge.jpg | source=web | crop=adaptive
- scroll_river1_faded: images/scroll_river1_faded.png | source=web | crop=adaptive
- scroll_end: images/scroll_end.jpg | source=web | crop=adaptive
- obj_azurite: images/obj_azurite.png | source=slice | crop=no-crop
- obj_malachite: images/obj_malachite.png | source=slice | crop=no-crop
- obj_ochre: images/obj_ochre.png | source=slice | crop=no-crop
- obj_dish: images/obj_dish.png | source=slice | crop=no-crop
- obj_brush: images/obj_brush.png | source=slice | crop=no-crop
- obj_seal: images/obj_seal.png | source=slice | crop=no-crop
- obj_scroll: images/obj_scroll.png | source=slice | crop=no-crop
- obj_pine: images/obj_pine.png | source=slice | crop=no-crop
- fig_painter_desk: images/fig_painter_desk.png | source=slice | crop=no-crop
- fig_painter_scroll: images/fig_painter_scroll.png | source=slice | crop=no-crop
- fig_visitor: images/fig_visitor.png | source=slice | crop=no-crop
- word_qianli: images/word_qianli.png | source=slice | crop=no-crop

## page_visualizations
- P06: table/record_table

## page_rhythm
- P01: anchor
- P02: breathing
- P03: dense
- P04: dense
- P05: dense
- P06: dense
- P07: breathing
- P08: dense
- P09: breathing
- P10: dense
- P11: breathing
- P12: dense
- P13: anchor
- P14: dense

## pptx_structure
- mode: flat
- template_reuse_scope: style

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
