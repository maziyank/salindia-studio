<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- audience: Knowledge workers, students, and professionals who use PowerPoint but treat PPT as merely "making a few slides"
- objective: Systematically explain that PPT is at once a communication medium, an editable document, a delivery medium, and a native file structure, so that the audience can distinguish its multiple meanings, understand the native object model, judge whether a task suits a presentation, and ask the right key questions before starting
- core_message: PPT is not a stack of static pages, but a sequential, modular, editable communication artifact that needs continual circulation - first figure out what task the audience needs to accomplish, and only then does the tool serve communication
- consumption_mode: balanced

## mode
- mode: custom
- mode_references: instructional, pyramid
- mode_behavior: Three acts. The first act, "deconstruct," breaks down the multiple conflated meanings of "PPT" and creates cognitive tension; the second act, "reconstruct," uses instructional concept decomposition to teach one concept per page with parallel expansion that is comparable, and on key pages uses pyramid conclusion-first with titles as assertions; the third act, "method," lands on "the questions to ask every time you make a PPT," condensing the understanding into an executable loop.

## visual_style
- visual_style: custom
- visual_style_references: editorial, blueprint
- visual_style_behavior: The base is an editorial magazine grid with a strong vertical hierarchy of kicker -> title -> lead -> body, asymmetric columns, and vertical rule lines; pages about structure/object models overlay blueprint schematic line art - thin monochrome frames, isometric projection, dimension lines, leader arrows, coordinate/code labels, and a very low-opacity grid base. The body-text zone keeps clear whitespace, and line art in the structure zones breathes on the light ground; following the engineering-drawing convention of a "single highlight color," colors.accent is the only emphasis.

## colors
- background: #FFFFFF
- secondary_bg: #F4F1EA
- primary: #1A2B4A
- accent: #C8102E
- secondary_accent: #5E7089
- body_text: #22262B
- image_rendering: custom
- image_rendering_references: blueprint, editorial
- image_rendering_behavior: Blueprint schematic line art + grid + annotations form the skeleton, overlaid with the solid color blocks and hierarchy of editorial information graphics; crisp single line weight (about 1.5px visual), right angles and precise curves, elements simplified to boxes/connector lines/anchor points/code markers, with an optional 5-8% opacity grid underlay; no photos, no gradient noise, no material shadows. Image colors fully inherit the presentation palette: primary as the main line-art color, accent as the single highlight, white/secondary_bg as the ground, secondary_accent as secondary lines.

## typography
- font_family: "Microsoft YaHei", Consolas, monospace
- title_family: "Microsoft YaHei", Arial, sans-serif
- body_family: "Microsoft YaHei", Consolas, monospace
- title: 42
- subtitle: 32
- body: 24
- annotation: 18
- footnote: 16

## icons
- library: tabler-outline
- stroke_width: 2
- inventory: tabler-outline/app-window, tabler-outline/presentation, tabler-outline/stack-2, tabler-outline/player-play, tabler-outline/file-zip, tabler-outline/transform, tabler-outline/target, tabler-outline/info-circle, tabler-outline/bulb, tabler-outline/speakerphone, tabler-outline/checkbox, tabler-outline/users-group, tabler-outline/school, tabler-outline/report, tabler-outline/flag, tabler-outline/archive, tabler-outline/list-numbers, tabler-outline/layout-grid, tabler-outline/photo, tabler-outline/microphone, tabler-outline/book, tabler-outline/edit, tabler-outline/transfer, tabler-outline/file-text, tabler-outline/table, tabler-outline/layout-board, tabler-outline/movie, tabler-outline/browser, tabler-outline/arrows-shuffle, tabler-outline/palette, tabler-outline/template, tabler-outline/layout, tabler-outline/rectangle, tabler-outline/square, tabler-outline/notes, tabler-outline/link, tabler-outline/checklist, tabler-outline/message-2, tabler-outline/route, tabler-outline/brain, tabler-outline/eye, tabler-outline/settings, tabler-outline/help-circle, tabler-outline/users, tabler-outline/refresh

## images
- cover_identities: images/cover_identities.jpg | source=ai | pattern=#73 Full-bleed poster image + side title stack | crop=adaptive
- five_meanings: images/five_meanings.jpg | source=ai | pattern=#3 Right-third image + left text body | crop=adaptive
- object_model: images/object_model.jpg | source=ai | pattern=#41 Background image + measurement lines and module tags | crop=adaptive
- quality_layers: images/quality_layers.jpg | source=ai | pattern=#3 Right-third image + left text body | crop=adaptive
- ppt_is_not: images/ppt_is_not.jpg | source=ai | pattern=#2 Left-third image + right text body | crop=adaptive

## page_rhythm
- P01: anchor
- P02: dense
- P03: dense
- P04: breathing
- P05: dense
- P06: dense
- P07: dense
- P08: breathing
- P09: dense
- P10: breathing
- P11: dense
- P12: dense
- P13: breathing
- P14: dense
- P15: dense
- P16: dense
- P17: breathing

## pptx_structure
- mode: flat

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
