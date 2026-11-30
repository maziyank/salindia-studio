<!-- ppt-master-schema: design-spec/v1 -->
# fourier_transform_formulas_zh - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | fourier_transform_formulas_zh |
| Canvas Format | PPT 4:3 (1024×768) |
| Page Count | 15 |
| Primary Language | zh-CN |
| Target Audience | College freshmen with high-school math, plus engineers working in signals/images/communications; they can use sine, integral and complex notation but have never systematically learned transforms |
| Communication Intent | Teach first: use one open lecture to make "time domain → frequency domain" click, in the order intuition → series → transform → properties → discrete & fast → applications; second, make the formulas portable (editable directly after class) |
| Desired Audience Outcome | Listeners can say what the Fourier transform does, read and restate one transform pair and the convolution theorem, explain why FFT is fast, and point to one Fourier application in their own field |
| Core Message / Ask / Action | The Fourier transform is a reversible dictionary: it translates "how something changes over time" into "which frequencies it's made of"; the hard part is notation, not the idea |
| Delivery Context | Primarily live projection in a 45-minute open lecture with a speaker (a traditional 4:3 projector); secondarily after-class self-reading and formula reuse |
| Artifact Afterlife | Post-class self-study material, a source for pulling formulas, an index of further reading |
| Reading Mode | balanced |
| Content Strategy | Balanced default (user left content fit blank): all facts come from the research pairs in `sources/` with sources marked, while the teaching path and analogies are organized in this deck |
| Design Style | Direction 2 "Scientific journal"—textbook spread grid, thin dividers, serif titles paired with sans-serif body, formulas in their own banded area with a margin-note column |
| AI Image Acquisition Path | auto |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — workflow default (not specified by the user), as the open lecture needs a script |
| Custom Animations | enabled — explicit user request for "custom animations and Morph" |
| Narration Audio | disabled — workflow default (user did not request narration) |
| Created Date | 2026-09-12 |

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | PPT 4:3 |
| Dimensions | 1024 × 768 |
| viewBox | `0 0 1024 768` |
| Margins | Top and bottom 56 px, left and right 64 px |
| Content Area | x 64–960 (896 px content width), y 56–712 |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Mode References**: instructional, briefing
- **Mode Behavior**: Built on a teaching ladder: each page is one verifiable step in understanding, page titles are declarative ("summation becomes integration"), and each page's conclusion is the next page's premise; `instructional` handles concept decomposition and derivation order, while `briefing` handles the neutral, scannable, equally weighted presentation of the transform-pair table and application pages. Each section gives one intuition first, then the formula, then one line of "what this formula lets you do".
- **Visual style**: custom
- **Visual Style References**: swiss-minimal, editorial, data-journalism
- **Visual Style Behavior**: Textbook-spread language: `swiss-minimal` sets the 12-column grid, hard right angles and generous white space; `editorial` supplies thin rules, the margin-note column, section numbering and the serif/sans-serif interplay of hierarchy; `data-journalism` only handles the source line and scale annotations below formulas and charts. Formulas occupy their own light banded area (secondary_bg) starting with a 3 px primary vertical bar on the left, with a 200 px margin-note column on the right for "how to read it"; decoration is limited to thin lines, the banded area and scales, with no card shadows, no rounded corners and no gradients.
- **Theme**: An open lecture handout: the left page makes the argument, the right page holds the formulas and margin notes
- **Tone**: Restrained, precise, reproducible; like a well-typeset handout rather than a product launch

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #FFFFFF | Page base color, maximum contrast under projection |
| Secondary background | #F2F4F7 | Formula banded area, table headers, margin-note column background |
| Primary | #123B63 | Titles, formula bars, axes and structural lines |
| Accent | #C2452D | Frequency-side emphasis: key terms, harmonic peaks, conclusion markers |
| Secondary accent | #2E7D7B | Second color on the time side: raw waveforms, comparison sequences |
| Body text | #1B2027 | Body copy and formula text |
| Secondary text | #5A6472 | Margin notes, scales, source lines |
| Divider | #D6DBE1 | Thin rules, table rules, grid separators |

### AI Image Strategy

- **Image Rendering**: custom
- **Image Rendering References**: blueprint, editorial
- **Image Rendering Behavior**: Lecture-handout illustration rather than poster: `blueprint` supplies the technical-drawing language of equal-width scales, fine grid grounds and line-drawing feel, while `editorial` supplies the clean white space and clearly layered composition of a magazine infographic. Lines are evenly thin and solid, with no gradients, no glow and no 3D shadows; only the deck's primary color, time-domain teal and frequency-domain vermilion are used, on a paper-white ground.
- **Visual**: A composite waveform on the left gradually decomposing to the right into several evenly spaced single-frequency sines, ending in a row of frequency bars of varying heights; a light grid and scales suggest the coordinate system
- **Mood**: Calm and verifiable, like a textbook frontispiece diagram or Figure 1 of a scientific journal

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Serif/textbook face with flared stroke endings, carrying the "handout" character | SimSun | Cambria | serif |
| Body | Sans-serif, clear under projection, no blur in long sentences | Microsoft YaHei | Cambria | sans-serif |
| Formula | Mathematical typesetting face, same family as the exported native formulas | Cambria Math | Cambria Math | serif |
| Annotation | Small sans-serif, for margin notes and scales | Microsoft YaHei | Cambria | sans-serif |
| Footnote | Very small sans-serif, for source lines and page numbers | Microsoft YaHei | Cambria | sans-serif |
| Display | Large serif, for section numbers and order-of-magnitude figures | SimSun | Cambria | serif |

