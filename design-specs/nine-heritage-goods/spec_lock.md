<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1080 1080
- format: Moments/Instagram

## communication
- primary_language: zh-CN
- audience: Ordinary Chinese readers who scroll past a nine-grid post on WeChat Moments, interested in old objects and Shanghai manufacturing but unfamiliar with specific years and manufacturers
- objective: Have each image stand on its own to explain one heritage Chinese good's year, place of origin, and the reason it became popular at the time, and distill the nostalgia into how it can still be encountered today; after viewing, readers can state the birth year and place of origin of several of them and know which are still available to buy or see today
- core_message: Most of these nine Chinese goods from 1935-1972 are still in production, still on shelves, and still in museums, and can still be encountered today
- consumption_mode: balanced

## mode
- mode: showcase

## visual_style
- visual_style: vintage-poster

## colors
- background: #F4E7CE
- secondary_bg: #E3CFA4
- primary: #B3402F
- accent: #E0952B
- secondary_accent: #2F6B5E
- body_text: #2A2420
- secondary_text: #6B5C4A
- divider: #C3AC80
- image_rendering: vintage-poster

## typography
- font_family: Microsoft YaHei
- title_family: SimHei
- body_family: Microsoft YaHei
- numeral_family: SimHei
- body: 30
- title: 54
- subtitle: 38
- lead: 36
- annotation: 22
- footnote: 18
- numeral: 88

## icons
- library: chunk-filled
- inventory: icons/chunk-filled/calendar.svg, icons/chunk-filled/factory.svg, icons/chunk-filled/fire.svg, icons/chunk-filled/shop.svg, icons/chunk-filled/trophy.svg

## images
- p01_word: images/word_cover.png | source=slice | crop=no-crop
- p01_stamp: images/deco_stamp.png | source=slice | crop=no-crop
- p02_word: images/word_huili.png | source=slice | crop=no-crop
- p02_good: images/good_shoe.png | source=slice | crop=no-crop
- p03_word: images/word_yongjiu.png | source=slice | crop=no-crop
- p03_good: images/good_bike.png | source=slice | crop=no-crop
- p03_rays: images/deco_rays.png | source=slice | crop=no-crop
- p04_word: images/word_guangming.png | source=slice | crop=no-crop
- p04_good: images/good_icebrick.png | source=slice | crop=no-crop
- p04_sun: images/deco_sun.png | source=slice | crop=no-crop
- p05_word: images/word_shanghai.png | source=slice | crop=no-crop
- p05_good: images/good_watch.png | source=slice | crop=no-crop
- p06_word: images/word_dabaitu.png | source=slice | crop=no-crop
- p06_good: images/good_candy.png | source=slice | crop=no-crop
- p06_badge: images/deco_badge.png | source=slice | crop=no-crop
- p07_word: images/word_yingxiong.png | source=slice | crop=no-crop
- p07_good: images/good_pen.png | source=slice | crop=no-crop
- p08_word: images/word_haiou.png | source=slice | crop=no-crop
- p08_good: images/good_camera.png | source=slice | crop=no-crop
- p09_word: images/word_hudie.png | source=slice | crop=no-crop
- p09_good: images/good_sewing.png | source=slice | crop=no-crop
- p10_word: images/word_hongdeng.png | source=slice | crop=no-crop
- p10_good: images/good_radio.png | source=slice | crop=no-crop

## page_rhythm
- P01: anchor
- P02: dense
- P03: dense
- P04: breathing
- P05: dense
- P06: dense
- P07: breathing
- P08: dense
- P09: dense
- P10: breathing
- P11: anchor

## pptx_structure
- mode: flat

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
- Large flat fills in a limited palette, rounded geometry, slightly off-axis placement, and halftone dots or paper grain via native patterns; no gradients and no drop shadows (user)
- Write font-family as a single specific name, not a comma stack (user)
- If it cannot be found, write NO DATA; do not fabricate (user)
