# sugar_rush_memphis - Design Spec

> Human-readable design narrative. Machine-readable execution contract: `spec_lock.md`. Executor re-reads `spec_lock.md` before every SVG page. On divergence, `spec_lock.md` wins.

## I. Project Information

| Item | Value |
| ---- | ----- |
| **Project Name** | sugar_rush_memphis |
| **Canvas Format** | PPT 16:9 (1280×720) |
| **Page Count** | 14 |
| **Design Style** | A) General Versatile + Memphis / Pop |
| **Target Audience** | Music festival attendees (18-35) + brand sponsors + media |
| **Use Case** | Fictional music festival annual handbook (flip-through + media placement) |
| **Created Date** | 2026-05-17 |

---

## II. Canvas Specification

| Property | Value |
| -------- | ----- |
| **Format** | PPT 16:9 |
| **Dimensions** | 1280×720 |
| **viewBox** | `0 0 1280 720` |
| **Margins** | Left/right 60px / top/bottom 50px |
| **Content Area** | 1160×620 (safe zone) |

---

## III. Visual Theme

### Theme Style

- **Style**: A) General Versatile + Memphis / Pop
- **Theme**: Light theme (cream base)
- **Tone**: Bold, candy-toned, 80s revival, clashing-color celebration

### Color Scheme

| Role | HEX | Purpose |
| ---- | --- | ------- |
| **Background** | `#FFF8EE` | Cream white page base (55%) |
| **Secondary bg** | `#FFE9C7` | Light cream card base (select cards) |
| **Primary** | `#FF3DA5` | Bubblegum pink — headings / accent blocks |
| **Accent** | `#00B8D9` | Electric blue — secondary emphasis / links |
| **Secondary accent** | `#FFD93D` | Bright yellow — highlights / numbers |
| **Tertiary accent** | `#00C896` | Mint green — section color-coding |
| **Quaternary accent** | `#FF6B4A` | Coral red — decorative confetti |
| **Body text** | `#1A1A2E` | Ink black — body copy |
| **Secondary text** | `#5C5C7A` | Gray-purple — annotations |
| **Border/divider** | `#1A1A2E` | Ink black thick stroke (2-4px) |
| **Success** | `#00C896` | Reuses mint green |
| **Warning** | `#FF6B4A` | Reuses coral red |

> Clashing colors total ≤ 40%; each page uses only 2-3 forward, not all stacked. Text contrast #1A1A2E on #FFF8EE = 15.5:1 (well above 4.5:1).

### AI Image Strategy

- **Image Rendering**: `flat`
- **Image Palette**: `vivid-launch`

> Locked deck-wide — every AI image shares flat rendering + vivid-launch palette behavior. Auto-injected by Image_Generator.

### Gradient Scheme

```xml
<!-- Section opener scrim gradient -->
<linearGradient id="heroScrim" x1="0%" y1="100%" x2="0%" y2="0%">
  <stop offset="0%" stop-color="#1A1A2E" stop-opacity="0.55"/>
  <stop offset="60%" stop-color="#1A1A2E" stop-opacity="0"/>
</linearGradient>

<!-- Closing page fades into background -->
<linearGradient id="fadeToBg" x1="0%" y1="0%" x2="0%" y2="100%">
  <stop offset="0%" stop-color="#FFF8EE" stop-opacity="0"/>
  <stop offset="100%" stop-color="#FFF8EE" stop-opacity="0.95"/>
</linearGradient>
```

---

## IV. Typography System

### Font Plan

**Typography direction**: Strong Display × Neutral contrast — titles use Impact for poster tension, while body text uses Arial / Microsoft YaHei for readability.

| Role | Chinese | English | Fallback tail |
| ---- | ------- | ------- | ------------- |
| **Title** | `"Microsoft YaHei"` | `Impact, "Arial Black"` | `sans-serif` |
| **Body** | `"Microsoft YaHei", "PingFang SC"` | `Arial` | `sans-serif` |
| **Emphasis** | `"Microsoft YaHei"` | `Impact` | `sans-serif` |
| **Code** | — | `Consolas, "Courier New"` | `monospace` |

**Per-role font stacks**:

- Title: `Impact, "Arial Black", "Microsoft YaHei", sans-serif`
- Body: `Arial, "Microsoft YaHei", "PingFang SC", sans-serif`
- Emphasis: `Impact, "Microsoft YaHei", sans-serif`
- Code: `Consolas, "Courier New", monospace`

> Title/Emphasis are Latin-led (Impact first) → English carries the poster tension; CJK falls back to Microsoft YaHei. Body is Arial-led to keep Latin characters modern, while body Chinese still renders in YaHei.

