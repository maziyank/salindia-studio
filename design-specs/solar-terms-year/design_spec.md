<!-- ppt-master-schema: design-spec/v1 -->
# The 24 Solar Terms · A Year's Planner - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | The 24 Solar Terms · A Year's Planner (solar_terms_year) |
| Canvas Format | ppt169 · 1280×720 |
| Page Count | 31 |
| Primary Language | zh-CN |
| Target Audience | Ordinary readers, parents, and primary/secondary school teachers interested in the 24 solar terms: they can name the terms but can't recall the dates, can't say where the three pentads come from, and aren't sure "what to do today" |
| Communication Intent | First give a year-long map of time, then deliver verifiable facts term by term (the exact moment of entry / the three pentads in their original wording / one custom), and finally hand over all sources; teaching first, record-keeping second |
| Desired Audience Outcome | On any day of the year, a reader can turn to the right solar-term page, state the moment the term begins, recite the three pentads, pick out one thing to do that day, and check every fact against the source page |
| Core Message / Ask / Action | The 24 solar terms are a time system precise to the minute—and also a year-long life planner you can live by |
| Delivery Context | Mainly reader-led self-study (a planner-style long scroll, each page separately consultable or printable); no live speaker; browsed all year round, with no time constraint |
| Artifact Afterlife | Archiving and reuse: each page can be printed separately and tucked into a notebook, and the source page supports fact-checking |
| Reading Mode | balanced |
| Content Strategy | No material-selection constraints were raised, so the balanced default applies: restructure the paired research facts into a planner format, always keeping facts tied to their sources with no extrapolation |
| Design Style | Rounded planner (instructional × soft-rounded): rounded cards + soft elevation + pill labels + large color-block bleeds, one semantic color per season, with everything else constant across the deck |
| AI Image Acquisition Path | auto |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | disabled — final Stage-2 proactive policy: a reader-led printable planner with no speaker channel, all necessary meaning kept on the page |
| Custom Animations | enabled — explicit user instruction (object-level motion required: ≥4 pairs of Morph plus entrance choreography) |
| Narration Audio | disabled — final Stage-2 proactive policy |
| Created Date | 2026-09-04 |

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | ppt169 |
| Dimensions | 1280 × 720 |
| viewBox | `0 0 1280 720` |
| Margins | 64 px on all four sides |
| Content Area | x 64–1216, y 64–656 (the footer band y 656–700 holds the page number and season marker) |

## III. Visual Theme

### Theme Style

- **Mode**: instructional
- **Visual style**: soft-rounded
- **Theme**: A paper planner you can leaf through for a whole year—a stack of rounded cards floating on a warm-white paper ground, each season taking one semantic color, and the growth-ring circle as the continuous motif running through the deck (continuity duty: lets any page be located back to its cell in the year; reuse: a complete ring on the cover and overview, a 1/4 arc of that season on the season dividers, and a small ring + pointer in the top-right corner on solar-term pages)
- **Tone**: Gentle, assured, full of everyday life; precise to the minute when stating facts, plain-spoken about how to live the season

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #FBF8F3 | Warm-white paper ground, the deck's only page background |
| Secondary background | #FFFFFF | Rounded card faces, separated from the ground by soft elevation |
| Primary | #7A5C3E | Planner leather brown: header/footer, ring lines, title prefixes, structural lines |
| Accent | #7A5470 | Plum purple: current pointer, hyperlinks, cross-page emphasis; in a different family from all season colors, never competing with them for meaning |
| Secondary accent | #9C8B7A | Warm gray-brown: scales, pill strokes, secondary dividers |
| Body text | #3A332C | Body text and the original three pentads |
| Secondary text | #8A8078 | Notes, source labels, footer |
| Divider | #E3DACB | Card borders and grouping hairlines |
| Surface | #FFFFFF | Card raised surface (soft-rounded's layer anchor) |
| Grid | #EFE8DC | Grid / fine growth-ring ticks, lighter than divider |
| Scrim | #2E2A26 | Low-transparency darkening layer for large color-block bleeds or text over images |
| Season · Spring | #6FA46B | Spring semantic color (P03 and P04–P09) |
| Season · Summer | #CC5B4C | Summer semantic color (P10 and P11–P16) |
| Season · Autumn | #D99A2B | Autumn semantic color (P17 and P18–P23) |
| Season · Winter | #5C7FA3 | Winter semantic color (P24 and P25–P30) |