- **Title stack**: SimSun, Cambria, serif
- **Body stack**: Microsoft YaHei, Cambria, sans-serif
- **Formula stack**: Cambria Math, serif
- **Annotation stack**: Microsoft YaHei, Cambria, sans-serif
- **Footnote stack**: Microsoft YaHei, Cambria, sans-serif
- **Display stack**: SimSun, Cambria, serif
- **Role rationale**: A new `formula` role lets hand-drawn formulas in the SVG and the exported native formulas share the Cambria Math fallback, avoiding two sets of math glyphs on one page; `display` is used only for section numbers and order-of-magnitude figures (N², N log N) and stays within the title family.

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 24 |
| Title | 42 |
| Subtitle | 32 |
| Formula | 28 |
| Annotation | 18 |
| Footnote | 16 |
| Display | 60 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: Top to bottom—page title (declarative) → one line of intuition → formula band → margin-note reading / source line; the eye lands on the formula band first, then returns to the text on the left
- **Composition tendency**: A handout-style two-zone layout of main column + margin-note column; on formula pages the formula band runs across the main column and the margin note explains "how to read each symbol"; chart pages reverse this, with the chart in the top two-thirds and formulas and conclusions below
- **Cross-page continuity**: Each page has a section number (Display face) and section name at the top left; the formula-band style (light ground + left primary vertical bar) stays constant deck-wide and is this deck's identifying motif; the time domain is always teal and the frequency domain always vermilion
- **Spacing posture**: Variable by page rhythm—derivation pages dense, section openings and closing pages breathing
- **Spacing anchors**: page margin 64 px, block gap 32 px, column gutter 24 px, corner radius 0 px, body leading 1.55

## VI. Icon Usage Specification

- **Primary bundled library**: tabler-outline
- **Stroke Width**: 2

| Icon Path | Suitable Scenarios |
| --- | --- |
| icons/tabler-outline/wave-sine.svg | Time-domain waveforms, single-frequency components |
| icons/tabler-outline/math-function.svg | Formulas, functions and transforms |
| icons/tabler-outline/chart-histogram.svg | Spectra, amplitude distributions |
| icons/tabler-outline/photo.svg | Image-compression applications |
| icons/tabler-outline/wifi.svg | Wireless-communication applications |
| icons/tabler-outline/activity-heartbeat.svg | Medical-imaging applications |
| icons/tabler-outline/music.svg | Audio and equalization |
| icons/tabler-outline/clock.svg | Timelines, time shifts |
| icons/tabler-outline/repeat.svg | Periodicity, cycles and reversible round trips |
| icons/tabler-outline/book.svg | Historical documents and further reading |
| icons/tabler-outline/bulb.svg | Intuition prompts and summaries |
| icons/tabler-outline/arrows-right-left.svg | The paired relationship of the forward and inverse transforms |

## VII. Visualization Reference List

| Page | Family | Template | Usage |
| --- | --- | --- | --- |
| P05 | chart | column_chart | Show the amplitudes of the first few odd harmonics of a square wave decaying as 1/k |
| P08 | table | record_table | Four common transform pairs with their time-domain form, frequency-domain form and reading side by side |
| P13 | chart | line_chart | Compare the computational cost of N² and N·log₂N as N grows |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cover_wave_decomposition.png | 3168x1344 | 2.36:1 | Original master of the cover hero visual, used only to derive a copy at the placed size | Source | Not placed on the page | adaptive | ai | Generated | Abstract diagram: a composite waveform on the left separating to the right into three or four evenly spaced single-frequency sines, ending at the far right in a row of frequency bars of varying heights; a light grid and scales suggest the coordinate system; no text, no people | none | local |
| cover_wave_band.jpg | 1024x434 | 2.36:1 | Cover hero visual: a composite wave decomposing to the right into single-frequency sines and collapsing into frequency bars | Illustration | Full-width banded illustration across the lower half of the cover, with the title resting in the white space above it; do not let the waveform cross the title | adaptive | ai | Generated | Derived from cover_wave_decomposition.png; treatment=fit 1024x435; scaled down to the placed cover size, content unchanged | none | local |

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Filename**: match each SVG filename under `notes/`
- **Content**: One script paragraph per page: first a one-line transition into the page, then read the page's formula symbol by symbol (turning e^{-iωt}, integration limits and summation indices into plain language), and finish with one line stating the conclusion to take away; in the notes, repeat the source and year for historical and parameter claims so the speaker can cite them on the spot; do not alter facts on the page or add new numbers beyond it
- **Total duration**: About 45 minutes (15 pages, 2.5–3.5 minutes each on average, longer on derivation pages)
- **Notes style**: Lecture-style spoken language, explained for freshman level, allowing one Q&A interaction
- **Presentation purpose**: First teach the time-domain→frequency-domain path, then make the formulas portable for reuse