### Font Size Hierarchy

**Baseline**: Body font size = **20px** (medium density, poster feel)

| Purpose | Ratio to body | Px | Weight |
| ------- | ------------- | ---- | ------ |
| Cover hero headline | 4-5x | 80-100px | Black |
| Chapter opener | 2.8-3.6x | 56-72px | Black |
| Page title | 1.8-2.2x | 36-44px | Black |
| Hero number | 4-6x | 80-120px | Black |
| Subtitle | 1.4-1.6x | 28-32px | Bold |
| **Body content** | **1x** | **20px** | Regular |
| Annotation / caption | 0.7-0.85x | 14-17px | Regular |
| Page number / footnote | 0.55-0.65x | 11-13px | Regular |

---

## V. Layout Principles

### Page Structure

- **Header area**: Top 50-80px — section marker / page number / decorative confetti
- **Content area**: Middle 540-600px — main content
- **Footer area**: Bottom 30-50px — footer / logo / page number

### Layout Pattern Library

| Pattern | Suitable Scenarios |
| ------- | ----------------- |
| **Single column centered** | Cover, section openers, closing |
| **Asymmetric split (3:7 / 2:8)** | Content main pages (left title + right image card) |
| **Top-bottom split** | Ticketing page (comparison on top + sponsors below) |
| **Three/four column cards** | KPI / style camps / ticket tiers |
| **Matrix grid (2×2)** | Style camps, four categories |
| **Center-radiating** | 5-stage hub_spoke |
| **Full-bleed + floating text** | 6 section openers and cover |
| **Figure-text overlap** | Headliner page (thick-outlined blocks overlaid on portraits) |
| **Z-pattern / waterfall** | Timeline schedule (serpentine) |

### Memphis Decorative Confetti (overlay 1-3 per page)

