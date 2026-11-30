<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- primary_language: ja-JP
- audience: General audience members (citizens who have ridden the Shinkansen but do not know the technical or statistical details)
- objective: Look back on 60 years with verifiable figures, show the mechanisms by which speed, frequency, punctuality, and safety were stacked up, enable the audience to explain key figures in connection with those mechanisms, and distinguish the announced plans for the Chuo Shinkansen from the points still undetermined
- core_message: The 60 years of the Tokaido Shinkansen are 60 years of simultaneously building up speed, frequency, punctuality, and safety, and the next 60 years mark the stage of doubling that main artery
- consumption_mode: presentation

## mode
- mode: custom
- mode_references: narrative
- mode_behavior: Begin with the moment of departure in 1964; in the three chapters of speed, then frequency, then safety, show one decisive figure at each chapter's climax before explaining the mechanism; finally, honestly present the undetermined points of the next 60 years and close with the question of doubling. Titles are judgment statements that advance the story by one step.

## visual_style
- visual_style: custom
- visual_style_references: vintage-poster
- visual_style_behavior: A Showa-era commemorative poster. On a cream paper ground, layer a few large flat indigo blocks, vermilion sun discs, and ochre bands, creating retro tension with rounded-corner geometric shapes and slightly slanted bands. Place numerals at poster scale at a single focal point, adding sources and years with thin double rules and round badges. Overlay halftone dots and paper grain at low opacity, creating depth through overlapping rather than shadows or gradients. Headlines in Mincho, body in Gothic, giant numerals in ultra-bold sans-serif.

## colors
- background: #F3ECDD
- secondary_bg: #E6DCC6
- primary: #1F3F74
- accent: #C8442C
- secondary_accent: #D9A33A
- body_text: #22262E
- secondary_text: #5E5A52
- divider: #C7B99D
- image_rendering: custom
- image_rendering_references: vintage-poster
- image_rendering_behavior: Draw with simplified flat blocks like a 1960s travel poster, with thick outlines that retain a handmade feel and rounded corners. Overlay halftone at 10-15% on the limited flat colors of indigo, vermilion, ochre, and cream, using slight misregistration and paper grain to convey the age of the print. Reduce mountains, sun, viaducts, and trains to symbolic shapes, creating depth through overlapping rather than shadows. Do not draw text, numerals, corporate logos, or emblems.

## typography
- font_family: 'Segoe UI', 'Yu Gothic', sans-serif
- title_family: 'Times New Roman', 'Yu Mincho', serif
- body_family: 'Segoe UI', 'Yu Gothic', sans-serif
- display_family: 'Arial Black', 'Yu Gothic', sans-serif
- kpi_family: 'Arial Black', 'Yu Gothic', sans-serif
- body: 28
- title: 48
- subtitle: 34
- annotation: 22
- lead: 32
- footnote: 16
- cover_title: 96
- display: 132
- kpi: 64

## icons
- library: chunk-filled
- inventory: chunk-filled/train, chunk-filled/clock, chunk-filled/stopwatch, chunk-filled/gauge-high, chunk-filled/users, chunk-filled/calendar, chunk-filled/shield-check, chunk-filled/bolt, chunk-filled/waveform, chunk-filled/bridge, chunk-filled/mountains, chunk-filled/magnet, chunk-filled/route, chunk-filled/map-pin, chunk-filled/leaf, chunk-filled/link, chunk-filled/chair, chunk-filled/power, chunk-filled/signal, chunk-filled/wrench, chunk-filled/flag

## images
- cover: images/cover_poster.jpg | source=ai | crop=adaptive
- era: images/era_1964.jpg | source=ai | crop=adaptive
- rails: images/rails_dusk_duotone.jpg | source=ai | crop=adaptive
- guideway: images/guideway_dawn.jpg | source=ai | crop=adaptive

## page_rhythm
- P01: anchor
- P02: breathing
- P03: dense
- P04: anchor
- P05: dense
- P06: dense
- P07: anchor
- P08: dense
- P09: dense
- P10: dense
- P11: breathing
- P12: dense
- P13: dense
- P14: dense
- P15: anchor

## page_visualizations
- P03: chart/horizontal_bar_chart
- P06: table/record_table
- P09: chart/column_chart

## pptx_structure
- mode: flat

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
