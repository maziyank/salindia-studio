<!-- ppt-master-schema: design-spec/v1 -->
# Fire Control Room Duty Manual - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | Fire Control Room Duty Manual |
| Canvas Format | PPT 16:9 (1280×720) |
| Page Count | 16 |
| Primary Language | zh-CN |
| Target Audience | Newly appointed fire control room operators (monitoring/operation track personnel who hold or are obtaining a fire facility operator certificate); trained at the level of device keys, but have not yet connected the duty rules scattered across national standards, regulations, and statistics into a single derivable judgment axis |
| Communication Intent | Primarily instructional, secondarily for handover records: first establish the judgment axis of "alarm signal → which level are we at → what to do next", then trace each level's rules back to the mechanism they depend on, and finally deliver a checklist and staffing table that can be carried on shift |
| Desired Audience Outcome | On receiving an alarm, an operator can state without opening the manual which level they are at and the one correct action for that level, and can correctly complete duty and handover records |
| Core Message / Ask / Action | Duty is not watching the screen; it is driving every alarm signal to a definite level and performing the one correct action for that level |
| Delivery Context | An instructor-led internal onboarding course of about 35 minutes; afterwards kept as an electronic manual for reference during shifts |
| Artifact Afterlife | Pre-shift self-checks and team refresher training; the checklist page and staffing table page must be printable or exportable for editing on their own |
| Reading Mode | balanced |
| Content Strategy | Reorganize the duty rules in GB 25506-2010, the Fire Protection Law, the national occupational standard, and annual fire statistics into a single four-level judgment axis; never extrapolate facts—any self-built grading, framework, or inference is marked "compiled" on the page, and quotations from provisions carry their article numbers |
| Design Style | Duty Manual Style: judgment-style titles, mechanism before rule, rules traced back to mechanism pages; dark ground with a hard grid, zero-radius hairline containers, a left-edge progress indicator rail, and a fixed division of labor between two accent colors |
| AI Image Acquisition Path | auto |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — final Stage-2 proactive recommendation (default true) |
| Custom Animations | enabled — the user explicitly requested custom animations in this run's instructions |
| Narration Audio | disabled — final Stage-2 proactive recommendation (default false) |
| Created Date | 2026-09-11 |

- **Template Application**: Adopt the entire method layer and visual defaults of the duty-manual Style: titles written as sentences that can be judged, mechanism pages before rule pages, and every rule tagged with the mechanism page it traces back to; dark ground, zero-radius hairline containers, a left-edge progress rail (the current section lit in the accent color, the whole rail turning to the warning color on counterexample pages), and a fixed division of labor between the two accent colors (yellow-green carries key quantities and correct practices; orange-red carries danger, prohibitions, and the highest severity level). The Style provides no prototype or structure, so pages use a freely designed flat structure; the Style's fallback palette and font table are adopted wholesale, since this project has no Brand/Deck identity to override them. §VII Review Focus in the Style serves only as a self-check list and does not trigger a visual-review phase.

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | PPT 16:9 |
| Dimensions | 1280 × 720 |
| viewBox | `0 0 1280 720` |
| Margins | top 56 / bottom 56 / left 96 (including the 24-px left rail plus gap) / right 64 |
| Content Area | x 96–1216, y 56–664 |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Mode References**: instructional, pyramid
- **Mode Behavior**: Each section opens with a conclusion that can be judged, then explains the mechanism in a three-beat rhythm of "unpack—expand—apply": first what the object is and what it costs, then under what conditions it changes, and finally the configuration and actions it requires. The deck keeps only one vertical judgment axis, so any page can answer "which level and which step are we at now". Titles are written as judgment sentences, not noun phrases.
- **Visual style**: custom
- **Visual Style References**: swiss-minimal, blueprint, dark-tech
- **Visual Style Behavior**: A strict grid manual on a dark ground. swiss-minimal handles baseline bars, hard left-aligned edges, and ample whitespace; blueprint handles hairline grids, leader-line callouts, and section-style diagram layouts; dark-tech handles fluorescent-level emphasis and geometric precision on dark ground. Containers are always zero-radius hairline boxes, with no shadow and no glow. A section progress rail is fixed along the left edge, the current section lit in the accent color and the whole rail turning to the warning color for off-axis content.
- **Theme**: A technical manual hung at the duty desk: lines carry information, not decoration; the judgment axis runs through the whole book, so readers always know which cell they are in
- **Tone**: Restrained, precise, actionable; no emotional appeals, no hollow words like "must" or "remember"; speak through article numbers and costs

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #0E1B2E | Deck-wide dark ground |
| Secondary background | #1A2C46 | Panels, table headers, diagram substrate |
| Primary | #4A9FD8 | Structural lines, secondary headings, primary chart series |
| Accent | #D8F04A | Key quantities, current level, correct practices |
| Secondary accent | #E85D2B | Danger, prohibitions, highest-risk level, and off-axis content |
| Body text | #DCE6F0 | Body copy and main labels |
| Secondary text | #8FA3BC | Annotations, footnotes, source lines |
| Divider | #2A3F5C | Dividers and container strokes |
| Surface | #16273D | Alternating table rows and secondary panel grounds, heavier than Secondary background |
| Grid | #1C2E49 | Hairline grid background, always weaker than Divider |
| Scrim | #0A1422 | Directional scrim base laid over live photos (used with transparency) |

