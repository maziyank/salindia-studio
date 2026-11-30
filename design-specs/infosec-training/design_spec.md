<!-- ppt-master-schema: design-spec/v1 -->
# infosec_training_zh_long - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | infosec_training_zh_long |
| Canvas Format | PPT 16:9 (1280×720) |
| Page Count | 28 |
| Primary Language | zh-CN |
| Target Audience | Newly onboarded employees (non-security roles, including R&D, ops, sales and back-office), who have signed NDAs but not yet been exposed to internal security policies; they ask "what does this have to do with me" and "what exactly should I do", and have no patience for article numbers or statistical conventions |
| Communication Intent | First get new employees to accept that "your daily routine is the company's risk exposure", then teach executable codes of conduct across the three areas of accounts, data devices and compliance red lines, and finally cement "report anomalies immediately" into an action; teaching outweighs informing, and the compliance-red-lines section should carry deterrence without causing panic |
| Desired Audience Outcome | Employees can state the three legal red lines relevant to them and the personal responsibility they bear, can identify at least three flaws in a phishing email, can say "who to report anomalies to within 4 hours", and pass five true/false questions on the spot |
| Core Message / Ask / Action | An attacker's preferred entry point is the employee, not the system; the law punishes individuals, can even bar them from the profession; and timely reporting is a liability exemption clause, not the starting point for blame |
| Delivery Context | Primarily a 45-minute mandatory course at onboarding training delivered by the security lead; secondarily independent reading for self-study on the intranet and annual refresher training |
| Artifact Afterlife | Kept on file as mandatory onboarding training records, to evidence the training obligation under Article 51 of the Personal Information Protection Law and Article 27 of the Data Security Law; also serves as material for annual refresher training and compliance audits |
| Reading Mode | balanced |
| Content Strategy | balanced (user gave no sourcing requirements): use the research fact base as the sole source of facts, restructure following the teaching order of the training, and introduce no external facts beyond the base; self-built synthesis frameworks are labeled "Synthesis" on the page, and all statistics and legal articles cite their source and year |
| Design Style | Compliance Dossier — an editorial regulation dossier on off-white paper, with a vertical dossier rail running down the left that carries the chapter numbers; chapter pages flip the whole page to a deep-ink ground; seal red is used only for red lines and warnings |
| AI Image Acquisition Path | not applicable |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — user explicitly requested "put answers in the speaker notes", and the whole deck's notes must support both presenting and self-study |
| Custom Animations | enabled — user explicitly requested "custom animations and Morph" |
| Narration Audio | disabled — workflow default, user did not request narration audio |
| Created Date | 2026-09-12 |

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | PPT 16:9 |
| Dimensions | 1280 × 720 |
| viewBox | `0 0 1280 720` |
| Margins | Top 64 / Bottom 56 / Left 72 / Right 72 |
| Content Area | x 72–1208, y 64–664 (usable width 1136, usable height 600) |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Mode References**: instructional, pyramid
- **Mode Behavior**: Use instructional's concept decomposition and fixed teaching sequence as the backbone of the whole deck — first establish the premise "you are the entry point", then break it down in four steps of accounts, data devices, compliance red lines and incident reporting, listing peer concepts at the same depth and structure, and finally test with an in-class self-quiz; within each chapter borrow pyramid's conclusion-first, with chapter pages and content-page titles written directly as judgment sentences rather than topic labels, evidence and legal articles unpacked after, and each chapter's closing page distilled into one executable "what you must do".
- **Visual style**: custom
- **Visual Style References**: editorial, swiss-minimal, data-journalism
- **Visual Style Behavior**: swiss-minimal handles the strict baseline grid, asymmetric column widths and generous whitespace, square corners, a single line weight, and a few large geometric planes; editorial handles the masthead-style eyebrow, fine rule lines, sidenote column, pull quotes and the typographic hierarchy of oversized numerals; data-journalism handles the density organization of evidence pages — charts as the page's spine rather than framed illustrations, full-bleed hero numbers, and a source line at the bottom of every page. The whole deck differentiates hierarchy by rule-line weight and solid color blocks, with no shadows or glows; chapter pages flip the whole page to a solid deep-ink ground carrying the oversized numerals.
- **Theme**: Dossier rail — a vertical hairline running from top to bottom on the left of every page, with a numbered tick dropped on the line according to the current chapter; as chapters advance the tick moves down, and chapter pages scale this rail into a full-page numeral axis. Its continuity role is to let the 28 pages always answer "which chapter am I in" visually, and its reuse method is a fixed position with a tick that changes by chapter.
- **Tone**: Restrained, verifiable, weighty; like a statute compilation that has been repeatedly annotated, not a security product launch

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #F7F4EE | Paper ground, carries all content pages |
| Secondary background | #EBE6DC | Secondary paper: pull quotes, table-header bands, sidenote grounds |
| Primary | #1F2A37 | Deep ink: titles, dossier rail, full-page inverted chapter-page ground |
| Accent | #C0392B | Seal red: legal red lines, warnings, wrong practices, key numbers |
| Secondary accent | #1D6A73 | Ink teal: correct practices, positive indicators, second data series |
| Body text | #232A31 | Body and table-cell text |
| Secondary text | #5A6068 | Captions, sidenotes, source lines, page numbers |
| Divider | #D5CEC2 | Rule lines, table row lines, dossier rail |
| Surface | #FFFFFF | Surfaces that lift one layer off the paper (odd table rows, email mock-up panels) |
| Grid | #E4DED3 | Chart grid hairlines, lighter than Divider |
| Block shade | #E0D9CC | Solid block ground, one step heavier than secondary paper |
| Warning | #B26A00 | Prompts that require attention but are not red lines |

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Chinese serif with the weight of legal articles and official documents; thin horizontals, thick verticals, square of face | SimSun | Cambria | serif |
| Body | Chinese sans-serif clear on both screen and projection, neutral, yielding to the content | Microsoft YaHei | Arial | sans-serif |

