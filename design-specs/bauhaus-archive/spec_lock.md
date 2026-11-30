<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- primary_language: zh-CN
- audience: The general public interested in design history and design students
- objective: Explain the three phases of the Bauhaus, the preliminary course and the dual-master system, four representative works and the diaspora after its closure, so that the audience can connect the works with the "art x industry" method and say where the ideas went
- core_message: The Bauhaus existed for only 14 years and moved locations three times, yet it turned "form education + workshop production" into a transferable method, and through its diaspora became the common grammar of modern design
- consumption_mode: balanced

## mode
- mode: custom
- mode_references: narrative, instructional
- mode_behavior: Narrative arc (manifesto -> three locations across fourteen years -> method -> work evidence -> 1933 closure -> diaspora and legacy); the method section follows instructional order, breaking down the preliminary course before the workshops; titles are written as advancing assertions, and parallel explanations use isomorphic structure.

## visual_style
- visual_style: custom
- visual_style_references: editorial, photo-editorial
- visual_style_behavior: Editorial layout on a warm-white paper background: hairline rules, column rules, numbered kickers, and oversized Arial Black years anchoring the page; photographs are cropped editorially - placed into circle/square/triangle windows, crossing column rules, or used as duotone full-bleed backdrops; circle, square, and triangle serve as page fields and image masks, with at most one primary shape per page; vermilion red is given to only one focal point and is not scattered as colorful geometric stickers; no shadows, with hierarchy built from rule weight and whitespace.

## colors
- background: #F2EEE5
- secondary_bg: #E4DDCF
- primary: #161616
- accent: #C23B22
- secondary_accent: #B8862B
- body_text: #1E1E1C
- secondary_text: #6B665C
- divider: #BDB5A6
- image_rendering: custom
- image_rendering_references: corporate-photo, screen-print
- image_rendering_behavior: Documentary photography with realistic materials and depth of field depicting the unoccupied workshops, pressed overall into an ink-black x paper-white duotone with subtle halftone dots and paper grain; calm, empty, without text or people, able to be placed side by side with historical photographs on the same page.

## typography
- font_family: "Microsoft YaHei", Arial, sans-serif
- title_family: "Microsoft YaHei", Arial, sans-serif
- body_family: "Microsoft YaHei", Arial, sans-serif
- display_family: "Arial Black", "Microsoft YaHei", sans-serif
- quote_family: SimSun, Cambria, serif
- body: 22
- title: 40
- subtitle: 28
- lead: 26
- annotation: 16
- footnote: 13
- cover_title: 72
- display: 120
- quote: 34
- kicker: 15

## icons
- library: none
- inventory: none

## images
- dessau_duotone: images/dessau_duotone.jpg | source=web | crop=adaptive
- dessau_building: images/dessau_building.jpg | source=web | crop=adaptive
- feininger_cathedral: images/feininger_cathedral.jpg | source=web | crop=no-crop
- workshop_scene: images/workshop_scene.jpg | source=ai | crop=adaptive
- mt8_lamp: images/mt8_lamp.jpg | source=web | crop=adaptive
- wassily_chair: images/wassily_chair.jpg | source=web | crop=adaptive
- tel_aviv_white_city: images/tel_aviv_white_city.jpg | source=web | crop=adaptive

## page_rhythm
- P01: anchor
- P02: breathing
- P03: dense
- P04: dense
- P05: dense
- P06: dense
- P07: anchor
- P08: dense
- P09: dense
- P10: dense
- P11: breathing
- P12: dense
- P13: anchor

## page_visualizations
- P03: chart/gantt_chart

## pptx_structure
- mode: flat

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