### AI Image Strategy

- **Image Rendering**: custom
- **Visual**: Two complementary registers share the same dark ground and the same accent set—one is white equal-stroke technical line art (no fills, orthogonal connectors, endpoint dots, leader-line callouts), the other is cool-lit dark live photography (duty desk, alarm control panel, status knob), with no text inside any image
- **Mood**: As if an engineering drawing set and a set of night-shift site records were bound into one manual; the former references engineering blueprints, the latter the calm of a night duty room lit only by screens
- **Image Rendering Behavior**: blueprint handles single stroke width, leader lines, and section-style framing; vector-illustration handles clean flat subjects with no gradient fills; digital-dashboard handles the look of fluorescent annotation colors and gauge-style numeric readouts. Subjects in line art are always outlined with even hairlines and left unfilled; flow direction is shown with parallel flow lines and arrows; only the two accent colors are used—yellow-green for key quantities, orange-red for danger—with no gradients, no shadows, no depth of field, and no text inside the image. Live photos keep the same dark ground and the same cool light direction, inset with hard right-angle edges and no feathering, rounding, or tilt; where text must sit, use a directional scrim rather than darkening the whole frame.
- **Image Rendering References**: blueprint, vector-illustration, digital-dashboard

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Neutral sans-serif, square and precise; the weight comes from the judgment sentence itself | Microsoft YaHei | Arial | sans-serif |
| Body | Same family as titles; long mechanism paragraphs stay comfortable to read | Microsoft YaHei | Arial | sans-serif |
| Display | Ultra-heavy sans-serif, for chapter numbers, level markers, and impact numbers | Arial Black | Arial Black | sans-serif |
| Data | Tabular figures of equal width and height, aligning table and chart values | Arial | Arial | sans-serif |
| Annotation | Small-size annotations and leader-line labels in the body family | Microsoft YaHei | Arial | sans-serif |
| Footnote | Source lines and page numbers in the body family | Microsoft YaHei | Arial | sans-serif |

