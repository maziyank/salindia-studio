# pritzker_2026_test_20260516 - Design Spec

## I. Project Information

| Item | Value |
| ---- | ----- |
| **Project Name** | pritzker_2026_test_20260516 |
| **Canvas Format** | PPT 16:9 (1280×720) |
| **Page Count** | 11 |
| **Design Style** | A) General Versatile + editorial design / magazine feel / architectural photography-led |
| **Target Audience** | Architecture/design enthusiasts, design-industry professionals, culture media readers |
| **Use Case** | Industry talks, design classes, social-media long reads, book-club lectures |
| **Created Date** | 2026-05-16 |

---

## II. Canvas Specification

| Property | Value |
| -------- | ----- |
| **Format** | PPT 16:9 |
| **Dimensions** | 1280×720 |
| **viewBox** | `0 0 1280 720` |
| **Margins** | Left/right 60px / top/bottom 50px |
| **Content Area** | 1160×620 |

---

## III. Visual Theme

### Theme Style

- **Style**: Editorial magazine feel + architectural photography-led
- **Theme**: Light theme
- **Tone**: Restrained, restrained, restrained weight — big images do the talking, text sets the point; concrete-textured off-white base + ink-black type + warm gold accents

### Color Scheme

| Role | HEX | Purpose |
| ---- | --- | ------- |
| **Background** | `#F5F2EC` | Off-white rice-paper base (main background) |
| **Secondary bg** | `#EDE8DE` | Cards / sidebars |
| **Primary** | `#1C1C1C` | Titles, body |
| **Accent** | `#B8935A` | Numbering, dividers, emphasis |
| **Body text** | `#1C1C1C` | Main body color |
| **Secondary text** | `#5C5852` | Subtext, captions |
| **Tertiary text** | `#8B8680` | Concrete gray, footer, supporting |
| **Border/divider** | `#D4CFC4` | Dividers |

---

## IV. Typography System

### Font Plan

**Typography direction**: editorial CJK — Western serif × Chinese sans, magazine column feel

| Role | Chinese | English | Fallback tail |
| ---- | ------- | ------- | ------------- |
| **Title** | `"Microsoft YaHei", "PingFang SC"` | `Georgia` | `serif` |
| **Body** | `"Microsoft YaHei", "PingFang SC"` | `Arial` | `sans-serif` |
| **Emphasis** | `KaiTi` | `Georgia` | `serif` |
| **Code** | — | `Consolas, "Courier New"` | `monospace` |

**Per-role font stacks**:

- Title: `Georgia, "Microsoft YaHei", "PingFang SC", serif`
- Body: `"Microsoft YaHei", "PingFang SC", Arial, sans-serif`
- Emphasis: `KaiTi, Georgia, "Microsoft YaHei", serif`
- Code: `Consolas, "Courier New", monospace`

### Font Size Hierarchy

**Baseline**: Body = 22px (medium density)

| Purpose | Ratio | Project value | Weight |
| ------- | ----- | ------------- | ------ |
| Cover title | 3.3x | 72px | Bold |
| Chapter / section opener | 2.2x | 48px | Bold |
| Page title | 1.6-1.8x | 36-40px | Bold |
| Project number (01-08 big numerals) | 4x | 88px | Light Italic (Georgia) |
| Subtitle | 1.3x | 28px | SemiBold |
| **Body** | **1x** | **22px** | Regular |
| Annotation / caption | 0.7x | 15px | Regular |
| Page number / footnote | 0.55x | 12px | Regular |

---

## V. Layout Principles

### Page Structure

- **Header area**: 50-100px (number + section anchor)
- **Content area**: ~520px (main image-text body)
- **Footer area**: 30-40px (page number, source, brand anchor)

### Layout Pattern Library

No preset dominant pattern. Choose the rhythm per page by content character (see the `Layout pattern` column in the §VIII table). Principles:
1. Adjacent pages don't repeat a pattern
2. The same pattern appears no more than 2 times in the whole deck
3. Image ratio drives direction (landscape: hero / top-bottom band first; square: juxtaposition first; portrait: left-right band first)
4. Multiple images on one theme merge into one page (multi-image combination) instead of splitting pages