- Dot clusters (3-5 #FF3DA5 dots arranged irregularly)
- Wavy lines (3-5 undulating #00B8D9 waves)
- Z-shaped lightning bolts (#FFD93D / #FF6B4A geometric Z shapes)
- Triangle blocks (solid triangles rotated 45°)
- Checkerboard stripes (corner strips made of small black-and-white squares)
- Thick black outlines (2-4px ink-black borders on every block)

### Spacing Specification

**Universal**:

| Element | Range | Project Value |
| ------- | ----- | ------------- |
| Safe margin from canvas edge | 40-60px | 60px |
| Content block gap | 24-40px | 32px |
| Icon-text gap | 8-16px | 12px |

**Card-based**:

| Element | Range | Project Value |
| ------- | ----- | ------------- |
| Card gap | 20-32px | 24px |
| Card padding | 20-32px | 24px |
| Card border radius | 8-16px | 12px |
| Card border (Memphis essential) | 2-4px | 3px solid #1A1A2E |

**Non-card / breathing pages**:

- Line-height: 1.4-1.5× body font size
- Full-bleed text placement: reserve a focal area; add a scrim alongside the text

---

## VI. Icon Usage Specification

### Source

- **Library**: `chunk-filled` (thick, solid, geometric — matches the Memphis hard-edged character)
- **Usage**: SVG `<use data-icon="chunk-filled/<name>" .../>` placeholders

### Recommended Icon List

| Purpose | Icon | Page |
| ------- | ---- | ---- |
| Days | `chunk-filled/calendar` | P03 |
| Stage / Music | `chunk-filled/music` | P03, P09 |
| Artists | `chunk-filled/microphone` | P03, P05 |
| Audience | `chunk-filled/users` | P03 |
| Time | `chunk-filled/clock` | P10 |
| Lightning / Energy | `chunk-filled/bolt` | P04, P07 |
| Heart / Love | `chunk-filled/heart` | P04, P14 |
| Star / Headliner | `chunk-filled/star` | P06 |
| Venue / Location | `chunk-filled/map-pin` | P09 |
| Sun / Summer | `chunk-filled/sun` | P02, P14 |
| Sparkle decoration | `chunk-filled/sparkles` | Deck-wide decoration |
| Headphones / Electronic | `chunk-filled/headphones` | P07 |
| Merch market | `chunk-filled/shopping-bag` | P12 |
| Games / Interaction | `chunk-filled/game-controller` | P12 |
| Ticketing | `chunk-filled/ticket` | P13 |
| Sponsorship / Gifts | `chunk-filled/gift` | P13 |
| Flow arrow | `chunk-filled/arrow-right` | P10 |

---

## VII. Visualization Reference List

Catalog read: 71 templates

| Page | Template | Path | Summary-quote (verbatim) | Usage |
| ---- | -------- | ---- | ------------------------ | ----- |
| P03 | kpi_cards | `templates/charts/kpi_cards.svg` | "Pick for 4-8 standalone numeric metrics shown as overview cards (2x2 or 1x4) — exec summary opener, dashboard headline, quarterly recap, res..." | 4 core numbers: 7 days / 5 stages / 80 acts / 50,000 attendees |
| P04 | vertical_pillars | `templates/charts/vertical_pillars.svg` | "Pick for 1×3 / 1×4 / 1×5 vertical column layout where each pillar = one independent category with title + bullets — PEST (Political/Economic..." | Three core ideals: FREE / FUN / FOREVER YOUNG |
| P06 | icon_grid | `templates/charts/icon_grid.svg` | "Pick for 4-9 parallel features/capabilities/services as icon cards — feature grid, service lineup, benefits matrix, brand values, product hi..." | 4 headliner artist cards |
| P07 | quadrant_text_bullets | `templates/charts/quadrant_text_bullets.svg` | "Pick for any 2×2 framework where each quadrant holds a titled bullet list — SWOT (Strengths/Weaknesses/Opportunities/Threats, internal-exter..." | 4 style camps: Rock / Electronic / Folk / Hip-hop |
| P09 | hub_spoke | `templates/charts/hub_spoke.svg` | "Pick for 1 core capability + 4-8 surrounding capabilities (platform/ecosystem); each spoke = title or title + 1-2 line description. Skip if..." | Central main stage + 4 sub-stages radiating out |
| P10 | timeline | `templates/charts/timeline.svg` | "Pick for 3-8 milestone events on a horizontal time axis (no duration). Skip for tasks with start/end ranges (use gantt_chart) or vertical la..." | 7-day festival schedule |
| P12 | comparison_columns | `templates/charts/comparison_columns.svg` | "Pick for 2-4 pricing/service tier cards in side-by-side columns (marketing layout). Skip for dense feature comparison (use comparison_table)..." | Merch market vs. interactive installations (two-column comparison) |
| P13 | comparison_columns | `templates/charts/comparison_columns.svg` | "Pick for 2-4 pricing/service tier cards in side-by-side columns (marketing layout). Skip for dense feature comparison (use comparison_table)..." | Ticketing: EARLY / REGULAR / VIP tiers |

**Runners-up considered**:

- `team_roster` | rejected for P06: project uses illustrated avatars rather than real staff photos, and needs non-identity fields like "signature album"; icon_grid is more flexible
- `numbered_steps` | rejected for P10: the 7-day schedule is fixed-date milestones, not "how-to" steps; timeline matches the time-axis semantics
- `comparison_table` | rejected for P13: ticket tiers only have 4-5 attribute rows, so column-style marketing cards feel more Memphis-pop; overly dense tables would smother the visuals

---

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Layout pattern | Acquire Via | Status | Reference | text_policy | page_role |
| -------- | --------- | ----- | ------- | ---- | -------------- | ----------- | ------ | --------- | ----------- | --------- |
| cover_bg.jpg | 1280×720 | 1.78 | P01 cover key visual | Illustration | #1 full-bleed background with floating title + #29 two-stop scrim | ai | Pending | Summer carnival key visual: candy-colored neon sign "SUGAR RUSH" centered horizontally and floating against a tropical jungle night sky, dot clusters in the lower-left + wavy lightning-bolt confetti in the upper-right, large cool-toned dark area on the left for the subtitle overlay, silhouetted crowd arc along the bottom edge | embedded | hero_page |
| ch1_what.jpg | 1280×720 | 1.78 | P02 Chapter 1 WHAT opener | Illustration | #12 faded image as backdrop with oversized overlay text + #27 linear gradient mask | ai | Pending | Overhead summer beach party panorama: clashing-color umbrellas + doodle-style crowd outlines, 50% negative space kept in the center for the title to sit on, checkerboard stripe corner decoration in the lower-right | none | hero_page |
| ch2_who.jpg | 1280×720 | 1.78 | P05 Chapter 2 WHO opener | Illustration | #1 full-bleed background with floating title + #38 background image + annotation cards with bezier leader lines | ai | Pending | Five stylized musician silhouettes standing side by side under neon spotlights on stage, holding a microphone/guitar/synth, backdrop of pink/blue/yellow clashing-color light beams, airy and uncluttered | none | hero_page |
| headliners.jpg | 1200×500 | 2.40 | P06 headliner artist quad-panel | Illustration | #26 triptych baked into a single wide image + #21 rounded rectangle crop | ai | Pending | Quad-panel banner illustration: 4 stylized fictional musicians in head-and-shoulders frontal portraits side by side, left to right: electric-guitar frontwoman (pink hair) / electronic-synth male DJ (gold sunglasses) / folk female guitarist (mint green shirt) / hip-hop male rapper (bright yellow hoodie), each set against a clashing-color backdrop matching their music style, uniform thick black outlines | none | local |
| ch3_where.jpg | 1280×720 | 1.78 | P08 Chapter 3 WHERE & WHEN opener | Illustration | #41 background image + measurement lines and module tags (engineering overlay) + #29 two-stop scrim | ai | Pending | Bird's-eye panorama of a fictional festival site: ringed by palm groves, a central main stage with four satellite stages arranged radially, colorful tents and neon streetlights dotted around, crowd flow hinted with soft pink vectorization, top third left empty for the title | none | hero_page |
| ch4_vibes.jpg | 1280×720 | 1.78 | P11 Chapter 4 VIBES opener | Illustration | #1 full-bleed background with floating title + #28 radial gradient vignette | ai | Pending | Night-scene atmospheric panorama: glow wristbands and colored haze rising above the crowd, the distant stage LED screen showing a giant abstract wave pattern, a leaping silhouette in the foreground as the visual focus, dark area reserved in the upper-left for the title | none | hero_page |
| market.jpg | 600×400 | 1.50 | P12 merch market scene | Illustration | #19 image floating in whitespace with thin frame and caption + #21 rounded rectangle crop | ai | Pending | Outdoor merch market stall: clashing-color canopies displaying T-shirts, tote bags, stickers, and neon light sabers bearing "SUGAR RUSH", a vendor handing an item to a customer in mid-moment, full of pop-poster energy | none | local |
| installation.jpg | 600×400 | 1.50 | P12 interactive installation scene | Illustration | #19 image floating in whitespace with thin frame and caption + #21 rounded rectangle crop | ai | Pending | Immersive interactive art installation: giant inflatable geometric sculptures (pink sphere + blue triangle + yellow wave) standing on the lawn, a couple of visitors weaving through, taking selfies, and jumping, with blue sky and clouds as backdrop | none | local |
| closing.jpg | 1280×720 | 1.78 | P14 closing page | Illustration | #1 full-bleed background with floating title + #66 image fading into the solid background | ai | Pending | Empty stage backdrop at sunset: scattered colorful confetti, balloons lifted by the wind, purple-pink afterglow along the distant horizon, bottom 1/3 fading into the cream background, overall a lingering, nostalgic feel | none | hero_page |

> All 9 AI images share `flat × vivid-launch` deck-wide (h.5 locked). Of these, 6 are hero_page (P01/P02/P05/P08/P11/P14) + 3 are local (P06 / P12 ×2). #38 image-as-canvas + native overlay is used on P05; #41 is used on P08, satisfying the hard requirement that "≥4 image-bearing pages include at least one of #38–#46".

---

## X. Speaker Notes Requirements

- **Total duration**: ~15 minutes (presentation-style read-aloud · 1 minute/page)
- **Notes style**: Conversational + slightly marketing-flavored — like a host introducing the festival
- **Presentation purpose**: Spark interest + convey brand tone + drive ticket sales
- **File naming**: Align with SVG `01_cover.svg → notes/01_cover.md`

---

## XI. Technical Constraints Reminder

### SVG Generation Must Follow:

1. viewBox: `0 0 1280 720`
2. Background uses `<rect>` elements (#FFF8EE cream base)
3. Text wrapping uses `<tspan>` (`<foreignObject>` FORBIDDEN)
4. Transparency defaults to `fill-opacity` / `stroke-opacity`; `rgba()` remains converter-compatible
5. FORBIDDEN: `mask`, `<style>`, `class`, `foreignObject`, `textPath`, `animate*`, `script`
6. Text characters are written as Unicode directly (`—` `→` `·` etc.); HTML named entities FORBIDDEN; `&` in text must be `&amp;`
7. `clipPath` is used only for `<image>` (circle / rounded rect / polygon), not for shape / group / text
8. Memphis thick outlines: all geometric blocks get `stroke="#1A1A2E" stroke-width="2-4"`

### PPT Compatibility Rules:

- Prefer opacity on each child; `<g opacity="...">` remains converter-compatible with an approximate-fidelity warning
- Image transparency via an overlay mask
- Inline styles only; `@font-face` FORBIDDEN
- Memphis decorative confetti uses basic SVG primitives (circle / rect / path / polygon), not `<pattern>` + `<use>`