- **Title stack**: `'Microsoft YaHei', Arial, sans-serif`
- **Body stack**: `'Microsoft YaHei', Arial, sans-serif`
- **Display stack**: `'Arial Black', 'Microsoft YaHei', sans-serif`
- **Data stack**: `Arial, 'Microsoft YaHei', sans-serif`
- **Annotation stack**: `'Microsoft YaHei', Arial, sans-serif`
- **Footnote stack**: `'Microsoft YaHei', Arial, sans-serif`
- **Role rationale**: Display and Data each switch families—Display uses Arial Black for weight contrast against body copy and carries chapter numbers, level markers, and impact numbers; Data uses Arial for tabular figures, so native table and chart values stay in column even when right-aligned.

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 24 |
| Title | 40 |
| Subtitle | 30 |
| Lead | 28 |
| Display | 96 |
| Data | 22 |
| Annotation | 18 |
| Footnote | 16 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: The left rail first answers "which section", the title runs across the top as the judgment sentence, evidence and diagrams unfold to the lower right, and the page closes with a single actionable conclusion line at the bottom
- **Composition tendency**: Hard left-aligned two-column or asymmetric splits; image and text swap left and right between adjacent pages to create rhythm; mechanism-page diagrams take about half a page
- **Cross-page continuity**: The left progress rail appears on every page, split into four segments for the four sections; once the four level markers of the judgment axis are established on page 7, they recur in the same shape and position on every level page; the source line is fixed on the same footer baseline
- **Spacing posture**: Mechanism and table pages are dense; divider and technical-highlight pages breathe; each section has at least one visibly low-density page as a rest
- **Spacing anchors**: page margin 56 px · block gap 28 px · column gap 32 px · corner radius 0 px · body line height 1.55

## VI. Icon Usage Specification

- **Primary bundled library**: tabler-outline
- **Stroke Width**: 2

| Icon Path | Suitable Scenarios |
| --- | --- |
| icons/tabler-outline/bell.svg | Alarm signals, alarm arrival |
| icons/tabler-outline/alert-triangle.svg | Risk warnings, off-axis content |
| icons/tabler-outline/phone.svg | Dialing 119, calling external responders |
| icons/tabler-outline/clipboard-check.svg | Item-by-item shift handover checks |
| icons/tabler-outline/users.svg | Staffing and positions per shift |
| icons/tabler-outline/clock.svg | Time limits, time periods |
| icons/tabler-outline/flame.svg | Fire confirmation, seat of fire |
| icons/tabler-outline/device-desktop.svg | Graphic display device |
| icons/tabler-outline/toggle-right.svg | Auto/manual status |
| icons/tabler-outline/door-exit.svg | Evacuation and safety exits |
| icons/tabler-outline/certificate.svg | Occupational qualification certificate |
| icons/tabler-outline/file-text.svg | Records and archive documents |
| icons/tabler-outline/link.svg | Rule traceability and source links |
| icons/tabler-outline/ban.svg | Prohibited practices |
| icons/tabler-outline/droplet.svg | Fire water storage and water levels |
| icons/tabler-outline/wind.svg | Smoke control and exhaust fans |
| icons/tabler-outline/eye.svg | Verification, observation |
| icons/tabler-outline/checklist.svg | Checklist items and inspection records |

## VII. Visualization Reference List

