<!-- ppt-master-schema: design-spec/v1 -->
# jilin_geohazard_rules_beautify - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | jilin_geohazard_rules_beautify |
| Canvas Format | ppt169 (1280×720) |
| Page Count | 20 |
| Primary Language | zh-CN |
| Target Audience | Project management personnel at natural resources authorities at the provincial, city, and county levels, and at participating units such as survey, design, construction, and supervision firms |
| Communication Intent | Interpret the "Measures for the Administration of Geological Hazard Remediation Projects in Jilin Province": first explain the background and policy basis, then set out the seven-chapter framework and the regulatory requirements for each stage, and finally summarize the main features, helping all parties clarify the procedures, responsibilities, and time limits |
| Desired Audience Outcome | Listeners know the origins and basis of the "Measures," understand the procedures and time limits for project inclusion, implementation, acceptance, and operation and maintenance, and can find their own unit's responsibilities by comparison |
| Core Message / Ask / Action | The "Measures" regulate the management of geological hazard remediation projects into a complete set of operating procedures covering everything from project inclusion, implementation, and acceptance to operation and maintenance and whole-process supervision |
| Delivery Context | Mainly page-by-page interpretation with a presenter at policy briefing sessions; secondarily as a public attachment on the government website for self-directed reading after the meeting |
| Artifact Afterlife | Publicly released, archived, and used as training reference for competent authorities at all levels and participating units |
| Reading Mode | balanced |
| Content Strategy | keep source wording and page structure verbatim (Beautify 1:1 locked: every page's text stays word-for-word unchanged, page count and page order stay unchanged, and only the layout, hierarchy, whitespace, and visual treatment are redone) |
| Design Style | Government provisions handbook (source-replication direction): white background, the source's government blue as the primary color, red marking key time limits and prohibited matters, with a mountain-shaped polyline as the cross-page motif |
| AI Image Acquisition Path | not applicable |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | disabled — final Stage-2 proactive policy (delegated): Beautify freezes text verbatim, and the source's notes pages contain only page-number placeholders with no script, so no script content is added |
| Custom Animations | enabled — explicit user instruction (2026-09-11, relayed by the coordinator: "the sample deck must have custom animations"; object level: the protagonist enters, the frame and supporting elements stay still, including Morph pairing); supersedes the earlier Stage-2 delegated value of disabled |
| Narration Audio | disabled — workflow default |
| Created Date | 2026-09-11 |

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | PPT 16:9 |
| Dimensions | 1280 × 720 |
| viewBox | `0 0 1280 720` |
| Margins | left/right 56px; top 24px (header area); bottom 32px |
| Content Area | x 56–1224, y 112–688 (body area below the header) |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Mode References**: briefing
- **Mode Behavior**: briefing serves as the sole basis: each page is neutral, complete, and searchable; the source's 20 pages correspond one to one, with order and text unchanged word for word, and page titles follow the source's chapter-style subject titles ("I. Background", "IV. Regulatory Content"); provisions at the same level have the same form and weight, with emphasis strengthened only on the keywords, time limits, and prohibited matters already marked in the source, and no concluding sentences are manufactured.
- **Visual style**: custom
- **Visual Style Behavior**: government provisions handbook: white paper surface; the header uses a dark subject title on the left + a blue chapter label + a circular department emblem in the top-right corner, with a thin divider line beneath the header whose left segment is replaced by a blue mountain-shaped polyline (taken from the emblem's mountain shape) as the running motif; provision headings use a full-width blue band (white text, yellow-highlighted keywords); parallel provisions use same-sized light-blue base panels or numbered rows, with numbering in large blue numerals or circular number badges; processes use vertical or horizontal numbered tracks with connector lines to express sequence; small corner radius (6px), no shadow, or only a slight shadow on screenshot cards; emphasis uses only two color tiers: blue bold for keywords, red bold for time limits, prohibitions, and key conclusions; screenshots are presented as white-bordered cards, and clipart keeps its original appearance with a thin frame.
- **Theme**: continuation of the government blue identity of the Jilin Provincial Department of Natural Resources — the source's blue headers, red emphasis, and department emblem; the source's scattered color blocks and art lettering are unified into one set of provisions-handbook layouts
- **Tone**: solemn, clear, easy to look up

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #FFFFFF | Page base color |
| Secondary background | #EEF4FB | Parallel provision panels, contents and process bases |
| Primary | #0070C0 | Source header blue: provision bands, numbering, connector lines, blue keyword emphasis |
| Accent | #D7141A | Source red emphasis: time limits, prohibited matters, key conclusions (bold) |
| Secondary accent | #E07A1F | Source orange: alternating main-feature titles, the "within the term" side in the in/out-of-warranty comparison in Chapter V |
| Body text | #1F2328 | Body text |
| Secondary text | #5A6472 | Annotations, English institution names, secondary explanations |
| Divider | #C9D6E5 | Thin dividers, panel strokes |
| Title text | #0B2A5B | Page titles, cover institution name (continuation of the source's deep navy #002060) |
| Highlight | #FFC000 | Yellow keyword highlight inside blue bands (same color as the source) |
| Panel edge | #5B9BD5 | Left color bar of panels, secondary numbering (the source theme's accent1) |

**Inline emphasis mapping (source → deck)**: source blue text #0000FF → Primary bold; source red text #FF0000 / #C00000 → Accent bold; source green text #00B050 (the contrast between "within the warranty period/construction unit" and the blue "beyond the warranty period/maintenance unit" on page 17) → Secondary accent bold; yellow text #FFC000 inside blue bands → Highlight. Only color roles are changed; emphasized words are never added, removed, or moved; same-color fragments cut line by line in the source are merged into one emphasis fragment; "inverted" paragraphs with red/blue backgrounds and black text inside are changed to "lead-in word colored + rest in body color."

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Proper sans-serif hei, bold | Microsoft YaHei | Arial | sans-serif |
| Body | Neutral sans-serif | Microsoft YaHei | Arial | sans-serif |
| Numeral | Geometric sans-serif figures, bold | Arial | Arial | sans-serif |

- **Title stack**: "Microsoft YaHei", Arial, sans-serif
- **Body stack**: "Microsoft YaHei", Arial, sans-serif
- **Numeral stack**: Arial, "Microsoft YaHei", sans-serif
- **Role rationale**: numeral is for the recurring step numbers, contents numbering, and provision ordinals (01–06, 1–5), using Arial bold to contrast with the Chinese body text.

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 24 |
| Title | 36 |
| Subtitle | 28 |
| Annotation | 18 |
| Cover title | 56 |
| Lead | 26 |
| Numeral | 32 |
| Footnote | 14 |

Body is derived from the first entry of `observed.sizes_pt`, 18pt (carrying 3190 characters) × 4/3 = 24px; the source canvas of 1280px has the same width as ppt169, with a scale factor of 1; this matches the actual rendered size of the body text on each page (mostly 18pt). Full pages (pages 6, 13, 15, 17) use 22px within a ±2px band.

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: header subject title → provision band/subheading → numbered items or paragraphs; readers first locate "which chapter and which article is being discussed," then read item by item
- **Composition tendency**: provision pages use "blue provision band + numbered grid/numbered track"; process and time-limit pages use numbered tracks with connector lines; pages with images use image-text columns, with screenshots presented as cards; the cover and back cover use full-width blue bands to carry the title
- **Cross-page continuity**: the header (subject title + chapter label + department emblem + mountain-shaped polyline divider) stays constant on pages 3–19; the "Article X: responsibilities of X unit during project implementation" bands on pages 8, 9, 11, and 13 have the same form; the number badge style is consistent throughout
- **Spacing posture**: mainly dense, with whitespace opened up on pages 12 and 18 according to page_rhythm
- **Spacing anchors**: page margin 56px · block gap 24px · column gutter 32px · corner radius 6px · body leading 1.45× (24px body line spacing about 35px)

## VI. Icon Usage Specification

- **Primary bundled library**: tabler-filled

| Icon Path | Suitable Scenarios |
| --- | --- |
| icons/tabler-filled/book.svg | General provisions, regulatory documents |
| icons/tabler-filled/database.svg | Project library, project inclusion |
| icons/tabler-filled/building-bridge-2.svg | Project implementation |
| icons/tabler-filled/clipboard-check.svg | Acceptance |
| icons/tabler-filled/shield-check.svg | Operation and maintenance, safety |
| icons/tabler-filled/eye.svg | Supervision and inspection, supervision |
| icons/tabler-filled/file-text.svg | Supplementary provisions, design documents |
| icons/tabler-filled/scale.svg | Management principles, regulatory basis |
| icons/tabler-filled/zoom-check.svg | Verification, review |
| icons/tabler-filled/calendar.svg | Deadlines |
| icons/tabler-filled/clock.svg | Time limits |
| icons/tabler-filled/archive.svg | Document archiving |
| icons/tabler-filled/list-check.svg | Document checklist |
| icons/tabler-filled/writing-sign.svg | Signing agreements, clarifying responsibilities |
| icons/tabler-filled/map-pin.svg | Setting up signs, project site |
| icons/tabler-filled/circle-check.svg | Reconciliation and write-off, completion |
| icons/tabler-filled/mountain.svg | Geological hazards, mountains |
| icons/tabler-filled/rosette.svg | Main features |
| icons/tabler-filled/flag.svg | Objectives, key points |
| icons/tabler-filled/alert-triangle.svg | Prohibitions, risks |
| icons/tabler-filled/briefcase.svg | Unit responsibilities |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1.jpeg | 550×550 | 1.00 | Jilin Provincial Department of Natural Resources emblem (institutional logo on the cover, contents, back cover, and content-page headers) | Logo | Circularly cropped emblem, enlarged on the cover/back cover, small in the top-right corner of content-page headers | adaptive | user | Existing | Used on source pages 1, 2, 20 and in layout headers; the source already displays it circularly cropped, and the circular crop only removes the corners of the cyan square base | none | local |
| 2.png | 886×763 | 1.16 | Page 3 evidence: screenshot of the public web page of the 2023 "Notice" | Screenshot | White-bordered screenshot card, placed beside the background paragraph as evidence of the "original notice" | no-crop | user | Existing | Right side of source page 3 | none | local |
| 3.png | 774×874 | 0.89 | Page 4 evidence: screenshot of the "Regulations on the Prevention and Control of Geological Hazards" page on the Chinese government website | Screenshot | Screenshot card, taking the upper area containing the website header and regulation title, stacked with the other two screenshots to form an evidence column | adaptive | user | Existing | Source page 4 is already cropped to an upper horizontal strip (display ratio 3.56); the focus is the top website header and the "Regulations on the Prevention and Control of Geological Hazards" title | none | local |
| 4.png | 1206×435 | 2.77 | Page 4 evidence: screenshot of the Ministry of Natural Resources regulations page "Measures for the Administration of Qualifications of Geological Hazard Prevention and Control Units" | Screenshot | Screenshot card in the evidence column, fully displayed | no-crop | user | Existing | Source page 4 | none | local |
| 5.png | 795×255 | 3.12 | Page 4 evidence: screenshot of the "Regulations of Jilin Province on the Prevention and Control of Geological Hazards" page on the National Database of Laws and Regulations | Screenshot | Screenshot card in the evidence column, fully displayed | no-crop | user | Existing | Source page 4 | none | local |
| 6.jpeg | 500×375 | 1.33 | Page 7 image: "Government Procurement - Open · Fair · Just" clipart, corresponding to Article 8 "government procurement" | Clipart | Image above the article 8 paragraph in the same column, fully displayed with a thin frame | no-crop | user | Existing | Bottom of source page 7 (the source cropped it to 1.14); the image contains text and is fully displayed | none | local |
| 7.jpeg | 375×279 | 1.34 | Page 7 image: "Lifetime Quality Responsibility" cartoon (survey, design, construction, supervision), corresponding to the responsibilities of the competent authority under Article 7 | Clipart | Image above the article 7 paragraph in the same column, fully displayed with a thin frame | no-crop | user | Existing | Top of source page 7 | none | local |
| 8.jpeg | 430×242 | 1.78 | Page 12 image: silhouette illustration of subcontracting, illegal subcontracting, and affiliation, corresponding to Article 15's prohibition on subcontracting/illegal subcontracting | Clipart | Image card on the right, placed beside the provision on the left | no-crop | user | Existing | Source page 12 (the source cropped it to 1.12); the image contains the words "subcontracting/illegal subcontracting/affiliation" and is fully displayed | none | local |

## X. Speaker Notes Requirements

- **Generation**: disabled
