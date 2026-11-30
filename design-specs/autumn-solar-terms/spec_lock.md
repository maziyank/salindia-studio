<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1080 1920
- format: Story/Vertical

## communication
- primary_language: zh-CN
- audience: Ordinary readers with a mild interest in traditional culture who are used to reading vertically on mobile, can name the six autumn solar terms but are unsure of their dates, and have never read the original text of the 72 pentads
- objective: Break autumn into six stations with exact dates and provide the complete original text of the three pentads, so readers can recount the six solar terms and their dates in order, remember at least one pentad line, and actually do one thing when the next solar term arrives
- core_message: Autumn is not one solid block; it has six days that can each be lived separately - pick one and live it through once
- consumption_mode: balanced

## mode
- mode: showcase

## visual_style
- visual_style: sketch-notes

## colors
- background: #FBF6EA
- secondary_bg: #F1E5CE
- primary: #A8502A
- accent: #E39A1F
- secondary_accent: #6F8C5A
- body_text: #33302A
- secondary_text: #6B6355
- divider: #D8C9AC
- block_shade: #EDE0C6
- image_rendering: sketch-notes

## typography
- font_family: Microsoft YaHei
- title_family: KaiTi
- body_family: Microsoft YaHei
- display_family: KaiTi
- caption_family: Microsoft YaHei
- annotation_family: Microsoft YaHei
- footnote_family: Microsoft YaHei
- body: 56
- title: 100
- cover_title: 160
- display: 128
- subtitle: 72
- lead: 68
- caption: 40
- annotation: 44
- footnote: 32

## icons
- library: tabler-outline
- stroke_width: 2
- inventory: tabler-outline/calendar-event, tabler-outline/leaf, tabler-outline/wind, tabler-outline/droplet, tabler-outline/sun, tabler-outline/moon, tabler-outline/snowflake, tabler-outline/cloud, tabler-outline/bowl, tabler-outline/cup, tabler-outline/wheat, tabler-outline/egg, tabler-outline/mountain, tabler-outline/flame, tabler-outline/link, tabler-outline/feather, tabler-outline/fish, tabler-outline/plant

## images
- let_cover: images/let_cover.png | source=slice | crop=no-crop
- let_liqiu: images/let_liqiu.png | source=slice | crop=no-crop
- let_chushu: images/let_chushu.png | source=slice | crop=no-crop
- let_bailu: images/let_bailu.png | source=slice | crop=no-crop
- let_qiufen: images/let_qiufen.png | source=slice | crop=no-crop
- let_hanlu: images/let_hanlu.png | source=slice | crop=no-crop
- let_shuangjiang: images/let_shuangjiang.png | source=slice | crop=no-crop
- let_seal: images/let_seal.png | source=slice | crop=no-crop
- term_liqiu: images/term_liqiu.png | source=slice | crop=no-crop
- term_chushu: images/term_chushu.png | source=slice | crop=no-crop
- term_bailu: images/term_bailu.png | source=slice | crop=no-crop
- term_qiufen: images/term_qiufen.png | source=slice | crop=no-crop
- term_hanlu: images/term_hanlu.png | source=slice | crop=no-crop
- term_shuangjiang: images/term_shuangjiang.png | source=slice | crop=no-crop
- ph_coolwind: images/ph_coolwind.png | source=slice | crop=no-crop
- ph_cicada: images/ph_cicada.png | source=slice | crop=no-crop
- ph_goose: images/ph_goose.png | source=slice | crop=no-crop
- ph_swallow: images/ph_swallow.png | source=slice | crop=no-crop
- ph_chrysanthemum: images/ph_chrysanthemum.png | source=slice | crop=no-crop
- ph_frost: images/ph_frost.png | source=slice | crop=no-crop
- decor_star: images/decor_star.png | source=slice | crop=no-crop
- decor_arrow: images/decor_arrow.png | source=slice | crop=no-crop
- decor_route: images/decor_route.png | source=slice | crop=no-crop
- decor_ribbon: images/decor_ribbon.png | source=slice | crop=no-crop
- food_watermelon: images/food_watermelon.png | source=slice | crop=no-crop
- food_duck: images/food_duck.png | source=slice | crop=no-crop
- food_longan: images/food_longan.png | source=slice | crop=no-crop
- food_qiucai: images/food_qiucai.png | source=slice | crop=no-crop
- food_sesame: images/food_sesame.png | source=slice | crop=no-crop
- food_persimmon: images/food_persimmon.png | source=slice | crop=no-crop

## page_visualizations
- P12: table/record_table

## page_rhythm
- P01: anchor
- P02: breathing
- P03: anchor
- P04: dense
- P05: dense
- P06: breathing
- P07: dense
- P08: dense
- P09: breathing
- P10: dense
- P11: dense
- P12: dense
- P13: anchor
- P14: anchor

## pptx_structure
- mode: flat

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
- The hand-drawn feel of sketch-notes relies on `<path>` wobbly lines with uneven points; do not use `<rect rx>` to imitate hand drawing (user)
- A light paper grain may be added to the paper ground, but no drop shadows and no gradients (user)
- Write font-family as a single specific name, not a comma stack (user)
- Platform safe area: keep ideograms/titles/CTA within y=120..1740 on the story canvas (user)
