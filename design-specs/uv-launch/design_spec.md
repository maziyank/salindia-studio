<!-- ppt-master-schema: design-spec/v1 -->
# uv_launch - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | uv_launch |
| Canvas Format | ppt169 (1280×720) |
| Page Count | 14 |
| Primary Language | zh-CN |
| Target Audience | Chinese Python developers and tech leads: they work day to day with pip + venv + requirements.txt, have heard of uv but do not know it systematically, and care about migration cost and "can I use it today" |
| Communication Intent | First explain clearly what everyday friction uv actually replaces (explain, highest priority), then establish credibility with official docs and the benchmarks Astral itself published (persuade), and finally give one first step executable today (mobilize); the order is the priority |
| Desired Audience Outcome | After listening, they can say which tools uv has folded in, can restate the project workflow's four commands, know which capabilities still carry a preview label, and are willing to run the first command on one of their own projects |
| Core Message / Ask / Action | uv is a single binary written in Rust that folds pip / pip-tools / pipx / pyenv / virtualenv / twine into one command set and provides a cross-platform lockfile; all performance multipliers come from Astral's measurements on macOS, not from results on the listeners' own machines |
| Delivery Context | Primary use: a presenter-led internal team tech talk, about 25–30 minutes; secondary use: read after the meeting as a migration reference |
| Artifact Afterlife | Circulated and reused within the team, as reference material for deciding whether to migrate to uv |
| Reading Mode | balanced |
| Content Strategy | Close to the source: commands, terminal output, version numbers and release dates are all quoted verbatim from the official docs and CHANGELOG, not rewritten, rounded or merged; Chinese is used only for explanation and connection |
| Design Style | Direction 2 "A Dark Launch Event in the Terminal": showcase narrative + dark-tech visuals, with terminal blocks and multiplier numbers glowing on a dark ground |
| AI Image Acquisition Path | not applicable (this deck uses no AI images) |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — workflow default (Stage 2 proactively suggested true, user did not object) |
| Custom Animations | enabled — user explicitly requested in the brief to write animations.json with Morph and entrance requirements |
| Narration Audio | disabled — workflow default |
| Created Date | 2026-09-05 |

- **Template Application**: Adopt the communication approach and evaluation criteria of the library Style `product-launch`, without introducing any prototype or structure: §II's "demonstrate before naming", "titles say what the user gets", "released / preview / planned must be separated at a glance", "every performance number carries its measurement convention and date" are used in full; §III's nine page roles serve as the source of the skeleton, with actual content deciding how many pages each role takes; §IV's evidence discipline is used as is (charts only when the number itself is the point, axes never cropped, baselines never omitted, numbers adjacent to their sources). §V's `photo-editorial` and §VI's `corporate-photo` are not adopted — this deck has no photos or product-UI screenshots available, so a photo-led compositional language would fall flat here; instead dark-tech is used, realizing §V's intent of "keep the frame neutral or dark and let the hero hold the eye" and "keep only one accent color" through terminal blocks + a glowing accent color. Pages are flat free design.

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | ppt169 |
| Dimensions | 1280 × 720 |
| viewBox | `0 0 1280 720` |
| Margins | Top and bottom 56px, left and right 72px |
| Content Area | x 72–1208, y 56–664 (usable 1136 × 608) |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Mode References**: showcase
- **Mode Behavior**: Advance at a launch-event pace: each page holds only one capability, one benefit or one moment, and first lets what the terminal runs take over the frame, then names it with the title. Tension pages cover only the nuisance the audience experiences every day, positioning pages give the claim the entire page, capability pages let the "artifact" (terminal window, command sequence, file tree) lead while explanation recedes to a subordinate position, and evidence pages keep only one hero number. The whole deck never crams two reveals onto one page, and never uses an icon array to pass off as a capability list.
- **Visual style**: custom
- **Visual Style References**: dark-tech
- **Visual Style Behavior**: Geometrically precise partitioning on a dark canvas: each page consists of one near-black-blue ground + several panels raised one step, with panels outlined by a 1px hairline rather than stacked shadows. The terminal block is this deck's lead carrier — monospace type, a command-prompt column on the left, a window base one step darker, an extremely thin window bar at the top, and the window edge marked with a faint primary-color glow to signal "this is what's running". The accent color is used in only three places: the one thing being revealed, the side being improved, and the one action at the end. Numbers are set in monospace and made very large, building hierarchy through size rather than ornament. Ornament is limited to hairlines, fine grids and square/slightly rounded (4px) panels; no gradient meshes, no floating particles, no layered shadows.
- **Theme**: One binary sweeping a pile of tools clean — the continuous object throughout the deck is the "terminal window": on the tension page it is six separate small windows, on the positioning page it merges into one, on capability pages it enlarges into the hero, and at the end it shrinks back into a single command you can copy.
- **Tone**: Restrained, engineering voice, confident but not boastful; every multiplier and version number appears right next to its source and date.

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #0B1220 | Deck-wide page ground, near-black dark blue, letting terminal blocks and numbers glow |
| Secondary background | #131C2E | Panels, terminal-window ground, table ground, one step above the page ground |
| Primary | #4CC9F0 | Primary emphasis: the one thing being revealed, the terminal-window glow edge, command keywords, the current page's marker |
| Accent | #FF8A3D | The sole accent for the improved side and the closing action, also used for the uv-side comparison |
| Secondary accent | #A78BFA | Used only for preview status markers and secondary notes, not for regular emphasis |
| Body text | #E6EDF3 | Body and terminal-output text |
| Secondary text | #9BA9BC | Notes, source lines, footers, secondary table columns |
| Divider | #243349 | Separator lines, panel strokes, table row lines |

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Display | Sans-serif / heavy weight, the claim scale of the cover and closing pages | Microsoft YaHei | Arial | sans-serif |
| Title | Sans-serif / medium weight, hierarchy built through size | Microsoft YaHei | Arial | sans-serif |
| Body | Sans-serif / regular weight, long Chinese passages stay readable | Microsoft YaHei | Arial | sans-serif |
| Code | Monospace / terminal voice, numbers in monospaced tabular figures | Consolas | Consolas | monospace |
| Data | Monospace / oversized, multipliers and version numbers | Consolas | Consolas | monospace |
| Annotation | Sans-serif / small, sources and definitions | Microsoft YaHei | Arial | sans-serif |

