<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1024 768
- format: PPT 4:3

## communication
- primary_language: zh-CN
- audience: University freshmen with a high-school mathematics background and engineers working on signals, images, and communications
- objective: Use a 45-minute open lecture to make the path from time domain to frequency domain understandable, so that listeners can read and retell one transform pair and the convolution theorem, explain why FFT is fast, and identify one Fourier application in their own field
- core_message: The Fourier transform is a reversible dictionary that translates "how it changes over time" into "what frequencies it is made of"
- consumption_mode: balanced

## mode
- mode: custom
- mode_references: instructional, briefing
- mode_behavior: A teaching ladder is the backbone, each page a verifiable step of understanding, page titles written as declarative sentences, and the previous page's conclusion as the next page's premise; instructional handles concept decomposition and derivation order, while briefing handles the neutral equal-weight display of the transform-pair table and application pages; each subsection gives one line of intuition first, then the formula, then one line on what it can do.

## visual_style
- visual_style: custom
- visual_style_references: swiss-minimal, editorial, data-journalism
- visual_style_behavior: A textbook spread language - swiss-minimal sets the 12-grid, hard square corners, and large whitespace, editorial provides thin rule lines, sidenote columns, section numbers, and a serif/sans-serif intertext hierarchy, and data-journalism handles only the source lines and scale annotations below formulas and charts; formulas occupy a dedicated light-ground band started by a 3px primary vertical bar on the left, with a sidenote column on the right giving how to read them; decoration consists only of thin lines, bands, and tick marks, with no card shadows, no rounded corners, and no gradients.

## colors
- background: #FFFFFF
- secondary_bg: #F2F4F7
- primary: #123B63
- accent: #C2452D
- secondary_accent: #2E7D7B
- body_text: #1B2027
- secondary_text: #5A6472
- divider: #D6DBE1
- image_rendering: custom
- image_rendering_references: blueprint, editorial
- image_rendering_behavior: Lecture-note illustration rather than poster - blueprint gives the technical drawing language of equal-width tick marks, thin grid ground, and a drawn-line feel, editorial gives the clean whitespace and clear hierarchy of magazine infographics; lines are evenly thin and solid, with no gradients, no glow, no three-dimensional drop shadows; only three colors are used - primary, teal for the time domain, and vermilion for the frequency domain - on a paper-white ground.

## typography
- font_family: Microsoft YaHei, Cambria, sans-serif
- title_family: SimSun, Cambria, serif
- body_family: Microsoft YaHei, Cambria, sans-serif
- formula_family: Cambria Math, serif
- annotation_family: Microsoft YaHei, Cambria, sans-serif
- footnote_family: Microsoft YaHei, Cambria, sans-serif
- display_family: SimSun, Cambria, serif
- body: 24
- title: 42
- subtitle: 32
- formula: 28
- annotation: 18
- footnote: 16
- display: 60

## icons
- library: tabler-outline
- stroke_width: 2
- inventory: tabler-outline/wave-sine, tabler-outline/math-function, tabler-outline/chart-histogram, tabler-outline/photo, tabler-outline/wifi, tabler-outline/activity-heartbeat, tabler-outline/music, tabler-outline/clock, tabler-outline/repeat, tabler-outline/book, tabler-outline/bulb, tabler-outline/arrows-right-left

## images
- p01: images/cover_wave_band.jpg | source=ai | crop=adaptive

## page_visualizations
- P05: chart/column_chart
- P08: table/record_table
- P13: chart/line_chart

## page_rhythm
- P01: anchor
- P02: breathing
- P03: dense
- P04: dense
- P05: dense
- P06: breathing
- P07: dense
- P08: dense
- P09: dense
- P10: dense
- P11: dense
- P12: dense
- P13: dense
- P14: dense
- P15: anchor

## pptx_structure
- mode: flat

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
- Formulas should be plentiful and must be native formulas editable in PowerPoint, not pasted images (user)