### Spacing Specification

**Universal**:

| Element | Range | Project |
| ------- | ----- | ------- |
| Safe margin | 40-60px | 60px |
| Content block gap | 24-40px | 32px |
| Icon-text gap | 8-16px | 12px |

**Non-card containers** (many breathing/hero pages):

- Line-height 1.5×
- Full-width large images use `xMidYMid slice`; hero text overlays have a 35-55% semi-transparent black scrim
- No forced equal-width columns; text width follows readability (24-32 Chinese characters per line)

---

## VI. Icon Usage Specification

### Source

- **Built-in icon library**: `tabler-outline` (1.5px stroke)
- Used only for section numbering accents, location markers, and year badges; not forced onto every page

### Recommended Icon List

| Purpose | Icon Path | Page |
| ------- | --------- | ---- |
| Location pin | `tabler-outline/map-pin` | P03-P10 (top right of each page) |
| Time/year | `tabler-outline/calendar` | P02 (overview) |
| Architect mark | `tabler-outline/blockquote` | P11 (closing) |
| Page-turn indicator | `tabler-outline/arrow-right` | P02 |

---

## VII. Visualization Reference List

No data-visualization pages. This deck is entirely driven by image-text narrative, with no charts.

---

## VIII. Image Resource List

> Layout pattern entries are all verbatim from `references/image-layout-patterns.md`. At least 4 of Group A / C / D / E covered; ids rotate within a group; adjacent pages don't repeat.