- **Title stack**: SimSun, Cambria, serif
- **Body stack**: Microsoft YaHei, Arial, sans-serif

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 24 |
| Title | 44 |
| Subtitle | 32 |
| Annotation | 18 |
| Cover title | 88 |
| Chapter title | 56 |
| Chapter numeral | 160 |
| Lead | 28 |
| Data | 64 |
| Footnote | 16 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: the eye starts at the chapter tick on the left dossier rail, moves in to the eyebrow and the judgment-sentence title, then lands on the page body's single primary carrier, and finally sinks to the bottom source line
- **Composition tendency**: asymmetric column widths (a narrow sidenote column + a wide main column) as the norm; on evidence pages the chart or table occupies the main column's full width and acts as the page spine; conclusion pages switch to generous whitespace and a single focus, and chapter pages invert the whole page
- **Cross-page continuity**: the dossier rail, the eyebrow format (chapter number · chapter name), the bottom source line and the page number are fixed throughout the deck; each chapter's closing page previews the next chapter number in the bottom right, which the chapter page then enlarges — this set of numbers is the cross-page continuous unit
- **Spacing posture**: variable by page rhythm — evidence pages are compact, conclusion pages and chapter pages have generous whitespace
- **Spacing anchors**: page margin 72 / block gap 28 / column gutter 32 / corner radius 0 / body line height 1.65

## VI. Icon Usage Specification

- **Primary bundled library**: chunk-filled