### AI Image Strategy

- **Image Rendering**: flat
- **Visual**: Subtractive flat vector: rounded outlines, no stroke or a very thick same-color stroke, 2–3 flat color fields plus a lighter same-color block for volume, no gradients, no shadows, no perspective; each object keeps only the two or three features needed to recognize it
- **Mood**: Like the little icons on a paper solar-term calendar, or illustrations on the inner pages of a Muji seasonal planner—quiet, cute but not childish

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Chinese sans / neutral sans-serif, open face, uniform stroke weight, letting the rounded cards speak for themselves | Microsoft YaHei | Trebuchet MS | sans-serif |
| Body | Same sans family, body text and the original pentads in the same texture | Microsoft YaHei | Trebuchet MS | sans-serif |
| Data | Humanist sans, lining figures, used exclusively for dates and solar-term entry times | Trebuchet MS | Trebuchet MS | sans-serif |

- **Title stack**: `Microsoft YaHei, sans-serif`
- **Body stack**: `Microsoft YaHei, sans-serif`
- **Data stack**: `Trebuchet MS, sans-serif`
- **Role rationale**: Data gets its own family because the solar-term entry time is a repeated role appearing on all 24 pages of the deck and must use lining figures; Microsoft YaHei's Latin numerals sit unstably against Chinese at small sizes. Title and Body sharing a family is deliberate concord: the deck's character is carried by the 24 AI letterings (display layer) and the rounded geometry, while native titles stay neutral, searchable, and editable.

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 24 |
| Title | 44 |
| Subtitle | 32 |
| Annotation | 18 |
| Display | 96 |
| Chapter title | 56 |
| Lead | 30 |
| Data | 40 |
| Quote | 26 |
| Footnote | 16 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: Solar-term pages start from the lettering + native title at the top-left, then hand off toward the lower right as "when (the moment) → what the ancients saw (three pentads) → what people do today (seasonal customs + how to live the season)"; the overview and divider pages reverse this, giving the overall graphic first and landing on text second
- **Composition tendency**: Rounded cards stack on a warm-white paper ground, layered by soft elevation rather than strokes; the radius family is unified across the deck at three levels—12 / 24 / 40 (pill and small labels 12, content cards 24, large bleeding boards 40)—and no fourth level is introduced on any page; each season's six pages rotate among "image left, text right / top lettering, three columns below / large bleeding board / ring-based positioning / diagonal stagger / full-frame card array," with the same rotation order in every season, so the n-th page of one season echoes the n-th page of another
- **Cross-page continuity**: Season name + solar-term number at the top-left of the header, a small growth-ring + pointer at the top-right, and page number + source hint at the right of the footer are identical across all 24 solar-term pages; only the season semantic color, lettering, key visual, and content change
- **Spacing posture**: variable by page rhythm—breathing on dividers and the cover, dense on solar-term pages, anchor on the overview and source pages
- **Spacing anchors**: page margin 64; block gap 28; column gutter 32; corner radius 24; body leading 38

## VI. Icon Usage Specification

- **Primary bundled library**: tabler-filled

| Icon Path | Suitable Scenarios |
| --- | --- |
| tabler-filled/clock | Time markers for solar-term entry moments |
| tabler-filled/calendar | Gregorian date markers |
| tabler-filled/sun | Markers for day length, sunshine, and solar altitude |
| tabler-filled/moon | Comparison markers for night length and winter pages |
| tabler-filled/leaf | Spring and botanical phenology markers |
| tabler-filled/flame | Summer and summer-heat markers |
| tabler-filled/droplet | Phenology markers for precipitation, dew, and rain |
| tabler-filled/cloud | Winter and frost, snow, and cloud markers |
| tabler-filled/feather | Phenology markers for migratory birds |
| tabler-filled/bug | Phenology markers for insects |
| tabler-filled/soup | Seasonal-food markers |
| tabler-filled/bowl | A second carrier for seasonal food |
| tabler-filled/book | Source and literature markers |
| tabler-filled/link | External-link markers on the source page |
| tabler-filled/star | Markers for pentad numbers and key points |
| tabler-filled/map-pin | Current-position marker on the growth ring |

