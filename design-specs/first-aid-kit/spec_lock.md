<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1242 1660
- format: Xiaohongshu

## communication
- primary_language: zh-CN
- audience: Xiaohongshu readers in ordinary mainland Chinese households (non-medical), mostly people with children or elderly at home who want to stock a first-aid kit in one go
- objective: Enable readers to stock a first-aid kit following the four-category skeleton, clear out red mercurochrome, purple gentian violet, and expired medicines, settle on a fixed location and a 3-month check point, and follow the procedure when dealing with a cut or a burn
- core_message: A first-aid kit is not a stockpile of medicine, but "bleeding control and bandaging + disinfection + common medicines + tools" all four complete, in a fixed location, checked every 3 months
- consumption_mode: text

## mode
- mode: custom
- mode_references: instructional
- mode_behavior: Advances in the learning order of "skeleton first, then expand category by category, then correct errors, then implement, and finally two on-the-spot procedures plus a summary table"; page titles state what that page teaches rather than making claims; the four peer categories are expanded in parallel with the same shape and the same depth; each procedure gives the action first, then the parameters, then the contraindication note, and the note always sits beside the step it explains.

## visual_style
- visual_style: custom
- visual_style_references: sketch-notes, editorial
- visual_style_behavior: sketch-notes provides the texture - warm cream paper ground, black ink outlines with a slight hand tremor, soft color blocks that slightly overflow the outlines, sparse hand-drawn decorations and wavy arrows, entirely flat with no drop shadows; editorial provides the vertical hierarchy - kicker, hairline dividers, a vertical scale running the full page, oversized sequence numbers or figures as anchors, uneven asymmetric zones. Shapes and texture belong to the hand-drawn, order and hierarchy to editorial typesetting.

## colors
- background: #FBF6EC
- secondary_bg: #F2E8D5
- primary: #1F6F5C
- accent: #D94F3D
- secondary_accent: #E8A33D
- body_text: #2B2A26
- secondary_text: #6B6558
- divider: #D9CDB8
- surface: #FFFDF7
- block_shade: #EFE3CC
- positive: #3F8F5B
- warning: #E8A33D
- negative: #C0392B
- image_rendering: custom
- image_rendering_references: sketch-notes
- image_rendering_behavior: Hand-drawn instructional note style - black ink outlines with a slight hand tremor, color blocks derived from the three roles of ink green, warm orange, and first-aid red into low-saturation soft flat fills that slightly overflow the outlines, and paper surfaces with 8-12% paper texture; completely flat, with no drop shadows and no gradients; a very small amount of hand-drawn small decoration. All nine images share the same line weight and the same color misregistration amount.

## typography
- font_family: Microsoft YaHei, Arial, sans-serif
- title_family: SimHei, Arial Black, sans-serif
- body_family: Microsoft YaHei, Arial, sans-serif
- display_family: SimHei, Arial Black, sans-serif
- hero_number_family: SimHei, Arial Black, sans-serif
- annotation_family: Microsoft YaHei, Arial, sans-serif
- footnote_family: Microsoft YaHei, Arial, sans-serif
- body: 44
- title: 80
- subtitle: 56
- annotation: 32
- display: 128
- hero_number: 96
- lead: 52
- kicker: 36
- step_number: 48
- table_cell: 36
- footnote: 26

## icons
- library: tabler-outline
- stroke_width: 2
- inventory: tabler-outline/first-aid-kit, tabler-outline/bandage, tabler-outline/vaccine-bottle, tabler-outline/pills, tabler-outline/thermometer, tabler-outline/scissors, tabler-outline/droplet, tabler-outline/flame, tabler-outline/alert-triangle, tabler-outline/trash, tabler-outline/calendar-repeat, tabler-outline/clock-hour-3, tabler-outline/phone-call, tabler-outline/ban, tabler-outline/hand-stop, tabler-outline/mask, tabler-outline/shield-check, tabler-outline/cut, tabler-outline/tools, tabler-outline/bottle, tabler-outline/stethoscope, tabler-outline/medical-cross, tabler-outline/snowflake, tabler-outline/bath, tabler-outline/clipboard-list, tabler-outline/home, tabler-outline/bulb, tabler-outline/emergency-bed, tabler-outline/circle-number-1, tabler-outline/circle-number-2, tabler-outline/circle-number-3, tabler-outline/circle-number-4, tabler-outline/circle-number-5, tabler-outline/arrow-narrow-right

## images
- p01: images/cover_kit.jpg | source=ai | crop=adaptive
- p02_bandage: images/kit_bandage.jpg | source=slice | crop=no-crop
- p02_antiseptic: images/kit_antiseptic.jpg | source=slice | crop=no-crop
- p02_medicine: images/kit_medicine.jpg | source=slice | crop=no-crop
- p02_tools: images/kit_tools.jpg | source=slice | crop=no-crop
- p05_old_drugs: images/no_old_drugs.jpg | source=slice | crop=no-crop
- p06_storage: images/kit_storage.jpg | source=slice | crop=no-crop
- p07_press: images/cut_press.jpg | source=slice | crop=no-crop
- p08_water: images/burn_water.jpg | source=slice | crop=no-crop

## page_rhythm
- P01: anchor
- P02: anchor
- P03: dense
- P04: dense
- P05: dense
- P06: dense
- P07: dense
- P08: dense
- P09: anchor

## page_visualizations
- P09: table/record_table

## pptx_structure
- mode: flat

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
- Illustrations should be hand-drawn-feel AI illustrations, not photographed images (user)
