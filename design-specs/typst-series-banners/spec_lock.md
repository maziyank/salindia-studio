<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 900 383
- format: wechat

## communication
- primary_language: zh-CN
- audience: Chinese readers of the WeChat series "Typst Primer" who have not yet systematically studied Typst
- objective: Enable readers to recognize the series at a glance and state this post's topic, spark interest with a snippet taken verbatim from the tutorial, and drive follows at the end of the post
- core_message: Typst lets you typeset beautifully with less configuration (compiled)
- consumption_mode: presentation

## mode
- mode: custom
- mode_behavior: Series identity card set: the header image establishes the series name and a single claim; each section banner = section number + this post's topic + a verbatim source snippet (source on the left, result or key points on the right); the ending distills the four-part roadmap into a single follow action; titles use noun phrases or short claims.

## visual_style
- visual_style: custom
- visual_style_references: swiss-minimal
- visual_style_behavior: Proofing desk: strict modular grid, left alignment, and generous white space, enriched with typesetting proof language - crop marks at the four corners, an ultra-thin baseline grid, proofreader's red insertion-caret blocks and underline corrections; code sits in ink-black typesetting strips in monospace, titles in large serif; flat, with no shadows and no gradients, and decoration drawn only from typesetting-tool marks.

## colors
- background: #F3EEE3
- secondary_bg: #E6DECD
- primary: #1D1A17
- accent: #CF3B2A
- secondary_accent: #A87A2A
- body_text: #27231F
- secondary_text: #6B6358
- divider: #CBC0AC

## typography
- font_family: Microsoft YaHei, Arial, sans-serif
- title_family: SimSun, Cambria, serif
- body_family: Microsoft YaHei, Arial, sans-serif
- code_family: Consolas, Microsoft YaHei, monospace
- display_family: SimSun, Cambria, serif
- body: 24
- title: 50
- subtitle: 30
- annotation: 18
- code: 24
- footnote: 15
- display: 96

## icons
- library: none
- inventory: none

## page_rhythm
- P01: anchor
- P02: dense
- P03: dense
- P04: dense
- P05: dense
- P06: anchor

## pptx_structure
- mode: flat

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
- Don't make it generic tech blue (user)
