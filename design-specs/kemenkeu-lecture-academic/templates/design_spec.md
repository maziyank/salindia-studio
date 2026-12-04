---
deck_id: kemenkeu-lecture-academic
kind: deck
category: government
summary: Lecture-style deck for the Indonesian Ministry of Finance, built on a white canvas with a blue top edge, a takeaway rail, a three-step worked example, and a numbered takeaways page.
keywords:
  - kemenkeu
  - ministry of finance
  - government
  - lecture
  - teaching
  - academic
  - course
  - training
primary_color: "#005FAC"
canvas_format: ppt169
canvas_width: 1280
canvas_height: 720
canvas_viewbox: "0 0 1280 720"
replication_mode: standard
native_structure_mode: structured
page_count: 8
---

# Kemenkeu Lecture Academic

## I. Template Overview

| Application context | Detail |
| --- | --- |
| Purpose | Teaching material for Kemenkeu training courses and guest lectures: one idea per page, a worked example in the middle, and four takeaways at the end. |
| Audience | Students in fiscal-policy, budgeting, and public-finance programmes, plus lecturers who present from a screen or a printed handout. |
| Occasion | Course sessions, in-house training, and university lectures hosted with a Kemenkeu lecturer. |
| Tone | Clear, patient, and scholarly. Blue carries structure, yellow marks attention and numbering, near-black carries the reading. |

Design tone:

- White canvas with a 6 px blue top edge and a 120 px yellow signal above it; a hairline footer closes every body page.
- Lecture rhythm: 80 px side margins and a 30 px page title; each body page owns one idea, and the takeaway rail repeats the sentence the class should remember.
- Variative by teaching move: title cover, agenda outline, section divider, reading page, three-step worked example, aspect comparison table, numbered takeaways, closing with a question prompt.
- Tinted panels hold summaries and questions, never long prose. Hairlines separate rows instead of boxes and shadows.

## II. Color Scheme

| Role | Hex | Usage |
| --- | --- | --- |
| Canvas | `#FFFFFF` | Page background on all pages. |
| Surface | `#F7F9FC` | Takeaway rail, agenda current-session panel, question block. |
| Primary | `#005FAC` | Blue 100. Top edge, section labels, eyebrows, step numerals, example step rules. |
| Primary 20 | `#CCDFEE` | Supporting copy on the blue cover and closing blocks. |
| Accent | `#FAB715` | Yellow. Signal rules, agenda and summary numerals, third example step, question and takeaway edges. |
| Dark panel | `#001322` | Comparison table head only. |
| Body text | `#111111` | Titles and emphasised statements. |
| Secondary text | `#333333` | Body paragraphs and table cells. |
| Tertiary text | `#666666` | Dates, affiliation, contact line. |
| Muted text | `#999999` | Source line and slide number. |
| Divider | `#E4E9F0` | Hairline rules and panel frames. |

Yellow is a fill, a rule, or a numeral at 20 px or larger; never yellow body copy on white.

## III. Typography

Arial / Helvetica throughout, so the deck renders identically on any machine in the room.

| Level | Size | Weight | Use |
| --- | --- | --- | --- |
| Cover title | 48 | 700 | Cover headline, two lines maximum. |
| Section title | 44 | 700 | Section divider title. |
| Section number | 64 | 700 | White numeral on the blue divider block, centred under a small "BAGIAN" label. |
| Page title | 30 | 700 | Body page title. |
| Slide subtitle | 20 | 400 | Cover subtitle, agenda numerals. |
| Statement | 18 | 700 | Takeaway statement, comparison question, summary point. |
| Body | 16 | 400 | Reading text, worked-example steps. |
| Label | 12 | 700 | Section labels, eyebrows (letter-spacing 3–4). |
| Footnote | 11 | 400 | Source line, slide number, organisation line. |

## IV. Layout System

- **Grid:** 80 px side margins; content area 1120 px wide; 24 px gutters.
- **Header:** section label at y = 96, page title baseline at y = 148, yellow signal rule between them at y = 164.
- **Footer:** hairline at y = 672; source at y = 696 left; slide number at y = 696 right.
- **Reading page:** content column 752 px (x 80–832) and a 328 px takeaway rail (x 872–1200) with a 6 px yellow edge.
- **Worked example:** question block 80 px tall on blue, then three equal 362.7 px step columns with 16 px gutters; the last step carries the yellow rule.
- **Comparison:** dark table head 52 px; five 84 px rows separated by hairlines; the footer rule is a 2 px black line.

## V. Page Manifest

| File | Layout | Placeholders | Purpose |
| --- | --- | --- | --- |
| `01_cover.svg` | Lecture Cover | `{{TITLE}}`, `{{SUBTITLE}}`, `{{COURSE_LINE}}`, `{{DATE}}`, `{{LECTURER}}`, `{{AFFILIATION}}` | Title cover with the lecturer and course identity on the left and the logo band on the right. |
| `02_agenda.svg` | Agenda Outline | `{{AGENDA_TITLE}}`, `{{NUM_1..5}}`, `{{LABEL_1..5}}`, `{{CURRENT_TITLE}}`, `{{CURRENT_BODY}}`, `{{SOURCE}}`, `{{PAGE_NUM}}` | Five-item outline on the left and the current session in a tinted rail on the right. |
| `03_section.svg` | Section Divider | `{{NUM}}`, `{{SECTION_TITLE}}`, `{{SECTION_DESC}}`, `{{SOURCE}}`, `{{PAGE_NUM}}` | Blue numeral block with the section title and what the section covers. |
| `04_content.svg` | Content and Takeaway | `{{SECTION_NAME}}`, `{{PAGE_TITLE}}`, `{{CONTENT_AREA}}`, `{{TAKEAWAY}}`, `{{SOURCE}}`, `{{PAGE_NUM}}` | Reading page with a takeaway rail. |
| `04a_example.svg` | Worked Example | `{{SECTION_NAME}}`, `{{PAGE_TITLE}}`, `{{QUESTION}}`, `{{STEP_N_NUM}}`, `{{STEP_N_TITLE}}`, `{{STEP_N_BODY}}`, `{{SOURCE}}`, `{{PAGE_NUM}}` | A question on blue and three solution steps. |
| `04b_comparison.svg` | Aspect Comparison | `{{SECTION_NAME}}`, `{{PAGE_TITLE}}`, `{{COL_1..3}}`, `{{ROW_1..5}}`, `{{CELL_N2}}`, `{{CELL_N3}}`, `{{SOURCE}}`, `{{PAGE_NUM}}` | Aspect row label plus two compared options across five rows. |
| `05_summary.svg` | Key Takeaways | `{{SECTION_NAME}}`, `{{PAGE_TITLE}}`, `{{NUM_1..4}}`, `{{POINT_1..4}}`, `{{SOURCE}}`, `{{PAGE_NUM}}` | Four numbered statements the class should remember. |
| `06_closing.svg` | Closing and Q&A | `{{CLOSING_MESSAGE}}`, `{{CONTACT_LINE}}`, `{{QUESTION_PROMPT}}` | Blue closing block, contact line, and a question prompt on a tinted card. |

## VI. Assets

| Asset | Path | Usage |
| --- | --- | --- |
| Kemenkeu logo (color) | `images/kemenkeu_logo.png` | Right band on the cover; white plate on the closing page. |

The logo is placed as an `<image>` on the layout layer, never as a slide placeholder, so it repeats without becoming editable content. The colour mark sits on white — on the cover band and on a white plate — so it keeps contrast on blue.

## VII. Placeholder Overrides

None. Every page follows the standard placeholder convention.
