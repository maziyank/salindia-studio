<!-- ppt-master-schema: design-spec/v1 -->
# The Festival Written in Chalk · Teacher's Day Chalkboard Newspaper - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | The Festival Written in Chalk · Teacher's Day Chalkboard Newspaper |
| Canvas Format | PPT 16:9 (1280×720) |
| Page Count | 13 |
| Primary Language | zh-Hans-CN |
| Target Audience | Primary and secondary school teachers and students, plus parents visiting the school, and the publicity committee members and homeroom teachers responsible for making the chalkboard newspaper; they know Teacher's Day is September 10, but can hardly explain how that date was decided, and have never seen the overall figures for the teaching workforce |
| Communication Intent | First explain clearly where Teacher's Day came from (the chain of four proposals for setting the holiday and four date changes), then use official data to give the group called "teachers" a concrete sense of scale, and finally land on an expression of respect for teachers that can be made today; in order, "explaining the origin" takes priority over "telling the data," and the data serves the emotional landing point |
| Desired Audience Outcome | After watching, the audience can explain why Teacher's Day is set on September 10, can cite at least one classic anecdote about respecting teachers, and is willing to say something specific to their teacher today |
| Core Message / Ask / Action | Teacher's Day did not come out of nowhere — it was proposed four times and had its date changed four times before landing on September 10 in 1985; today, 18.7010 million full-time teachers stand behind the podium across the country |
| Delivery Context | Primary: classroom projection, narrated page by page by the teacher or publicity committee member during a class meeting; secondary: retained after export as material for the school's WeChat public account posts and as a draft for a printed chalkboard |
| Artifact Afterlife | Archived and reused — a new set of data can be swapped in for Teacher's Day next year; individual pages can also be split out as layout references for chalkboard newspapers |
| Reading Mode | balanced |
| Content Strategy | Self-gathered facts serve as the sole source of figures and historical facts; official consensus and rumors of uncertain provenance are written separately and labeled; the layout freely reorganizes around chalkboard newspaper columns, unconstrained by the paragraph order of the source document |
| Design Style | Chalkboard newspaper: deep board surface + dry chalk strokes + powdery chalk accents; each page is one board layout (masthead + main column + small columns + chalk flourishes) |
| AI Image Acquisition Path | auto |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — final Stage-2 proactive default is `true`, and the user did not instruct otherwise |
| Custom Animations | enabled — the user explicitly requested `animations.json` and custom entrance/continuation animations in the task brief |
| Narration Audio | disabled — final Stage-2 proactive default is `false` |
| Created Date | 2026-09-10 |

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | PPT 16:9 |
| Dimensions | 1280 × 720 |
| viewBox | `0 0 1280 720` |
| Margins | 56px on all sides; leave an additional 20px chalk margin inside the wooden frame of the board |
| Content Area | x 56–1224, y 56–664 (usable 1168 × 608) |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Mode References**: narrative, instructional
- **Mode Behavior**: the overall through-line follows narrative's situation → tension → resolution to trace the winding path of "Teacher's Day was proposed four times and had its date changed four times before landing on September 10"; within each page it shifts to instructional's parallel blocks — one main column explains this segment thoroughly, while two to three small columns (numbers corner / trivia corner / quotes corner) carry scannable fragments in parallel, making a multi-column board like a real chalkboard newspaper. Transition pages complete act changes with a board-wiped-by-eraser motion.
- **Visual style**: chalkboard
- **Theme**: a whole row of chalkboard newspapers on the back wall of a classroom — deep board surface, wooden frame, chalk tray; the masthead is handwritten chalk lettering, the main column is circled by a hand-drawn chalk frame, the small columns are outlined with chalk lines that skip the alignment points, and the footer has chalk dust and half a chalk stub
- **Tone**: nostalgic, warm, classroom-like; neither stiff nor cutesy

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #1E2B27 | Main board surface color (deep ink-green slate) |
| Secondary background | #26352F | Column base panels, board subdivisions, slightly brighter blocks inside the wooden frame |
| Primary | #F4F1E8 | Main chalk white — the main strokes of the masthead, main title, and main column body text |
| Accent | #F3C969 | Powdery warm yellow — emphasis circles, key numbers, current node |
| Secondary accent | #9FD0C0 | Powdery mint green — secondary emphasis, second chart series, timeline ticks |
| Body text | #E8E4D8 | Body chalk lettering |
| Secondary text | #B4AE9E | Annotations, column signatures, captions, source lines |
| Divider | #46564F | Chalk column dividers, table rules, column borders |
| Chalk rose | #E8A0A8 | Powdery rouge — third chart series and quotation marks |
| Surface | #2B3A34 | Base of small column cards raised one level |
| Grid | #38473F | Hairline grid lines in charts (lighter than divider) |
| Block shade | #24322C | Offset shadow block of hand-drawn frames (flat fill, not a shadow) |

