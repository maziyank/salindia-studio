<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: ppt169

## communication
- primary_language: zh-CN
- audience: The company's classical music enthusiasts group, most of whom have never studied music theory
- objective: Help listeners with zero music theory understand the structure of the Goldberg Variations (aria at the head and tail, 30 variations, a canon every third piece, canons ascending in interval, a shared bass line) and articulate the differences between Gould's 1955 and 1981 versions, so they can listen with a structural map
- core_message: The Goldberg Variations is a symmetrical building with the bass line as its foundation and the canons as its beams; once you understand the structural diagram, you can hear its order and its freedom
- consumption_mode: balanced

## mode
- mode: custom
- mode_references: instructional, narrative
- mode_behavior: Instructional is the main axis: first the overview diagram, then layer-by-layer breakdown, with each page teaching only one thing and titles stating directly what this page teaches; the two Gould-version pages and the closing pages borrow narrative's contrast and circular close.

## visual_style
- visual_style: custom
- visual_style_references: editorial, ink-notes
- visual_style_behavior: An ink-line system on cream paper - editorial handles the serif-title/sans-body counterpoint, thin rule lines, margin annotations, and small source notes; ink-notes handles carrying structure with ink lines rather than cards: five parallel staff lines as the recurring motif, arches, staircases, brackets, and connectors outlined in ink, nodes as small dots or noteheads; dark red marks only the canons and the single emphasis on the page, gray-blue marks only minor keys; almost no shadows or card grids.

## colors
- background: #F4EFE4
- secondary_bg: #E9E1D0
- primary: #1F2A36
- accent: #9E2A2B
- secondary_accent: #A88452
- body_text: #2B2621
- secondary_text: #6E655A
- divider: #CBBFA8
- minor_key: #4F6A80
- image_rendering: custom
- image_rendering_behavior: Copperplate engraving and etching aesthetic with fine parallel hatching and cross-hatching, uniform dark-ink line weight, no gradients or photographic texture, warm cream paper and at most one tiny muted red touch; depth only from hatch density; calm archival mood of an 18th-century engraved music title page.

## typography
- font_family: Microsoft YaHei, Segoe UI, sans-serif
- title_family: SimSun, Cambria, serif
- body_family: Microsoft YaHei, Segoe UI, sans-serif
- display_family: SimSun, Cambria, serif
- body: 22
- title: 38
- subtitle: 28
- lead: 26
- annotation: 16
- footnote: 14
- display: 88
- cover_title: 60

## icons
- library: tabler-outline
- stroke_width: 1.5
- inventory: tabler-outline/headphones, tabler-outline/ear, tabler-outline/vinyl, tabler-outline/piano, tabler-outline/repeat, tabler-outline/moon, tabler-outline/feather, tabler-outline/calendar, tabler-outline/microphone, tabler-outline/stairs-up, tabler-outline/building-arch, tabler-outline/quote, tabler-outline/clock, tabler-outline/music

## images
- cover_arch: images/cover_arch.jpg | source=ai | crop=adaptive
- studio_chair: images/studio_chair.jpg | source=ai | crop=adaptive
- bach_portrait: images/bach_portrait.jpg | source=web | crop=adaptive
- title_page_1741: images/title_page_1741.jpg | source=web | crop=no-crop

## page_rhythm
- P01: anchor
- P02: dense
- P03: dense
- P04: dense
- P05: dense
- P06: breathing
- P07: dense
- P08: dense
- P09: breathing
- P10: dense
- P11: dense
- P12: anchor

## page_visualizations
- P10: table/comparison_matrix

## pptx_structure
- mode: flat

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
- Don't make it an ordinary business template (user)
