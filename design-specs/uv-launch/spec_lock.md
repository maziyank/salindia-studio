<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- primary_language: zh-CN
- audience: Chinese Python developers and tech leads, who work daily with pip + venv + requirements.txt and care about migration cost and whether they can get started immediately
- objective: Clearly explain which daily frictions uv replaces and establish credibility using the figures published officially and by Astral, so that listeners can retell uv's four project commands, distinguish shipped features from preview capabilities, and are willing to run the first command on one of their own projects
- core_message: uv is a single Rust binary that folds the whole pip / pip-tools / pipx / pyenv / virtualenv / twine mess into one command set and provides a cross-platform lockfile; all performance multiples are Astral's measurements on macOS
- consumption_mode: balanced

## mode
- mode: custom
- mode_references: showcase
- mode_behavior: Advanced at launch-event pace, each page holding only one capability, one benefit, or one moment, first letting what the terminal produces claim the frame and then naming it with the title; tension pages cover only the troubles listeners face every day, positioning pages give the claim a whole page to itself, capability pages let the terminal window and command sequence lead while explanations recede to a subordinate role, and evidence pages keep only one key number. Never pack two reveals into one page, and never use an icon array to pass for a capability list.

## visual_style
- visual_style: custom
- visual_style_references: dark-tech
- visual_style_behavior: Geometrically precise zoning on a dark canvas, with each page built from a near-black blue ground plus several panels raised one level, and panels outlined by 1px thin lines rather than stacked shadows. The terminal block is the principal carrier: monospace type, a left-side prompt column, a window background one level darker, a very thin window bar at the top, and a faint primary-color glow at the window edge marking what is running. The accent color is used only for the one reveal item, the improved side, and the one closing action. Numbers are set in monospace at a very large size, establishing hierarchy through size rather than decoration. Decoration consists only of thin lines, thin grids, and 4px slightly rounded panels.

## colors
- background: #0B1220
- secondary_bg: #131C2E
- primary: #4CC9F0
- accent: #FF8A3D
- secondary_accent: #A78BFA
- body_text: #E6EDF3
- secondary_text: #9BA9BC
- divider: #243349
- surface: #131C2E
- grid: #1E2A3D
- scrim: #04080F
- positive: #4ADE80
- warning: #FBBF24
- negative: #F87171

## typography
- font_family: Microsoft YaHei, Arial, sans-serif
- title_family: Microsoft YaHei, Arial, sans-serif
- display_family: Microsoft YaHei, Arial, sans-serif
- body_family: Microsoft YaHei, Arial, sans-serif
- annotation_family: Microsoft YaHei, Arial, sans-serif
- footnote_family: Microsoft YaHei, Arial, sans-serif
- code_family: Consolas, monospace
- data_family: Consolas, monospace
- body: 24
- display: 64
- title: 42
- subtitle: 32
- lead: 30
- data: 88
- code: 20
- annotation: 18
- footnote: 16

## icons
- library: tabler-outline
- stroke_width: 2
- inventory: tabler-outline/terminal-2, tabler-outline/package, tabler-outline/bolt, tabler-outline/lock, tabler-outline/versions, tabler-outline/rocket, tabler-outline/download, tabler-outline/tool, tabler-outline/file-code, tabler-outline/box, tabler-outline/clock-bolt, tabler-outline/check, tabler-outline/arrow-right, tabler-outline/alert-triangle, tabler-outline/world, tabler-outline/stack-2, tabler-outline/refresh, tabler-outline/route, simple-icons/python, simple-icons/pypi, simple-icons/github, simple-icons/rust, simple-icons/astral, simple-icons/linux, simple-icons/apple, simple-icons/windows

## page_rhythm
- P01: anchor
- P02: dense
- P03: anchor
- P04: dense
- P05: dense
- P06: dense
- P07: dense
- P08: dense
- P09: anchor
- P10: dense
- P11: dense
- P12: dense
- P13: breathing
- P14: anchor

## page_visualizations
- P08: table/comparison_matrix
- P09: chart/column_chart
- P11: table/feature_matrix

## pptx_structure
- mode: flat
- template_reuse_scope: style

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
- No AI image generation and no web image search (user)
- No sound effects and no path animation (user)
- Do not downgrade visuals for the sake of "native editability" (user)
