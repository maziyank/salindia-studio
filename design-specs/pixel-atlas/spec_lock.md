<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- primary_language: zh-CN
- audience: General viewers interested in food culture, with no background in catering or local gazetteers
- objective: Present 11 regional breakfasts as equal-weight illustrated-atlas entries, covering region, main ingredients, era, flavor, and how to eat, so that viewers can identify each entry and state its key features, while distinguishing which numbers have sources and which show NO DATA
- core_message: Chinese breakfasts are 11 region-specific calling cards that each stand on their own, sharing a common thread of a carbohydrate staple, a bowl of hot soup, and made-to-order eating
- consumption_mode: balanced

## mode
- mode: custom
- mode_references: briefing
- mode_behavior: Uses briefing's neutral, complete skeleton to make an illustrated atlas - page titles are entry names rather than claims, the 11 entry pages are fully identical in shape and weight, each page only states what is on display, and there is no conclusion page.

## visual_style
- visual_style: custom
- visual_style_references: pixel-art
- visual_style_behavior: Strict pixel grid, no anti-aliasing, blocky outlines, square corners with zero radius; a dark night-blue ground plus a tiled zone at the bottom, entry pages frame the content area with HUD corner brackets, divide columns with stepped pixel dividers, and highlight the current entry on an 11-cell atlas progress bar at the bottom; large sprites press on the left with whitespace left open, and light and dark are layered only through a palette of bright tops and dark bottoms.

## colors
- background: #1A1C2C
- secondary_bg: #2B2F4A
- primary: #EF8A3C
- accent: #FFCD4D
- secondary_accent: #41A6B5
- body_text: #F4F0E6
- secondary_text: #A0A8C0
- divider: #4A5578
- surface: #232741
- grid: #3A4266
- outline: #0F1020
- block_shade: #C25A22
- positive: #7BD455
- negative: #E4453A
- image_rendering: custom
- image_rendering_references: pixel-art
- image_rendering_behavior: Strict 8-bit pixel grid, zero anti-aliasing, consistent pixel size; a retro palette of no more than 14 colors, blocky silhouettes with 1-pixel dark outlines; depth only through bright-top/dark-bottom layering, with no gradients, no blur, and no drop shadows; orthogonal or slightly top-down views, with no perspective vanishing point.

## typography
- font_family: Microsoft YaHei
- title_family: Microsoft YaHei
- body_family: Microsoft YaHei
- display_family: Microsoft YaHei
- data_family: Consolas
- index_family: Consolas
- annotation_family: Microsoft YaHei
- footnote_family: Microsoft YaHei
- body: 24
- title: 44
- subtitle: 32
- lead: 30
- display: 64
- data: 20
- index: 40
- annotation: 18
- footnote: 16

## icons
- library: none
- inventory: none

## images
- letter_title: images/letter_title.png | source=slice | crop=no-crop
- letter_kaichi: images/letter_kaichi.png | source=slice | crop=no-crop
- letter_complete: images/letter_complete.png | source=slice | crop=no-crop
- dish_doujiao: images/dish_doujiao.png | source=slice | crop=no-crop
- dish_jianbing: images/dish_jianbing.png | source=slice | crop=no-crop
- dish_sidajingang: images/dish_sidajingang.png | source=slice | crop=no-crop
- dish_reganmian: images/dish_reganmian.png | source=slice | crop=no-crop
- dish_changfen: images/dish_changfen.png | source=slice | crop=no-crop
- dish_changshafen: images/dish_changshafen.png | source=slice | crop=no-crop
- dish_xiaomian: images/dish_xiaomian.png | source=slice | crop=no-crop
- dish_roujiamo: images/dish_roujiamo.png | source=slice | crop=no-crop
- dish_niuroumian: images/dish_niuroumian.png | source=slice | crop=no-crop
- dish_xiaoguomixian: images/dish_xiaoguomixian.png | source=slice | crop=no-crop
- dish_kaobaozi: images/dish_kaobaozi.png | source=slice | crop=no-crop
- dish_naicha: images/dish_naicha.png | source=slice | crop=no-crop
- dish_doufunao: images/dish_doufunao.png | source=slice | crop=no-crop
- prop_bowl: images/prop_bowl.png | source=slice | crop=no-crop
- prop_chopsticks: images/prop_chopsticks.png | source=slice | crop=no-crop
- prop_steamer: images/prop_steamer.png | source=slice | crop=no-crop
- prop_cup: images/prop_cup.png | source=slice | crop=no-crop
- prop_copperpot: images/prop_copperpot.png | source=slice | crop=no-crop
- prop_spoon: images/prop_spoon.png | source=slice | crop=no-crop
- hud_chili: images/hud_chili.png | source=slice | crop=no-crop
- hud_coin: images/hud_coin.png | source=slice | crop=no-crop
- hud_clock: images/hud_clock.png | source=slice | crop=no-crop
- hud_rice: images/hud_rice.png | source=slice | crop=no-crop
- hud_steam: images/hud_steam.png | source=slice | crop=no-crop
- hud_star: images/hud_star.png | source=slice | crop=no-crop
- hud_tile: images/hud_tile.png | source=slice | crop=no-crop
- hud_bracket: images/hud_bracket.png | source=slice | crop=no-crop
- hud_heart: images/hud_heart.png | source=slice | crop=no-crop
- scene_stall: images/scene_stall.png | source=slice | crop=no-crop
- scene_signboard: images/scene_signboard.png | source=slice | crop=no-crop
- scene_steamcloud: images/scene_steamcloud.png | source=slice | crop=no-crop
- scene_ground: images/scene_ground.png | source=slice | crop=no-crop
- player_stand: images/player_stand.png | source=slice | crop=no-crop
- player_walk: images/player_walk.png | source=slice | crop=no-crop
- player_bowl: images/player_bowl.png | source=slice | crop=no-crop
- player_eat: images/player_eat.png | source=slice | crop=no-crop
- player_cheer: images/player_cheer.png | source=slice | crop=no-crop
- player_sit: images/player_sit.png | source=slice | crop=no-crop

## page_rhythm
- P01: anchor
- P02: breathing
- P03: dense
- P04: dense
- P05: dense
- P06: dense
- P07: dense
- P08: dense
- P09: dense
- P10: dense
- P11: dense
- P12: dense
- P13: dense
- P14: breathing
- P15: dense
- P16: anchor

## page_visualizations
- P15: table/record_table

## pptx_structure
- mode: flat

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
- Do not draw the outline of the map of China (do not show map boundaries in any form) (user)
- No gradients, no filters (user)
- Write only a single specific font name in font-family, no comma fallback stack (user)
- No web images (user)
- Do not overcrowd (user)