### AI Image Strategy

- **Image Rendering**: chalkboard
- **Visual**: chalk drawings on dark slate — dry, fuzzy white main lines, powdery colored stippling, broken and dusty stroke ends, no gradients or highlights, no outlined borders
- **Mood**: the chalkboard newspaper that was just finished during the class break, chalk dust still floating in the air; like a corner photographed from the back wall of an elementary classroom

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Handwritten kai, with the staccato feel of chalk writing | KaiTi | Trebuchet MS | serif |
| Body | Clear hei (sans-serif), readable when projected | Microsoft YaHei | Arial | sans-serif |
| Quote | Classical Chinese quotations, kai with a vertical-writing feel | KaiTi | Times New Roman | serif |
| Data | Tabular figures, dedicated to charts and the numbers corner | Trebuchet MS | Trebuchet MS | sans-serif |
| Annotation | Small-print annotations and captions | Microsoft YaHei | Arial | sans-serif |
| Emphasis | Tabular figures, emphasis on ratios | Trebuchet MS | Trebuchet MS | sans-serif |

- **Typography upgrade (Reference)**: if the target machine has "STXingkai" or "Founder Chalk" installed, either can replace the Title and Quote roles for a stronger handwritten chalk feel; keep KaiTi when not installed
- **Title stack**: `KaiTi, "Trebuchet MS", serif`
- **Body stack**: `"Microsoft YaHei", Arial, sans-serif`
- **Quote stack**: `KaiTi, "Times New Roman", serif`
- **Data stack**: `"Trebuchet MS", "Microsoft YaHei", sans-serif`
- **Annotation stack**: `"Microsoft YaHei", Arial, sans-serif`
- **Emphasis stack**: `"Trebuchet MS", "Microsoft YaHei", sans-serif`
- **Role rationale**: Emphasis is the ratio display tier for the three student-teacher ratio figures that recur on P09; it sits below Data's 64 and above Subtitle, so it must be named separately; Quote and Data each need a different family — classical Chinese quotations need the written posture of kai, whereas KaiTi's figures are not tabular, so charts and the numbers corner must switch to Trebuchet MS with tabular figures

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 24 |
| Title | 44 |
| Subtitle | 32 |
| Cover title | 84 |
| Column head | 28 |
| Lead | 30 |
| Quote | 30 |
| Data | 64 |
| Annotation | 18 |
| Emphasis | 40 |
| Footnote | 16 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: the eye enters from the masthead in the top-left corner (art lettering + native title), reads down along the main column toward the bottom right, then is led by chalk flourishes to the small columns on the right or below; each page has only one main column
- **Composition tendency**: a board-style subdivision with multiple columns per layout — the main column takes about two-thirds, and the small columns line up along one edge; subdivision relies on chalk lines and whitespace, not stacked cards
- **Cross-page continuity**: the wooden frame and chalk tray recur on every page and never move; the masthead is always at the top left; there is always half a chalk stub and chalk dust in the bottom-right footer; the timeline arc advances continuously across P03–P05
- **Spacing posture**: variable by page rhythm — anchor pages are airy, dense pages fill their columns but keep generous line spacing within each
- **Spacing anchors**: page margin 56px; block spacing 32px; column gutter 40px; corner radius 12px; body line height 38px