| Filename | Dimensions | Ratio | Purpose | Type | Layout pattern | Acquire Via | Status | Reference |
| -------- | --------- | ----- | ------- | ---- | -------------- | ----------- | ------ | --------- |
| ando_h_rooftop.jpg | 685×514 | 1.33 | P01 cover background (concrete water feature) | Photography | #1 full-bleed background with floating title | user | Existing | Tadao Ando H+ Museum rooftop water feature |
| ando_h_exterior.jpg | 1080×810 | 1.33 | P03 Ando representative-work main image | Photography | #41 background image with native callout cards floating over | user | Existing | H+ Museum riverside exterior |
| ando_h_interior.jpg | 667×937 | 0.71 | P03 Ando secondary image (portrait) | Photography | (multi-image combination as above) | user | Existing | H+ Museum interior space |
| chipperfield_milan_exterior.jpg | 1080×810 | 1.33 | P04 Chipperfield main image | Photography | #48 side-by-side comparison (ancient Rome vs contemporary) | user | Existing | Milan ice hockey arena exterior |
| chipperfield_roman_amphitheater.jpg | 800×533 | 1.50 | P04 ancient Roman reference | Photography | (juxtaposed with main image) | user | Existing | Ancient Roman amphitheater |
| chipperfield_milan_facade.png | 1024×1365 | 0.75 | P04 facade detail (portrait) | Photography | (secondary strip) | user | Existing | Arena facade metal-ring banding |
| zaha_tamkang_bridge.jpg | 960×640 | 1.50 | P05 Zaha bridge key visual | Photography | #15 multi-image montage with bold text spanning across | user | Existing | Danjiang Bridge's flowing stance |
| zaha_tamkang_structure.jpg | 960×640 | 1.50 | P05 bridge structure | Photography | (montage member) | user | Existing | Bridge single-pylon cable-stayed structure |
| zaha_tamkang_full.jpg | 831×554 | 1.50 | P05 bridge wide view | Photography | (montage member) | user | Existing | Full river-crossing panorama |
| foster_shanghai_exterior.jpg | 1080×652 | 1.66 | P06 Foster large image | Photography | #12 faded image as backdrop with oversized overlay text | user | Existing | Shanghai Jia Art exterior panorama |
| foster_shanghai_petal.jpg | 1080×1368 | 0.79 | P06 petal detail | Photography | (small frame beside the overlay) | user | Existing | Petal facade detail |
| oma_new_museum_before.jpg | 1080×809 | 1.33 | P07 OMA expansion before (before) | Photography | #50 before/after slider-style side-by-side | user | Existing | New Museum New York before expansion |
| oma_new_museum_after.jpg | 1080×921 | 1.17 | P07 OMA expansion after (after) | Photography | (#50 pairing) | user | Existing | New Museum New York after expansion |
| oma_new_museum_massing.jpg | 1080×608 | 1.78 | P07 massing model strip | Photography | (secondary strip below #50) | user | Existing | OMA massing model |
| oma_new_museum_interior.png | 1080×896 | 1.21 | P07 interior (backup) | Photography | (embedded secondary frame) | user | Existing | Museum interior |
| zumthor_lacma_exterior.jpg | 1080×608 | 1.78 | P08 Zumthor main image | Photography | #14 horizontal banner strip cutting through mid-section | user | Existing | LACMA David Geffen Galleries banner |
| zumthor_lacma_underside.png | 1080×720 | 1.50 | P08 underside public space | Photography | (secondary image below the mid-section strip) | user | Existing | Floating elevated underside space |
| zumthor_lacma_interior.png | 1080×608 | 1.78 | P08 interior (backup) | Photography | (small scene upper right) | user | Existing | LACMA interior |
| gehry_abu_dhabi_render1.jpg | 1080×608 | 1.78 | P09 Gehry render main image | Photography | #19 image floating in whitespace with thin frame and caption | user | Existing | Abu Dhabi Guggenheim main render |
| gehry_abu_dhabi_render2.png | 1080×607 | 1.78 | P09 render secondary image | Photography | (#19 second floating frame) | user | Existing | Second-angle render |
| gehry_abu_dhabi_render3.png | 1000×1000 | 1.00 | P09 square secondary | Photography | (#19 third floating layer) | user | Existing | Aerial render |
| kere_senegal_exterior.jpg | 818×546 | 1.50 | P10 Kéré main image (earthen-brick exterior) | Photography | #38 background image + annotation cards | user | Existing | Goethe-Institut Senegal exterior |
| kere_senegal_courtyard.jpg | 630×944 | 0.67 | P10 courtyard (portrait) | Photography | (small image embedded in annotation) | user | Existing | Baobab-tree central courtyard |
| kere_senegal_interior.jpg | 980×654 | 1.50 | P10 interior | Photography | (small image embedded in annotation) | user | Existing | Institute interior space |

**Layout pattern coverage audit**:
- Group A (containers): #1 cover, #12 faded backdrop, #14 mid-section banner, #15 montage with text → 4 patterns
- Group C (overlay): #19 floating frame → 1 pattern
- Group D (image-as-canvas): #38 background + cards, #41 background + callouts → **2 patterns, satisfying the Group D coverage hard constraint**
- Group E (multi-image): #48 side-by-side, #50 before/after → 2 patterns
- 9 distinct patterns across 4 groups, no pattern used >2 times, no repeats on adjacent pages

---

## X. Speaker Notes Requirements

- **Filename**: same as the SVG (`01_cover.svg` → `notes/01_cover.md`)
- **Total duration**: ~12 minutes
- **Notes style**: cultural-essay style; narrative warmth over technical parameters
- **Purpose**: inform + inspire

---

## XI. Technical Constraints Reminder

1. viewBox: `0 0 1280 720`
2. `<rect>` background, `<tspan>` text wrapping
3. Transparency defaults to `fill-opacity` / `stroke-opacity`; `rgba()` stays converter-compatible
4. Forbidden: `mask`, `<style>`, `class`, `foreignObject`, `textPath`, `<animate*>`, `<script>`
   - `<g opacity>` is convertible but triggers an approximate-fidelity warning; use child-element opacity instead by default
5. Characters: `—` `·` `→` etc. use raw Unicode; HTML named entities forbidden
6. Full-bleed images use `preserveAspectRatio="xMidYMid slice"`; semi-transparent scrims use `<rect fill-opacity>`