## VII. Visualization Reference List

| Page | Family | Template | Usage |
| --- | --- | --- | --- |
| P02 | chart | line_chart | Plot the year's solar-altitude curve using the sun's upper-culmination elevation on the 12 major solar-term days, giving the year overview a readable quantitative spine |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| elem_lichun.png | 310x308 | 1:1 | Beginning of Spring page key visual: thawing east wind and first sprouts | Illustration | The page's only figurative anchor, grouped with the lettering at the top-left / right side, never overlapping text | no-crop | slice | Generated | Derived from sheet_spring_elements.png; treatment=slice; | none | local |
| elem_yushui.png | 326x282 | 1.16:1 | Rain Water page key visual: otters and newly sprouting plants | Illustration | The page's only figurative anchor, grouped with the lettering at the top-left / right side, never overlapping text | no-crop | slice | Generated | Derived from sheet_spring_elements.png; treatment=slice; | none | local |
| elem_jingzhe.png | 309x310 | 1:1 | Awakening of Insects page key visual: peach blossoms and insects waking from hibernation | Illustration | The page's only figurative anchor, grouped with the lettering at the top-left / right side, never overlapping text | no-crop | slice | Generated | Derived from sheet_spring_elements.png; treatment=slice; | none | local |
| elem_chunfen.png | 251x305 | 0.82:1 | Spring Equinox page key visual: the standing egg and swallows | Illustration | The page's only figurative anchor, grouped with the lettering at the top-left / right side, never overlapping text | no-crop | slice | Generated | Derived from sheet_spring_elements.png; treatment=slice; | none | local |
| elem_qingming.png | 308x308 | 1:1 | Pure Brightness page key visual: sweet green rice balls and willow branches | Illustration | The page's only figurative anchor, grouped with the lettering at the top-left / right side, never overlapping text | no-crop | slice | Generated | Derived from sheet_spring_elements.png; treatment=slice; | none | local |
| elem_guyu.png | 309x294 | 1.05:1 | Grain Rain page key visual: new tea and Chinese toon | Illustration | The page's only figurative anchor, grouped with the lettering at the top-left / right side, never overlapping text | no-crop | slice | Generated | Derived from sheet_spring_elements.png; treatment=slice; | none | local |
| elem_lixia.png | 314x312 | 1:1 | Beginning of Summer page key visual: the scale-weighing custom and Beginning of Summer eggs | Illustration | The page's only figurative anchor, grouped with the lettering at the top-left / right side, never overlapping text | no-crop | slice | Generated | Derived from sheet_summer_elements.png; treatment=slice; | none | local |
| elem_xiaoman.png | 260x296 | 0.88:1 | Grain Buds page key visual: almost-full wheat ears and bitter greens | Illustration | The page's only figurative anchor, grouped with the lettering at the top-left / right side, never overlapping text | no-crop | slice | Generated | Derived from sheet_summer_elements.png; treatment=slice; | none | local |
| elem_mangzhong.png | 312x317 | 0.98:1 | Grain in Ear page key visual: green plums and awned wheat | Illustration | The page's only figurative anchor, grouped with the lettering at the top-left / right side, never overlapping text | no-crop | slice | Generated | Derived from sheet_summer_elements.png; treatment=slice; | none | local |
| elem_xiazhi.png | 287x309 | 0.93:1 | Summer Solstice page key visual: cold noodles and the shortest shadow | Illustration | The page's only figurative anchor, grouped with the lettering at the top-left / right side, never overlapping text | no-crop | slice | Generated | Derived from sheet_summer_elements.png; treatment=slice; | none | local |
| elem_xiaoshu.png | 319x311 | 1.03:1 | Minor Heat page key visual: a bowl of new rice and crickets | Illustration | The page's only figurative anchor, grouped with the lettering at the top-left / right side, never overlapping text | no-crop | slice | Generated | Derived from sheet_summer_elements.png; treatment=slice; | none | local |
| elem_dashu.png | 286x323 | 0.89:1 | Major Heat page key visual: a bowl of grass jelly and fireflies | Illustration | The page's only figurative anchor, grouped with the lettering at the top-left / right side, never overlapping text | no-crop | slice | Generated | Derived from sheet_summer_elements.png; treatment=slice; | none | local |
| elem_liqiu.png | 337x315 | 1.07:1 | Beginning of Autumn page key visual: watermelon and cool breezes | Illustration | The page's only figurative anchor, grouped with the lettering at the top-left / right side, never overlapping text | no-crop | slice | Generated | Derived from sheet_autumn_elements.png; treatment=slice; | none | local |
| elem_chushu.png | 360x310 | 1.16:1 | End of Heat page key visual: ducks and river lanterns | Illustration | The page's only figurative anchor, grouped with the lettering at the top-left / right side, never overlapping text | no-crop | slice | Generated | Derived from sheet_autumn_elements.png; treatment=slice; | none | local |
| elem_bailu.png | 338x316 | 1.07:1 | White Dew page key visual: dew on grass blades and a teapot | Illustration | The page's only figurative anchor, grouped with the lettering at the top-left / right side, never overlapping text | no-crop | slice | Generated | Derived from sheet_autumn_elements.png; treatment=slice; | none | local |
| elem_qiufen.png | 337x333 | 1:1 | Autumn Equinox page key visual: autumn soup and the moon | Illustration | The page's only figurative anchor, grouped with the lettering at the top-left / right side, never overlapping text | no-crop | slice | Generated | Derived from sheet_autumn_elements.png; treatment=slice; | none | local |
| elem_hanlu.png | 324x248 | 1.31:1 | Cold Dew page key visual: chrysanthemums and sesame | Illustration | The page's only figurative anchor, grouped with the lettering at the top-left / right side, never overlapping text | no-crop | slice | Generated | Derived from sheet_autumn_elements.png; treatment=slice; | none | local |
| elem_shuangjiang.png | 334x322 | 1.04:1 | Frost's Descent page key visual: persimmons and frost | Illustration | The page's only figurative anchor, grouped with the lettering at the top-left / right side, never overlapping text | no-crop | slice | Generated | Derived from sheet_autumn_elements.png; treatment=slice; | none | local |
| elem_lidong.png | 336x274 | 1.23:1 | Beginning of Winter page key visual: dumplings and first ice | Illustration | The page's only figurative anchor, grouped with the lettering at the top-left / right side, never overlapping text | no-crop | slice | Generated | Derived from sheet_winter_elements.png; treatment=slice; | none | local |
| elem_xiaoxue.png | 334x272 | 1.23:1 | Minor Snow page key visual: a pickle jar and dried fish | Illustration | The page's only figurative anchor, grouped with the lettering at the top-left / right side, never overlapping text | no-crop | slice | Generated | Derived from sheet_winter_elements.png; treatment=slice; | none | local |
| elem_daxue.png | 317x295 | 1.07:1 | Major Snow page key visual: cured meat and snow | Illustration | The page's only figurative anchor, grouped with the lettering at the top-left / right side, never overlapping text | no-crop | slice | Generated | Derived from sheet_winter_elements.png; treatment=slice; | none | local |
| elem_dongzhi.png | 311x288 | 1.08:1 | Winter Solstice page key visual: dumplings, glutinous rice balls, and the sun turning back | Illustration | The page's only figurative anchor, grouped with the lettering at the top-left / right side, never overlapping text | no-crop | slice | Generated | Derived from sheet_winter_elements.png; treatment=slice; | none | local |
| elem_xiaohan.png | 345x306 | 1.13:1 | Minor Cold page key visual: a pot of vegetable rice and magpies | Illustration | The page's only figurative anchor, grouped with the lettering at the top-left / right side, never overlapping text | no-crop | slice | Generated | Derived from sheet_winter_elements.png; treatment=slice; | none | local |
| elem_dahan.png | 314x309 | 1.02:1 | Major Cold page key visual: a broom and thick ice | Illustration | The page's only figurative anchor, grouped with the lettering at the top-left / right side, never overlapping text | no-crop | slice | Generated | Derived from sheet_winter_elements.png; treatment=slice; | none | local |
| word_lichun.png | 381x189 | 2.02:1 | Beginning of Spring hand-lettering (display layer) | Lettering | Placed above or to the left of the native title as the display layer; the native title and subtitle exist independently, ensuring searchability and editability | no-crop | slice | Generated | Derived from sheet_lettering_a.png; treatment=slice; | embedded | local |
| word_yushui.png | 379x186 | 2.04:1 | Rain Water hand-lettering (display layer) | Lettering | Placed above or to the left of the native title as the display layer; the native title and subtitle exist independently, ensuring searchability and editability | no-crop | slice | Generated | Derived from sheet_lettering_a.png; treatment=slice; | embedded | local |
| word_chunfen.png | 384x188 | 2.04:1 | Spring Equinox hand-lettering (display layer) | Lettering | Placed above or to the left of the native title as the display layer; the native title and subtitle exist independently, ensuring searchability and editability | no-crop | slice | Generated | Derived from sheet_lettering_a.png; treatment=slice; | embedded | local |
| word_qingming.png | 377x192 | 1.96:1 | Pure Brightness hand-lettering (display layer) | Lettering | Placed above or to the left of the native title as the display layer; the native title and subtitle exist independently, ensuring searchability and editability | no-crop | slice | Generated | Derived from sheet_lettering_a.png; treatment=slice; | embedded | local |
| word_guyu.png | 380x182 | 2.09:1 | Grain Rain hand-lettering (display layer) | Lettering | Placed above or to the left of the native title as the display layer; the native title and subtitle exist independently, ensuring searchability and editability | no-crop | slice | Generated | Derived from sheet_lettering_a.png; treatment=slice; | embedded | local |
| word_lixia.png | 662x300 | 2.21:1 | Beginning of Summer hand-lettering (display layer) | Lettering | Placed above or to the left of the native title as the display layer; the native title and subtitle exist independently, ensuring searchability and editability | no-crop | slice | Generated | Derived from sheet_lettering_a.png; treatment=slice; | embedded | local |
| word_xiaoman.png | 379x190 | 1.99:1 | Grain Buds hand-lettering (display layer) | Lettering | Placed above or to the left of the native title as the display layer; the native title and subtitle exist independently, ensuring searchability and editability | no-crop | slice | Generated | Derived from sheet_lettering_a.png; treatment=slice; | embedded | local |
| word_mangzhong.png | 377x194 | 1.94:1 | Grain in Ear hand-lettering (display layer) | Lettering | Placed above or to the left of the native title as the display layer; the native title and subtitle exist independently, ensuring searchability and editability | no-crop | slice | Generated | Derived from sheet_lettering_b.png; treatment=slice; | embedded | local |
| word_xiazhi.png | 371x200 | 1.85:1 | Summer Solstice hand-lettering (display layer) | Lettering | Placed above or to the left of the native title as the display layer; the native title and subtitle exist independently, ensuring searchability and editability | no-crop | slice | Generated | Derived from sheet_lettering_b.png; treatment=slice; | embedded | local |
| word_xiaoshu.png | 380x202 | 1.88:1 | Minor Heat hand-lettering (display layer) | Lettering | Placed above or to the left of the native title as the display layer; the native title and subtitle exist independently, ensuring searchability and editability | no-crop | slice | Generated | Derived from sheet_lettering_b.png; treatment=slice; | embedded | local |
| word_dashu.png | 380x201 | 1.89:1 | Major Heat hand-lettering (display layer) | Lettering | Placed above or to the left of the native title as the display layer; the native title and subtitle exist independently, ensuring searchability and editability | no-crop | slice | Generated | Derived from sheet_lettering_b.png; treatment=slice; | embedded | local |
| word_liqiu.png | 384x192 | 2.00:1 | Beginning of Autumn hand-lettering (display layer) | Lettering | Placed above or to the left of the native title as the display layer; the native title and subtitle exist independently, ensuring searchability and editability | no-crop | slice | Generated | Derived from sheet_lettering_b.png; treatment=slice; | embedded | local |
| word_chushu.png | 380x202 | 1.88:1 | End of Heat hand-lettering (display layer) | Lettering | Placed above or to the left of the native title as the display layer; the native title and subtitle exist independently, ensuring searchability and editability | no-crop | slice | Generated | Derived from sheet_lettering_b.png; treatment=slice; | embedded | local |
| word_bailu.png | 365x202 | 1.81:1 | White Dew hand-lettering (display layer) | Lettering | Placed above or to the left of the native title as the display layer; the native title and subtitle exist independently, ensuring searchability and editability | no-crop | slice | Generated | Derived from sheet_lettering_b.png; treatment=slice; | embedded | local |
| word_qiufen.png | 385x194 | 1.98:1 | Autumn Equinox hand-lettering (display layer) | Lettering | Placed above or to the left of the native title as the display layer; the native title and subtitle exist independently, ensuring searchability and editability | no-crop | slice | Generated | Derived from sheet_lettering_b.png; treatment=slice; | embedded | local |
| word_hanlu.png | 390x209 | 1.87:1 | Cold Dew hand-lettering (display layer) | Lettering | Placed above or to the left of the native title as the display layer; the native title and subtitle exist independently, ensuring searchability and editability | no-crop | slice | Generated | Derived from sheet_lettering_c.png; treatment=slice; | embedded | local |
| word_shuangjiang.png | 396x204 | 1.94:1 | Frost's Descent hand-lettering (display layer) | Lettering | Placed above or to the left of the native title as the display layer; the native title and subtitle exist independently, ensuring searchability and editability | no-crop | slice | Generated | Derived from sheet_lettering_c.png; treatment=slice; | embedded | local |
| word_lidong.png | 394x204 | 1.93:1 | Beginning of Winter hand-lettering (display layer) | Lettering | Placed above or to the left of the native title as the display layer; the native title and subtitle exist independently, ensuring searchability and editability | no-crop | slice | Generated | Derived from sheet_lettering_c.png; treatment=slice; | embedded | local |
| word_xiaoxue.png | 394x200 | 1.97:1 | Minor Snow hand-lettering (display layer) | Lettering | Placed above or to the left of the native title as the display layer; the native title and subtitle exist independently, ensuring searchability and editability | no-crop | slice | Generated | Derived from sheet_lettering_c.png; treatment=slice; | embedded | local |
| word_daxue.png | 390x200 | 1.95:1 | Major Snow hand-lettering (display layer) | Lettering | Placed above or to the left of the native title as the display layer; the native title and subtitle exist independently, ensuring searchability and editability | no-crop | slice | Generated | Derived from sheet_lettering_c.png; treatment=slice; | embedded | local |
| word_dongzhi.png | 393x206 | 1.91:1 | Winter Solstice hand-lettering (display layer) | Lettering | Placed above or to the left of the native title as the display layer; the native title and subtitle exist independently, ensuring searchability and editability | no-crop | slice | Generated | Derived from sheet_lettering_c.png; treatment=slice; | embedded | local |
| word_xiaohan.png | 394x206 | 1.91:1 | Minor Cold hand-lettering (display layer) | Lettering | Placed above or to the left of the native title as the display layer; the native title and subtitle exist independently, ensuring searchability and editability | no-crop | slice | Generated | Derived from sheet_lettering_c.png; treatment=slice; | embedded | local |
| word_dahan.png | 389x207 | 1.88:1 | Major Cold hand-lettering (display layer) | Lettering | Placed above or to the left of the native title as the display layer; the native title and subtitle exist independently, ensuring searchability and editability | no-crop | slice | Generated | Derived from sheet_lettering_c.png; treatment=slice; | embedded | local |
| orn_ring.png | 400x400 | 1:1 | Decorative motif: the growth-ring circle | Illustration | A decorative element reused throughout the deck, purely supporting, never carrying information | no-crop | slice | Generated | Derived from sheet_ornament.png; treatment=slice; | none | local |
| orn_corner.png | 251x148 | 1.70:1 | Decorative motif: corner cloud pattern | Illustration | A decorative element reused throughout the deck, purely supporting, never carrying information | no-crop | slice | Generated | Derived from sheet_ornament.png; treatment=slice; | none | local |
| orn_sunmoon.png | 256x206 | 1.24:1 | Decorative motif: sun-and-moon paired emblem | Illustration | A decorative element reused throughout the deck, purely supporting, never carrying information | no-crop | slice | Generated | Derived from sheet_ornament.png; treatment=slice; | none | local |
| orn_divider.png | 258x72 | 3.58:1 | Decorative motif: small divider ornament | Illustration | A decorative element reused throughout the deck, purely supporting, never carrying information | no-crop | slice | Generated | Derived from sheet_ornament.png; treatment=slice; | none | local |

## X. Speaker Notes Requirements

- **Generation**: disabled
