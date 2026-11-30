<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- primary_language: zh-CN
- audience: Newly onboarded fire control room operators, who have received basic device-button-level training but have not yet connected the duty rules scattered across national standards, regulations, and statistics into a single judgment axis
- objective: Teach operators that upon receiving an alarm they must first determine which of the four levels of the judgment axis they are at, then perform the single correct action for that level, and be able to trace the rule back to the mechanism page and recording obligation it depends on
- core_message: Duty is not staring at a screen, but advancing every alarm signal to a definite level and performing the single correct action at that level
- consumption_mode: balanced

## mode
- mode: custom
- mode_references: instructional, pyramid
- mode_behavior: Each section opens with a decidable conclusion, then explains the mechanism in three beats of split - unfold - apply; the whole deck keeps only one vertical judgment axis, and any page can answer which level and which step you are at now; titles are written as judgment sentences rather than noun phrases.

## visual_style
- visual_style: custom
- visual_style_references: swiss-minimal, blueprint, dark-tech
- visual_style_behavior: A strict grid manual on a dark ground; swiss-minimal handles baselines, hard left alignment, and large whitespace, blueprint handles thin-line grids, leader-line annotations, and sectional diagrams, and dark-tech handles high-contrast emphasis and geometric precision on the dark ground; containers are always zero-radius thin-line boxes with no drop shadow and no glow; a fixed section-progress indicator bar runs along the left edge, with the current node in the bright accent color and off-axis content turned entirely to the warning color.

## colors
- background: #0E1B2E
- secondary_bg: #1A2C46
- primary: #4A9FD8
- accent: #D8F04A
- secondary_accent: #E85D2B
- body_text: #DCE6F0
- secondary_text: #8FA3BC
- divider: #2A3F5C
- surface: #16273D
- grid: #1C2E49
- scrim: #0A1422
- image_rendering: custom
- image_rendering_references: blueprint, vector-illustration, digital-dashboard
- image_rendering_behavior: Two registers sharing the same dark ground and the same accent palette - white equal-width technical line drawings (no fill, orthogonal connections, endpoint dots, leader-line annotations) and cool-lit dark real-scene imagery; images always contain no text, no gradients, no shadows, no depth of field; real-scene images are embedded with hard square edges, and areas carrying text use a directional scrim rather than a full-frame dimming.

## typography
- font_family: 'Microsoft YaHei', Arial, sans-serif
- title_family: 'Microsoft YaHei', Arial, sans-serif
- body_family: 'Microsoft YaHei', Arial, sans-serif
- display_family: 'Arial Black', 'Microsoft YaHei', sans-serif
- data_family: Arial, 'Microsoft YaHei', sans-serif
- annotation_family: 'Microsoft YaHei', Arial, sans-serif
- footnote_family: 'Microsoft YaHei', Arial, sans-serif
- body: 24
- title: 40
- subtitle: 30
- lead: 28
- display: 96
- data: 22
- annotation: 18
- footnote: 16

## icons
- library: tabler-outline
- stroke_width: 2
- inventory: tabler-outline/bell, tabler-outline/alert-triangle, tabler-outline/phone, tabler-outline/clipboard-check, tabler-outline/users, tabler-outline/clock, tabler-outline/flame, tabler-outline/device-desktop, tabler-outline/toggle-right, tabler-outline/door-exit, tabler-outline/certificate, tabler-outline/file-text, tabler-outline/link, tabler-outline/ban, tabler-outline/droplet, tabler-outline/wind, tabler-outline/eye, tabler-outline/checklist

## images
- p01: images/cover_control_room_night_fit.jpg | source=ai | crop=adaptive
- p04: images/divider_alarm_panel_fit.jpg | source=ai | crop=adaptive
- p06: images/diagram_signal_chain_fit.png | source=ai | crop=no-crop
- p12: images/divider_duty_log_fit.jpg | source=ai | crop=adaptive
- p15: images/counter_auto_manual_switch_fit.jpg | source=ai | crop=adaptive

## page_visualizations
- P03: chart/grouped_bar_chart
- P13: table/record_table
- P14: table/record_table

## page_rhythm
- P01: anchor
- P02: anchor
- P03: dense
- P04: breathing
- P05: dense
- P06: dense
- P07: anchor
- P08: dense
- P09: dense
- P10: dense
- P11: breathing
- P12: breathing
- P13: dense
- P14: dense
- P15: dense
- P16: dense

## pptx_structure
- mode: flat
- template_reuse_scope: style

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
- Display text must never be filled with scene images or gradients (user)
- No text within images (user)
- Items whose orders of magnitude differ too greatly are split into separate number blocks with a stated multiple, not forced onto one axis (user)