## VI. Icon Usage Specification

- **Primary bundled library**: tabler-outline
- **Stroke Width**: 2

| Icon Path | Suitable Scenarios |
| --- | --- |
| icons/tabler-outline/chalkboard-teacher.svg | Teacher, podium, classroom roles |
| icons/tabler-outline/school.svg | School, school stage, campus scenes |
| icons/tabler-outline/pencil.svg | Writing, proposal, drafting |
| icons/tabler-outline/book-2.svg | Classics, lessons, quotation sources |
| icons/tabler-outline/calendar-event.svg | Dates, nodes, date changes |
| icons/tabler-outline/quote.svg | Quotes corner, quotation marks |
| icons/tabler-outline/award.svg | Commendation, outstanding teachers |
| icons/tabler-outline/users-group.svg | Teaching workforce, headcount scale |
| icons/tabler-outline/star.svg | Chalk star flourishes, emphasis marks |
| icons/tabler-outline/bulb.svg | Trivia corner, tips |
| icons/tabler-outline/ruler-2.svg | Measures, ratios, student-teacher ratio |
| icons/tabler-outline/world.svg | Teacher's Day in various countries |
| icons/tabler-outline/snowflake.svg | Standing in the Snow at the Cheng Gate |
| icons/tabler-outline/mail-heart.svg | Letters of appreciation, words for the teacher |
| icons/tabler-outline/link.svg | Source links column |

## VII. Visualization Reference List