| Icon Path | Suitable Scenarios |
| --- | --- |
| icons/chunk-filled/envelope.svg | Email, outbound sending |
| icons/chunk-filled/fish.svg | Phishing |
| icons/chunk-filled/triangle-exclamation.svg | Risk, red line, warning |
| icons/chunk-filled/shield-check.svg | Compliance met, protection in place |
| icons/chunk-filled/key.svg | Passwords |
| icons/chunk-filled/keyhole.svg | Identity authentication |
| icons/chunk-filled/user.svg | Individual employee |
| icons/chunk-filled/users.svg | Teams, insiders |
| icons/chunk-filled/building.svg | Corporate entity |
| icons/chunk-filled/eye.svg | Monitoring, anomaly detection |
| icons/chunk-filled/clock.svg | Time limits |
| icons/chunk-filled/hourglass-half-top.svg | Dwell time, time elapsed |
| icons/chunk-filled/phone.svg | Voice phishing |
| icons/chunk-filled/comment.svg | Text messages and instant messaging |
| icons/chunk-filled/magnifying-glass.svg | Verification, identification |
| icons/chunk-filled/laptop.svg | Office terminal |
| icons/chunk-filled/wifi.svg | Network connection |
| icons/chunk-filled/mobile.svg | Mobile device |
| icons/chunk-filled/floppy-disk.svg | Removable media |
| icons/chunk-filled/arrow-up-from-bracket.svg | Data egress, upload |
| icons/chunk-filled/database.svg | Data assets |
| icons/chunk-filled/book.svg | Legal text |
| icons/chunk-filled/bug.svg | Trojans, malicious programs |
| icons/chunk-filled/link.svg | Suspicious links |
| icons/chunk-filled/circle-x.svg | Wrong practice |
| icons/chunk-filled/circle-checkmark.svg | Correct practice |
| icons/chunk-filled/megaphone.svg | Reporting |
| icons/chunk-filled/clipboard.svg | Checklists, self-quiz |
| icons/chunk-filled/trash.svg | Deletion, destruction |

## VII. Visualization Reference List

| Page | Family | Template | Usage |
| --- | --- | --- | --- |
| P04 | chart | pie_chart | Break data-breach root causes into malicious attack, human error and IT failure, so the audience sees that nearly half are directly related to people |
| P05 | chart | column_chart | Compare the shares of four initial intrusion routes side by side, highlighting the combined weight of phishing and credential abuse |
| P06 | table | record_table | Record publicly reported insider cases one by one: case, method, outcome, source year |
| P09 | table | comparison_matrix | Compare the five password rules in two columns, "old rule / current requirement" |
| P12 | chart | horizontal_bar_chart | Compare average breach costs by initial attack route, showing that social-engineering routes are the most expensive |
| P16 | chart | donut_chart | Use a single share ring to show the portion of all breaches involving removable media |
| P20 | table | record_table | Old-versus-new article-number cross-reference for the Cybersecurity Law: content, old article number, current article number |
| P22 | table | metric_table | Penalty ranges and additional consequences for entities and directly responsible persons under three laws |
| P26 | table | record_table | Reporting time-limit table: reporting party, recipient, latest deadline |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

The whole deck uses no image resources. The visual subject of every page is legal articles, publicly reported cases and statistical data: there is no verifiable visual subject that needs to "appear as it really is"; and if the phishing-email identification page used a screenshot or an AI-generated email image, that would amount to fabricating forged evidence, and the user has explicitly requested a hand-drawn native SVG email interface mock-up. Therefore all visual carriers are handled by native SVG geometry, native charts and native tables.

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Filename**: match each SVG filename under `notes/`
- **Content**: Chinese speaker script, matching page by page the visible content on the final SVG; each page opens with one transition sentence and the page's judgment, then unfolds in the order the page elements appear, retaining years and sources when restating data and legal articles, and introducing no new facts not shown on the page. The notes for page 28 must give in full the answers to the five true/false questions (all "False") plus one sentence of explanation and source basis for each. The notes do not copy page text; they carry the explanations, transitions and answers that the pages do not write out.
- **Total duration**: about 45 minutes (28 pages, averaging about 1.6 minutes per page)
- **Notes style**: explanatory, patient, define before using, with explicit station announcements between chapters ("In the last chapter we locked down accounts; in this chapter we look at data")
- **Presentation purpose**: First get new employees to accept that "your daily routine is the company's risk exposure", then teach executable codes of conduct across the three areas of accounts, data devices and compliance red lines, and finally cement "report anomalies immediately" into an action