| Page | Family | Template | Usage |
| --- | --- | --- | --- |
| P03 | chart | grouped_bar_chart | Within the same year, side-by-side comparison of the two time periods' shares of fire incidents and of deaths |
| P13 | table | record_table | Item-by-item shift handover check record: check item, pass criterion, governing provision, risk averted |
| P14 | table | record_table | Positions per shift: headcount, qualification requirements, main duties and basis |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cover_control_room_night.png | 2752x1536 | 16:9 | Raw generation of the cover scene, for derivation only | Source | The raw generation is not used on a page; the derivative handles the full bleed | adaptive | ai | Generated | Interior of a fire control room at night: a row of fire alarm controllers and a wall of graphic display screens glowing dimly, cool blue night tones, duty desk in the foreground, no faces, the left half calm and the right half carrying equipment | none | hero_page |
| cover_control_room_night_fit.jpg | 1280x714 | 16:9 | Full-bleed cover scene (Slide 01) | Live photo | Full bleed across the page, with a directional scrim fading from right to left, keeping the judgment-sentence title in the calm left half | adaptive | ai | Generated | Derived from cover_control_room_night.png; treatment=fit 1280x720; downscaled to planned on-screen size | none | hero_page |
| divider_alarm_panel.png | 2752x1536 | 16:9 | Raw generation of the section-1 divider background, for derivation only | Source | The raw generation is not used on a page; the derivative handles the full bleed | adaptive | ai | Generated | Close-up of a fire alarm controller panel: an array of indicator lights and rows of buttons, angled framing, dark background, cool light, black space at left | none | hero_page |
| divider_alarm_panel_fit.jpg | 1280x714 | 16:9 | Section-1 divider background (Slide 04) | Live photo | Full-bleed background; the oversized chapter number and judgment sentence sit in the calm left area, with the right side left to the panel itself | adaptive | ai | Generated | Derived from divider_alarm_panel.png; treatment=fit 1280x720; downscaled to planned on-screen size | none | hero_page |
| divider_duty_log.png | 2752x1536 | 16:9 | Raw generation of the section-2 divider background, for derivation only | Source | The raw generation is not used on a page; the derivative handles the full bleed | adaptive | ai | Generated | Overhead view of the duty desk: an open blank duty logbook, flashlight, and walkie-talkie clustered in the left half, the right half left empty, cool light | none | hero_page |
| divider_duty_log_fit.jpg | 1280x714 | 16:9 | Section-2 divider background (Slide 12) | Live photo | Full-bleed background; the chapter number and judgment sentence sit in the calm right area | adaptive | ai | Generated | Derived from divider_duty_log.png; treatment=fit 1280x720; downscaled to planned on-screen size | none | hero_page |
| diagram_signal_chain.png | 2528x1696 | 3:2 | Raw generation of the signal chain diagram, for derivation only | Source | The raw generation is not used on a page; the derivative handles the half-page line diagram | no-crop | ai | Generated | White equal-stroke technical line art: detectors and manual call points feed through orthogonal connectors into the fire alarm controller, then to the fire linkage controller and controlled equipment, plus a branch pointing to the remote monitoring center; small dots at endpoints, arrows showing flow direction, no fills, no text | none | local |
| diagram_signal_chain_fit.png | 715x480 | 3:2 | Signal chain from detector to monitoring center (Slide 06) | Line art | Half-page line diagram on the right side of the page, with the time-limit judgment sentence and leader-line callouts on the left | no-crop | ai | Generated | Derived from diagram_signal_chain.png; treatment=fit 720x480; downscaled to planned on-screen size | none | local |
| counter_auto_manual_switch.png | 2048x2048 | 1:1 | Raw generation of the counterexample page key visual, for derivation only | Source | The raw generation is not used on a page; the derivative handles the square key visual | adaptive | ai | Generated | Close-up of a rotary status selector knob on a linkage controller panel, the pointer clearly off the straight-up position, two status indicator lights beside it, cool light, no text | none | local |
| counter_auto_manual_switch_fit.jpg | 720x720 | 1:1 | Counterexample page key visual: auto/manual status knob (Slide 15) | Live photo | A single key visual on the right, hard-edged square inset, with the prohibition mark overlaid on it and the left side reserved for the mechanism and penalties | adaptive | ai | Generated | Derived from counter_auto_manual_switch.png; treatment=fit 720x720; downscaled to planned on-screen size | none | local |

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Filename**: match each SVG filename under `notes/`
- **Content**: Each page's notes pick up that page's judgment sentence, giving the conclusion first and support after; provisions always cite article numbers, and any compiled grading, division of duties, or inference explicitly states that this manual compiled it; do not introduce facts not on the page, and do not repeat the on-page text
- **Total duration**: about 35 minutes; 1.5–3 minutes per page, with table pages and counterexample pages running longer
- **Notes style**: Instructor speaking, yet restrained—conclusion before support; connect transitions through cause and effect, avoiding filler such as "next, let's look at"
- **Presentation purpose**: Primarily instructional, secondarily for handover records: establish the judgment axis of "alarm signal → which level are we at → what to do next"