| Page | Family | Template | Usage |
| --- | --- | --- | --- |
| P08 | chart | column_chart | Compare the number of full-time teachers by school stage in 2025, turning "18.7 million" into seven readable columns |
| P09 | chart | horizontal_bar_chart | Compare the share of full-time teachers with a bachelor's degree or above across four school stages, showing the steps of the educational structure |
| P10 | table | record_table | Six countries/international organizations each take one row, listing the Teacher's Day date and its origin |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cover_lettering.png | 1760×627 | 2.81:1 | Cover masthead art lettering "The Festival Written in Chalk" | Illustration | Large handwritten chalk lettering spanning the upper half of the cover, with the native subtitle starting on a new line directly below | no-crop | slice | Generated | Derived from cover_head_sheet.png; grid cell 1 | embedded | local |
| head_p02.png | 800×158 | 5.06:1 | P02 masthead lettering | Illustration | Top-left corner of the masthead, with the native subtitle at its bottom right | no-crop | slice | Generated | Derived from head_sheet_a.png; grid cell 1 | embedded | local |
| head_p03.png | 800×124 | 6.46:1 | P03 masthead lettering | Illustration | Top-left corner of the masthead | no-crop | slice | Generated | Derived from head_sheet_a.png; grid cell 2 | embedded | local |
| head_p04.png | 800×139 | 5.75:1 | P04 masthead lettering | Illustration | Top-left corner of the masthead, continuing in the same position as P03 | no-crop | slice | Generated | Derived from head_sheet_a.png; grid cell 3 | embedded | local |
| head_p05.png | 800×170 | 4.7:1 | P05 masthead lettering | Illustration | Top-left corner of the masthead | no-crop | slice | Generated | Derived from head_sheet_a.png; grid cell 4 | embedded | local |
| head_p06.png | 800×174 | 4.61:1 | P06 masthead lettering | Illustration | Top-left corner of the masthead | no-crop | slice | Generated | Derived from head_sheet_a.png; grid cell 5 | embedded | local |
| head_p07.png | 1400×255 | 5.49:1 | P07 transition page masthead lettering | Illustration | Enlarged and centered as large interlude type | no-crop | slice | Generated | Derived from head_sheet_a.png; grid cell 6 | embedded | local |
| head_p08.png | 800×148 | 5.4:1 | P08 masthead lettering | Illustration | Top-left corner of the masthead | no-crop | slice | Generated | Derived from head_sheet_b.png; grid cell 1 | embedded | local |
| head_p09.png | 800×143 | 5.58:1 | P09 masthead lettering | Illustration | Top-left corner of the masthead | no-crop | slice | Generated | Derived from head_sheet_b.png; grid cell 2 | embedded | local |
| head_p10.png | 800×201 | 3.99:1 | P10 masthead lettering | Illustration | Top-left corner of the masthead | no-crop | slice | Generated | Derived from head_sheet_b.png; grid cell 3 | embedded | local |
| head_p11.png | 800×234 | 3.42:1 | P11 masthead lettering | Illustration | Top-left corner of the masthead | no-crop | slice | Generated | Derived from head_sheet_b.png; grid cell 4 | embedded | local |
| head_p12.png | 800×251 | 3.18:1 | P12 masthead lettering | Illustration | Top-left corner of the masthead | no-crop | slice | Generated | Derived from head_sheet_b.png; grid cell 5 | embedded | local |
| head_p13.png | 800×201 | 3.98:1 | P13 masthead lettering | Illustration | Top-left corner of the masthead | no-crop | slice | Generated | Derived from head_sheet_b.png; grid cell 6 | embedded | local |
| art_chalk_stub.png | 694×483 | 1.44:1 | Half a chalk stub and the eraser — recurring footer object and continuation piece | Illustration | Reproduced at small size in the bottom-right footer; enlarged as the protagonist on P07 | no-crop | slice | Generated | Derived from chalk_sheet.png; grid cell 1 | none | local |
| art_podium.png | 765×593 | 1.29:1 | A podium and a corner of the blackboard — scene anchor for the cover and numbers pages | Illustration | Overlapping the wooden frame in the bottom-right corner of the cover; shrunk to a column corner mark on P08 | no-crop | slice | Generated | Derived from chalk_sheet.png; grid cell 2 | none | local |
| art_book_brush.png | 792×519 | 1.53:1 | Thread-bound book and brush — illustration for the anecdotes and quotations column | Illustration | Right side of the main column on P11 | no-crop | slice | Generated | Derived from chalk_sheet.png; grid cell 3 | none | local |
| art_snow_gate.png | 800×604 | 1.32:1 | Standing in the Snow at the Cheng Gate — two figures before a gate in the snow | Illustration | Main visual of the P11 main column, placed left and right with the quotation | no-crop | slice | Generated | Derived from chalk_sheet.png; grid cell 4 | none | local |
| art_globe_caps.png | 800×511 | 1.56:1 | Globe and academic caps — illustration for the Teacher's Day around the world column | Illustration | In the whitespace at the top-right of the P10 table | no-crop | slice | Generated | Derived from chalk_sheet.png; grid cell 5 | none | local |
| art_flower_card.png | 771×469 | 1.64:1 | Chalk flower and greeting card — closing tail flourish | Illustration | Tail flourish at the bottom right of P13 | no-crop | slice | Generated | Derived from chalk_sheet.png; grid cell 6 | none | local |

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Filename**: match each SVG filename under `notes/`
- **Content**: written for each page for the teacher or publicity committee member standing in front of the class presenting this board — first, in one sentence, point the audience to this page's board layout, then speak in the order of the main column and the small columns; all figures and historical facts only restate what is already on the page and introduce no facts beyond it; for classical Chinese quotations, read the original first and then give one plain-language sentence; any rumor of uncertain provenance is never mentioned
- **Total duration**: about 11–13 minutes for the whole deck, averaging 50–60 seconds per page, with the P07 transition page at about 20 seconds
- **Notes style**: conversational — classroom spoken language, free to pose questions directly to the students
- **Presentation purpose**: first explain Teacher's Day's origin clearly, then use official data to give the teaching community a sense of scale, and finally land on an expression of respect for teachers that can be made today
