<!-- ppt-master-schema: design-spec/v1 -->
# typst_series_banners_wechat_20260923 - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | typst_series_banners_wechat_20260923 |
| Canvas Format | wechat (WeChat article header image) 900×383 |
| Page Count | 6 |
| Primary Language | zh-CN |
| Target Audience | Chinese readers who stumble on the "Typst Primer" series in WeChat: most have written Word/Markdown, may have heard of LaTeX, but have not systematically learned Typst |
| Communication Intent | First let readers recognize at a glance in their feed that this is the same "Typst Primer" series, then have each banner state what that post covers, and use a real Typst code snippet taken verbatim from the tutorial to make readers feel "oh, that's all it takes" |
| Desired Audience Outcome | Seeing any one banner, readers can recognize the series and name that post's topic (intro / markup syntax / math formulas / Chinese typesetting), and the end banner prompts them to follow and read the next installment |
| Core Message / Ask / Action | Typst lets you typeset beautifully with little setup (adapted from the tutorial); end banner: follow this account and finish all four parts |
| Delivery Context | Primary: WeChat article header and end images, reader self-paced, static display, mostly on mobile; Secondary: the author tweaks text in PPT to reuse for new banners |
| Artifact Afterlife | Reused repeatedly as a series banner master by swapping text; each must be shareable on its own |
| Reading Mode | Not applicable (not a PPT canvas); treated as "glance" reading: one claim + one code proof per banner, the low-density grammar equivalent to a presentation |
| Content Strategy | Blank (default balanced): wording taken from source phrasing, paraphrases marked "adapted", code copied verbatim from source |
| Design Style | custom mode + custom visual style: "Proofing Table" — a typesetting proof sheet on a Swiss grid, ink black + proofreader red (client decision, rationale in §III) |
| AI Image Acquisition Path | Not applicable (image source none) |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — workflow default true (not mentioned by user; the task brief requires notes deck-wide) |
| Custom Animations | enabled — explicitly required by the executor (hard instruction for this commissioned run: custom animations + ≥2 Morph pairs, object-level) |
| Narration Audio | disabled — workflow default |
| Created Date | 2026-09-23 |

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | wechat (WeChat Article Header) |
| Dimensions | 900 × 383 |
| viewBox | `0 0 900 383` |
| Margins | Left/right 40, top/bottom 32; the WeChat share card crops a near-square center region, so the main title and post topic should land first in the central band x≈259–641 or nearby (executor's judgment) |
| Content Area | x 40–860, y 32–351 |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Mode Behavior**: Series recognition card set: each banner carries exactly one action — the header establishes the series name and one claim; chapter banners = chapter number + post topic + a code snippet taken verbatim from source (source on the left, result or key points on the right); the end banner distills the four-part roadmap into one follow action. Titles use noun phrases or short claims, never slogans.
- **Visual style**: custom
- **Visual Style References**: swiss-minimal
- **Visual Style Behavior**: "Proofing Table": swiss-minimal provides the strict module grid, left alignment, and generous whitespace; layered on top is the typesetting-proof language — corner crop marks, an ultra-thin baseline grid, proofreader-red block cursor and underline proof marks, code set in a monospace on an ink-black "typesetting strip", and large SimSun headings carrying the typographic character; flat, no shadows, no gradients, with decoration drawn only from the marks of the typesetting tools themselves.
- **Theme**: A typesetting tool's worktable — paper, ink, proofreader red, monospace source strips; a single red block cursor carries over between banners, and a red marker on the chapter track advances with each installment
- **Tone**: Calm, precise, with a touch of craftsman's warmth; no generic tech blue
- **Direction candidates (delegated)**: ① Proofing Table (selected, index 0) — Swiss grid + proof marks + SimSun headings + ink-black code strips; ② Type case — warm brown wooden type trays, lead type blocks and copper tones, sans headings, retro handmade; ③ Source/output spread — dark editor on the left, white-paper output on the right, monospace-led, leaning toward a tool interface. Reason for choosing ①: the short, wide 2.35:1 canvas most fears crowding, and Swiss-grid whitespace best survives shrinking on mobile; proof marks directly express "typesetting tool" without falling into tech blue; ②'s wooden tray texture turns muddy when shrunk to 900×383 and needs imagery, and ③ comes closest to the "generic tech" look the user named.

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #F3EEE3 | Proof-sheet paper base |
| Secondary background | #E6DECD | Paper zoning, label bases |
| Primary | #1D1A17 | Ink black: headings, code strip background |
| Accent | #CF3B2A | Proofreader red: cursor block, chapter markers, emphasis |
| Secondary accent | #A87A2A | Copper yellow: code-strip keywords, secondary markers |
| Body text | #27231F | Body copy |
| Secondary text | #6B6358 | Source lines, notes, footer labels |
| Divider | #CBC0AC | Crop marks, baseline grid, hairline rules |

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Book Song, typographic character, large size | SimSun | Cambria | serif |
| Body | Neutral sans | Microsoft YaHei | Arial | sans-serif |
| Code | Monospace source | Microsoft YaHei | Consolas | monospace |
| Display | Large chapter numbers, series name | SimSun | Cambria | serif |

- **Title stack**: SimSun, Cambria, serif
- **Body stack**: Microsoft YaHei, Arial, sans-serif
- **Code stack**: Consolas, Microsoft YaHei, monospace
- **Display stack**: SimSun, Cambria, serif
- **Role rationale**: Code is the monospace role for verbatim Typst source (appears on every chapter banner); Display covers the header series name and large chapter numbers, reusing the Title family.

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 24 |
| Title | 50 |
| Subtitle | 30 |
| Annotation | 18 |
| Code | 24 |
| Footnote | 15 |
| Display | 96 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: top-left chapter label → large title → code typesetting strip → right-side result/key points; the eye sweeps left to right in one pass
- **Composition tendency**: short, wide horizontal zoning: about 45% on the left holds the title group, the right holds the code strip and result; the header and end banners may break the zoning, with the large series name spanning across
- **Cross-page continuity**: corner crop marks and baseline grid appear on every banner; the red block cursor carries from the header through the chapter banners; a four-chapter track at the bottom (01 Intro / 02 Markup / 03 Math / 04 Chinese) appears on chapter banners, with the red current-installment marker advancing each time
- **Spacing posture**: open; each banner holds one claim + one code snippet
- **Spacing anchors**: page margin 40; block gap 20; column gap 32; corner radius 0; body line-height 1.35

## VI. Icon Usage Specification

- **Primary bundled library**: none

| Icon Path | Suitable Scenarios |
| --- | --- |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Filename**: match each SVG filename under `notes/`
- **Content**: author notes per banner: this banner's purpose (which post, which position), the source file and line number for each line of text and code, which parts are "adapted", and the elements to keep when swapping text for reuse
- **Total duration**: not applicable (static banners); roughly 20–30 seconds of explanation each
- **Notes style**: concise production notes, conversational
- **Presentation purpose**: first let readers recognize the series, then state the post topic clearly and spark interest with real code; the end banner drives follows