- **Display stack**: Microsoft YaHei, Arial, sans-serif
- **Title stack**: Microsoft YaHei, Arial, sans-serif
- **Body stack**: Microsoft YaHei, Arial, sans-serif
- **Code stack**: Consolas, monospace
- **Data stack**: Consolas, monospace
- **Annotation stack**: Microsoft YaHei, Arial, sans-serif
- **Role rationale**: Display carries the claim scale of the cover and closing pages (three anchor pages in total), in the same family as Title but given its own anchor point, avoiding structural titles that rely on execution-time sparse exceptions; Code and Data get their own monospace family — terminal output and commands must align in columns, and multipliers/version numbers need tabular figures; both share Consolas but with different size anchors, Data at the page-hero scale and Code at a readable body scale.

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 24 |
| Display | 64 |
| Title | 42 |
| Subtitle | 32 |
| Lead | 30 |
| Data | 88 |
| Code | 20 |
| Annotation | 18 |
| Footnote | 16 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: The eye lands first on the page hero (terminal block, big number, comparison table), then moves up to read the title, and finally moves down to the source line; title and hero never compete for the same area.
- **Composition tendency**: Single-focus dominant — reveal and demonstration pages give the hero a full or near-full frame, with explanation receding to a narrow side column; landscape, availability and source pages allow multiple zones, but each zone still makes only one point.
- **Cross-page continuity**: The terminal window's window bar and left prompt column keep the same form throughout the deck; a hairline source line is fixed in the bottom right; the use of the accent color keeps the same meaning throughout the deck.
- **Spacing posture**: variable by page rhythm — anchor pages are the most relaxed, and dense pages may be information-dense but still leave the hero breathing room.
- **Spacing anchors**: page margin 72px; block gap 32px; column gutter 40px; corner radius 4px; body line height 1.6 (38px).

## VI. Icon Usage Specification

- **Primary bundled library**: tabler-outline
- **Stroke Width**: 2
- **Brand-logo library**: simple-icons (real brands appearing in the content: Python, PyPI, GitHub, Rust, Astral, plus the three platform marks)

| Icon Path | Suitable Scenarios |
| --- | --- |
| tabler-outline/terminal-2 | Terminal, commands, demo moment |
| tabler-outline/package | Packages, dependencies, installation |
| tabler-outline/bolt | Speed, performance claims |
| tabler-outline/lock | lockfile, reproducibility |
| tabler-outline/versions | Python version management, multi-version switching |
| tabler-outline/rocket | Release, getting started, first step |
| tabler-outline/download | Installation methods, acquisition channels |
| tabler-outline/tool | Tool running and installation (uvx / uv tool) |
| tabler-outline/file-code | Scripts, inline dependency metadata |
| tabler-outline/box | Virtual environments, project environments |
| tabler-outline/clock-bolt | Cold/warm cache, timing comparison |
| tabler-outline/check | Released status |
| tabler-outline/arrow-right | Migration direction, before-and-after comparison |
| tabler-outline/alert-triangle | preview / conditional, cautions |
| tabler-outline/world | Cross-platform, cross-machine reproducibility |
| tabler-outline/stack-2 | Capability overview, multi-layer structure |
| tabler-outline/refresh | Self-update, cache cleanup |
| tabler-outline/route | Migration path, next step |
| simple-icons/python | Python ecosystem |
| simple-icons/pypi | Package index |
| simple-icons/github | Source and CHANGELOG source |
| simple-icons/rust | uv is written in Rust |
| simple-icons/astral | Astral, the company behind uv |
| simple-icons/linux | Supported platform |
| simple-icons/apple | Supported platform (also the platform of Astral's benchmarks) |
| simple-icons/windows | Supported platform |

## VII. Visualization Reference List

| Page | Family | Template | Usage |
| --- | --- | --- | --- |
| P08 | table | comparison_matrix | Align the traditional command and the uv command for the same task row by row, so the improvement is seen rather than asserted |
| P09 | chart | column_chart | Compare cold-cache and warm-cache scenarios using the lower bound of multipliers Astral itself published |
| P11 | table | feature_matrix | Show the boundary between released and preview by capability × status, with the source version |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

> This deck's image source is `none`: a developer tool's "artifact" is the terminal and its output, and there are no usable product-UI screenshots, real objects or on-site photos; Style §VI explicitly forbids drawing non-existent interfaces as approximate graphics to pass them off as real product output, and AI-generated fake terminals fall under the same prohibition. All visual heroes are handled by native SVG terminal blocks, native tables, native charts and icons.

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Filename**: match each SVG filename under `notes/`
- **Content**: Each page's script is anchored to the visible content on that page's final SVG, supplementing verbal connection, transitions between slides and background that does not fit on the page; wherever performance multipliers are involved, the script must restate the measurer, platform and date; introduce no facts beyond the source files
- **Total duration**: about 25 minutes (14 pages, averaging 1.5–2 minutes per page, with 3 minutes each for P05 and P09)
- **Notes style**: conversational (the sharing voice of engineers talking to engineers, no marketing speak)
- **Presentation purpose**: First explain clearly what everyday friction uv replaces, then establish credibility with the official and Astral-published figures, and finally give one first step executable today
