<!-- ppt-master-schema: design-spec/v1 -->
# taiwan_super_aged_society_zh_hant - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | Taiwan Enters the Super-Aged Society |
| Canvas Format | ppt169 (1280 × 720) |
| Page Count | 15 |
| Primary Language | zh-Hant-TW |
| Target Audience | General public attending a public lecture: they have lived experience of "population aging" but are unfamiliar with demographic estimate, dependency ratio and other statistical terms |
| Communication Intent | First clarify the definition of a "super-aged society" and the time gap across the three thresholds in Taiwan, then use NDC projections to explain the underlying mechanisms (fewer births, longer lives, the birth-death crossover, the reversal of the age structure), and finally connect the projections to labor, caregiving and the policy direction already announced |
| Desired Audience Outcome | Listeners can state that Taiwan crossed 20% by the end of 2025 and took only 7 years to go from 14% to 20%; can explain the causes with the birth-death crossover and the pyramid reversal; and know the projected direction of the dependency ratio, labor force and caregiving needs as well as the framework of countermeasures the government has announced |
| Core Message / Ask / Action | 20% is not the finish line: Taiwan is aging faster than most countries, and what changes next is the overall structure of birth, work and care |
| Delivery Context | Primarily a live speaker-led talk (about a 35-minute public lecture with projection); the deck is provided afterwards for the audience to read on their own |
| Artifact Afterlife | Shared with the audience for reference after the event; every page keeps its source and year, and the closing page keeps clickable original sources |
| Reading Mode | balanced |
| Content Strategy | Not specified (balanced default): reorganized into a lecture narrative based on the NDC report, with every figure keeping its source |
| Design Style | Scale and evidence: a deep-blue data-journalism layout on warm white paper, with the time scale bar as a recurring motif, and brick red reserved for thresholds and the elderly population |
| AI Image Acquisition Path | auto |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — final Stage-2 proactive policy (confirmation delegated, recommended value adopted) |
| Custom Animations | enabled — final Stage-2 proactive policy (confirmation delegated, recommended value adopted; the user's task requires custom animations) |
| Narration Audio | disabled — workflow default |
| Created Date | 2026-09-11 |

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | PPT 16:9 |
| Dimensions | 1280 × 720 |
| viewBox | `0 0 1280 720` |
| Margins | Left and right 64, top 48, bottom 40 |
| Content Area | x 64–1216, y 48–680 |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Mode References**: pyramid, instructional
- **Mode Behavior**: Each page title is the single governing assertion of that page, with a subtitle that gives the key figure and comparison; the whole deck follows the learning order "threshold → cause → structure → impact → announced countermeasures", defining terms before using them and keeping parallel concepts identical in form and depth; every data page states its source and projection scenario.
- **Visual style**: custom
- **Visual Style References**: data-journalism, editorial
- **Visual Style Behavior**: A data-journalism layout on warm white paper: charts are the spine of the page, and text wraps around charts rather than being boxed into cards; regions are separated by hairline rules, column rules and a single time scale bar that runs across the page, with headline numbers set at column-width scale and the source line fixed at the page foot. Brick red marks only thresholds, the elderly population and key years; deep blue carries the main body and the working-age population, and sage green carries births and the young population; shadows are almost never used, and depth comes only from the tonal treatment and crop shapes of images.
- **Theme**: The time scale bar (7% → 14% → 20% → 30% …) as a recurring motif, reappearing at different scales on the threshold page, the international comparison and the closing page
- **Tone**: Calm, clear and verifiable; like a data feature with a human touch

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #F6F3EC | Warm white paper base |
| Secondary background | #ECE6DA | Sidebars, table headers, section backgrounds |
| Primary | #1F3A5F | Titles, main data, working-age population, deaths |
| Accent | #B5462F | Threshold markers, population aged 65+, key years |
| Secondary accent | #5E8C6A | Births, young population, positive change |
| Body text | #1E232B | Body copy |
| Secondary text | #5A6270 | Captions, annotations, source lines |
| Divider | #D5CCBC | Hairlines, column rules, table rules |
| Grid | #E3DCCF | Chart gridlines, lighter than dividers |
| Surface | #FFFFFF | Slight elevation for tables and chart panels |

### AI Image Strategy

- **Image Rendering**: custom
- **Image Rendering References**: screen-print
- **Visual**: Flat-color silhouettes in a screen-print poster style: deep blue, brick red, paper white and a little sage green, with halftone dots in transitions; figures appear as crisp silhouettes without facial detail
- **Mood**: Quiet, dignified everyday life; like a community illustration on a public library poster
- **Image Rendering Behavior**: Built from 2–4 flat color blocks, with clean cut-out silhouettes and slightly hand-made edges, no gradients; transitions use halftone dots of varying density, with about 12% paper grain and a slight misregistration overall. Subjects are everyday Taiwanese street scenes and people (the elderly, children, caregivers), composed with generous white space and geometric framing. No text, numbers, sign lettering or logos appear in the images.

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Traditional Chinese sans, bold conveys authority | Microsoft JhengHei | Segoe UI | sans-serif |
| Body | Traditional Chinese sans, clear and neutral | Microsoft JhengHei | Segoe UI | sans-serif |

- **Title stack**: 'Segoe UI', 'Microsoft JhengHei', sans-serif
- **Body stack**: 'Segoe UI', 'Microsoft JhengHei', sans-serif
- **Role rationale**: For Traditional Chinese projected lectures, use the built-in Windows Microsoft JhengHei (the Taiwanese glyph standard) and avoid Microsoft YaHei to prevent mainland glyph forms; the whole deck uses one family, with contrast from weight and size.

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 24 |
| Title | 40 |
| Subtitle | 30 |
| Annotation | 18 |
| Lead | 28 |
| Footnote | 14 |
| Cover title | 72 |
| Hero | 88 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: Top-left assertion title → big number or chart body → interpretation at the right or bottom → source line at the page foot
- **Composition tendency**: Organize pages with asymmetric columns and a horizontal scale bar; charts and the time scale occupy most of the area, with interpretive text set against the data; avoid equal-width cards
- **Cross-page continuity**: The source line and page number at the page foot are fixed; the time scale bar, brick-red threshold markers and the three-color age semantics (green young / blue working age / red elderly) stay consistent deck-wide; the population pyramid morphs the same set of bars across two adjacent pages
- **Spacing posture**: Varies with page rhythm: dense pages tighten column spacing, breathing pages leave generous white space
- **Spacing anchors**: page margin 64, block gap 32, column gutter 40, corner radius 4, body leading 1.5

## VI. Icon Usage Specification

- **Primary bundled library**: tabler-filled

| Icon Path | Suitable Scenarios |
| --- | --- |
| icons/tabler-filled/user.svg |  |
| icons/tabler-filled/man.svg |  |
| icons/tabler-filled/woman.svg |  |
| icons/tabler-filled/baby-carriage.svg |  |
| icons/tabler-filled/briefcase.svg |  |
| icons/tabler-filled/school.svg |  |
| icons/tabler-filled/medical-cross.svg |  |
| icons/tabler-filled/heart.svg |  |
| icons/tabler-filled/home.svg |  |
| icons/tabler-filled/hourglass.svg |  |
| icons/tabler-filled/external-link.svg |  |
| icons/tabler-filled/file-analytics.svg |  |
| icons/tabler-filled/flag.svg |  |
| icons/tabler-filled/bed.svg |  |

## VII. Visualization Reference List

| Page | Family | Template | Usage |
| --- | --- | --- | --- |
| P05 | table | metric_table | Compare when each country crossed 7%, 14% and 20% and the years it took |
| P07 | chart | line_chart | Births and deaths 1990–2075 and their 2020 crossover |
| P08 | chart | butterfly_chart | Population pyramid by sex and five-year age group, 2026 |
| P09 | chart | butterfly_chart | Population pyramid by sex and five-year age group, 2075 |
| P10 | chart | stacked_bar_chart | Dependency ratio 2026–2075, split into child and old-age dependency |
| P11 | chart | stacked_bar_chart | Age composition of the working-age population in 2026, 2040 and 2075 |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cover_street.png | 2752×1536 | 16:9 | Original cover street scene, for tonal derivation only | Source | Not placed on the page directly; source for the duotone derivation only | adaptive | ai | Generated | Early-morning Taiwanese arcade street: an elderly person with a cane sits on a bench under the arcade while a child with a backpack walks past on the other side, a large expanse of white space between them; the left 40% of the frame keeps a quiet wall and sky for the title; the arcade columns create a vertical rhythm | none | hero_page |
| cover_street_duotone.jpg | 1600×893 | 16:9 | Cover hero visual: two generations on the same street | Photography | Full-bleed background, title in the quiet zone on the left, figures in the right third | adaptive | ai | Generated | Derived from cover_street.png; treatment=duotone; deep blue #1F3A5F in shadows, paper white #F6F3EC in highlights, keeping the title text clear on a single-luminance ground | none | hero_page |
| hands_generations.jpg | 1024×1024 | 1:1 | Chapter transition page: the two forces of fewer births and longer life | Illustration | Hero image cropped to a circle or arch, placed between two key figures | adaptive | ai | Generated | A wrinkled elderly hand gently holding a baby's small hand, close-up, with a large paper-white background; the two hands sit below center, with enough white space around for a circular crop | none | local |
| care_home.jpg | 896×1200 | 3:4 | Caregiving needs page: an everyday home-care scene | Illustration | Arch-cropped vertical image on one side of the page, with a big number on the other | adaptive | ai | Generated | Indoor home scene: a caregiver kneels beside an elderly person in a wheelchair adjusting a blanket, window light coming from the left, subject centered, with white space at the top and sides for an arch crop | none | local |

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Filename**: match each SVG filename under `notes/`
- **Content**: Write the script in Traditional Chinese (Taiwan usage), stating the conclusion first and then the figures on each page; use only figures from the NDC reports, press releases, open data and Ministry of the Interior statistical reports in sources/, verbally describing projected values as "medium-variant estimates"; do not give personal finance or lifestyle advice
- **Total duration**: About 35 minutes
- **Notes style**: Spoken, plain, a public lecture for the general public
- **Presentation purpose**: Explain the definition of a super-aged society and Taiwan's time gap, explain the underlying mechanisms, and connect the projections to labor, caregiving and the announced policy direction
