---
name: Renomax Energy
description: Calm, airy rooftop-solar site for Coimbatore where honest numbers do the persuading.
colors:
  renomax-blue: "#0a3d91"
  renomax-blue-deep: "#062a66"
  midnight-blue: "#041d47"
  renomax-blue-bright: "#1550b8"
  focus-blue: "#4a7fd6"
  sky-line: "#c7d9f5"
  sky-wash: "#e3edfb"
  sky-tint: "#f1f6fd"
  energy-green: "#72c12c"
  energy-green-deep: "#5aa21c"
  leaf-text-green: "#3d7a0c"
  green-wash: "#e8f5da"
  ink-navy: "#0b1b3a"
  slate-body: "#334155"
  slate-muted: "#475569"
  slate-hint: "#64748b"
  hairline: "#dbe4f0"
  hairline-soft: "#e9eff7"
  clean-white: "#ffffff"
  whatsapp-green: "#15803d"
  error-red: "#b42318"
typography:
  display:
    fontFamily: "'Montserrat Variable', 'Montserrat', system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 1.5rem + 3.6vw, 4.5rem)"
    fontWeight: 750
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "'Montserrat Variable', 'Montserrat', system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.4rem + 2vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  title:
    fontFamily: "'Montserrat Variable', 'Montserrat', system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 1.1rem + 0.8vw, 1.75rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  figure:
    fontFamily: "'Montserrat Variable', 'Montserrat', system-ui, sans-serif"
    fontSize: "1.9rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
    fontFeature: "tnum"
  body:
    fontFamily: "'Inter Variable', 'Inter', system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  body-lg:
    fontFamily: "'Inter Variable', 'Inter', system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "'Inter Variable', 'Inter', system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.4
  button:
    fontFamily: "'Inter Variable', 'Inter', system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 650
    lineHeight: 1.2
rounded:
  tag: "6px"
  sm: "10px"
  control: "12px"
  md: "16px"
  lg: "24px"
  pill: "50%"
spacing:
  gutter: "clamp(1.25rem, 4vw, 2.5rem)"
  section: "clamp(4.5rem, 8vw, 7.5rem)"
  wrap: "1200px"
  card-gap: "1.25rem"
  head-gap: "clamp(2.5rem, 5vw, 3.5rem)"
components:
  button-primary:
    backgroundColor: "{colors.renomax-blue}"
    textColor: "{colors.clean-white}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0.85rem 1.5rem"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.renomax-blue-deep}"
    textColor: "{colors.clean-white}"
  button-ghost:
    backgroundColor: "{colors.clean-white}"
    textColor: "{colors.renomax-blue}"
    rounded: "{rounded.control}"
    padding: "0.85rem 1.5rem"
    height: "52px"
  button-ghost-hover:
    backgroundColor: "{colors.sky-tint}"
    textColor: "{colors.renomax-blue-deep}"
  button-green:
    backgroundColor: "{colors.energy-green}"
    textColor: "{colors.midnight-blue}"
    rounded: "{rounded.control}"
    height: "52px"
  button-whatsapp:
    backgroundColor: "{colors.whatsapp-green}"
    textColor: "{colors.clean-white}"
    rounded: "{rounded.control}"
    height: "52px"
  input:
    backgroundColor: "{colors.clean-white}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.control}"
    padding: "0.75rem 1rem"
    height: "52px"
  card:
    backgroundColor: "{colors.clean-white}"
    rounded: "{rounded.lg}"
    padding: "1.5rem"
  sample-tag:
    backgroundColor: "{colors.clean-white}"
    textColor: "{colors.slate-muted}"
    rounded: "{rounded.tag}"
    padding: "0.2rem 0.55rem"
  nav-link:
    textColor: "{colors.slate-body}"
    rounded: "{rounded.sm}"
    padding: "0.6rem 0.85rem"
  nav-link-active:
    backgroundColor: "{colors.sky-tint}"
    textColor: "{colors.renomax-blue}"
  mobile-bar-action:
    backgroundColor: "{colors.sky-tint}"
    textColor: "{colors.renomax-blue}"
    rounded: "{rounded.control}"
    height: "52px"
  mobile-bar-primary:
    backgroundColor: "{colors.renomax-blue}"
    textColor: "{colors.clean-white}"
---

# Design System: Renomax Energy

## Overview

**Creative North Star: "Clear Sky, Honest Numbers"**

The site reads like a bright morning on a Coimbatore terrace: a pale sky-blue ground that fades to white, deep Renomax blue for everything that carries authority (headings' emphasis, prices, the primary button), and Energy Green used sparingly as a spark of confirmation. It is the category standard for a solar installer, executed with premium care rather than a concept costume. Persuasion comes from figures set large in Montserrat (system size, what you pay after subsidy, monthly saving), not from adjectives or decoration.

Density is generous. Sections breathe on a fluid rhythm (72–120px), content sits in a 1200px column, and every block is either open text on the white or pale-tint ground, or a white rounded card lifted by a soft, blue-tinted long shadow. Imagery is real rooftop photography at the scale its caption describes; one dark-blue section closes the page with the callback form.

The audience is 35+ and largely on phones, so legibility is structural: 18px body, 48–58px tap targets, AA contrast, and green never used as text on white.

**Key Characteristics:**
- Light sky-gradient hero ground fading to white; alternating white and sky-tint sections.
- Deep blue authority, green accent only, slate body on white.
- White rounded cards (16–24px) with hairline borders and soft long navy-tinted shadows.
- Montserrat headings and figures, Inter body; tabular numerals for every price.
- Headings carry themselves: no eyebrow labels above section titles.
- One stroke-weight line icon family, always tinted Renomax blue.
- Any placeholder figure or photo carries a visible "Sample" tag.

## Colors

A cool, trustworthy blue family on white, with a single warm-leaning green spark and slate neutrals.

### Primary
- **Renomax Blue** (renomax-blue): brand book primary. The primary button fill, accent half of the hero headline, subsidy amounts, fact figures, selected states (range fill, pressed presets, period toggle), active nav text, icons. The color of anything you can trust or act on.
- **Renomax Blue Deep** (renomax-blue-deep): button hover and the logo wordmark.
- **Midnight Blue** (midnight-blue): footer ground and the text color on green buttons.
- **Bright Blue** (renomax-blue-bright): input focus border, picker hover border, the lit corner of the closing section's radial gradient.
- **Focus Blue** (focus-blue): the 3px focus-visible outline.

### Secondary
- **Energy Green** (energy-green): brand book accent. Only as fills and marks: the final process step dot, the "Call me back" button on the dark section (with midnight text), icons and checkbox accent on dark grounds. Never text on white, never white text on it.
- **Leaf Text Green** (leaf-text-green): the AA-safe green for anything green on white: "yes" ticks, success icons, the ENERGY wordmark.
- **Green Wash** (green-wash): the "You save" result tile and success/eligible confirmations; text on it uses dark leaf greens.

### Neutral
- **Ink Navy** (ink-navy): headings, figures, labels, strong text.
- **Slate Body** (slate-body): running text.
- **Slate Muted** (slate-muted): supporting copy, table headers, captions, sample tags.
- **Slate Hint** (slate-hint): placeholders and the faintest notes.
- **Sky Tint** (sky-tint): alternating section ground, estimator figure tiles, featured table row, ghost hover, nav active pill.
- **Sky Wash / Sky Line** (sky-wash, sky-line): range and progress tracks, the process connector line, scrollbar.
- **Hairline / Hairline Soft** (hairline, hairline-soft): input strokes and table rules; card borders.
- **Clean White**: page and card ground.

### Functional
- **WhatsApp Green** (whatsapp-green): the WhatsApp button fill and WhatsApp glyph only. Darker than the brand green so white text passes AA.
- **Error Red** (error-red): invalid input border, error text.

### Named Rules
**The Green Is a Spark Rule.** Energy Green (#72c12c) is a fill or mark, never text on white and never under white text. Green words on white use Leaf Text Green (#3d7a0c).

**The Blue Is Authority Rule.** Every primary action and every money figure is Renomax Blue or Ink Navy. A second action color never competes with it on a light ground.

## Typography

**Display Font:** Montserrat Variable (with Montserrat, system-ui)
**Body Font:** Inter Variable (with Inter, system-ui)

**Character:** Montserrat's broad geometric capitals give headings and figures a confident, engineered presence; Inter keeps long explanations calm and readable at 18px. Both are from the brand book.

### Hierarchy
- **Display** (750, clamp 40–72px, 1.12, -0.03em): the hero headline only; its second line is set at 0.72em in Renomax Blue. Balanced wrapping.
- **Headline** (700, clamp 32–48px, 1.12, -0.02em): section titles in Ink Navy (white on dark).
- **Title** (700, clamp 22–28px): card and step titles; FAQ summaries use Montserrat 650 at 1.1rem.
- **Figure** (800, 1.6–3.75rem, tight tracking, tabular): money and capacity numbers: the live bill, kW, "You pay", subsidy amounts, facts. Montserrat, Renomax Blue or Ink Navy.
- **Body** (400, 18px, 1.6): running text in Slate Body; lede and section intros at 20px in Slate Muted. FAQ answers cap at 62ch.
- **Label** (600, 15px): form labels, table headers (14px), hints and notes in Slate Muted.

### Named Rules
**The Numbers Speak Rule.** Prices, savings and capacities are set in Montserrat with tabular numerals, larger than the words around them. Every rupee figure goes through the same Indian-format formatter.

**The No Eyebrow Rule.** Section headings stand alone. No small uppercase kicker or label line above an h2.

## Layout

A single centered column (1200px max, fluid gutter 20–40px). Sections stack on a fluid vertical rhythm (72–120px) and alternate white and Sky Tint grounds; the page closes on one dark radial-blue section, then the Midnight footer. Section heads cap at 44rem with 40–56px below; the hero and process heads center, others left-align.

Hero: centered headline and lede over the sky gradient, the estimator card centered below (max 980px), a full-bleed rooftop photo rising behind the lower part of the card with its top edge masked into the sky, then a row of four icon assurances.

Grids are plain and even: 3-up segment and system cards, 4-up projects and process steps, two-column splits (1:1, 0.9:1.1, 0.8:1.2) for copy beside a tool, photo or FAQ list. Gaps are 1.25rem between cards, 2–5rem between split columns.

Responsive: projects drop to 2-up at 1100px; at 900px all splits and 3-up grids go single-column and steps go 2-up; at 760px the price table becomes stacked labeled cards and the fixed mobile contact bar appears; at 560px the header estimate button hides, the hero tightens so the estimator's main action sits in the first screen, and closing actions go full width.

## Elevation & Depth

A lifted, layered system: white cards float on pale grounds using soft, long, blue-tinted shadows rather than borders alone. Shadows are neutral elevation (navy-tinted, blurred, offset downward), never hard offset blocks. Hover lifts a card 3px and deepens its shadow.

### Shadow Vocabulary
- **Rest** (`0 1px 2px rgb(11 27 58 / 0.06), 0 2px 8px rgb(11 27 58 / 0.05)`): segment, project and FAQ cards; ghost buttons.
- **Raised** (`0 2px 4px rgb(11 27 58 / 0.04), 0 18px 40px -12px rgb(10 61 145 / 0.18)`): price table, subsidy checker, featured system card, feature photos, card hover.
- **Hero** (`0 4px 8px rgb(11 27 58 / 0.05), 0 40px 80px -24px rgb(10 61 145 / 0.28)`): the estimator card only.
- **Button** (`0 1px 2px rgb(4 29 71 / 0.2), 0 8px 20px -8px rgb(10 61 145 / 0.5)`): the primary button's blue glow.
- **Header on scroll** (`0 6px 24px -12px rgb(10 61 145 / 0.18)`): the sticky translucent header after 8px of scroll.

### Named Rules
**The Soft Light Rule.** Depth comes from diffuse, navy-tinted shadows with negative spread. No hard offset shadows, no pure-black shadows.

## Shapes

Friendly, generously rounded rectangles: 24px for major cards, photos and the estimator; 16px for project cards, FAQ items and result tiles; 12px for buttons, inputs and pickers; 10px for nav pills and preset chips; 6px for sample tags. Circles only for process step dots and the range thumb. Borders are 1px hairlines on cards, 1.5px on interactive controls; the featured system card is the one 2px Renomax Blue outline. Photos are always clipped to their container's radius.

## Components

### Buttons
Confident, tactile and large enough for thumbs.
- **Shape:** gently rounded (12px), min-height 52px (58px large), 1.5px transparent border, Inter 650.
- **Primary:** Renomax Blue fill, white text, blue glow shadow.
- **Hover / Focus:** fill deepens to Blue Deep and lifts 1px; focus shows the 3px Focus Blue outline at 3px offset.
- **Ghost:** white fill, Renomax Blue text, hairline border, rest shadow; hover to Sky Tint.
- **Green:** Energy Green fill with Midnight Blue text, used on the dark closing section.
- **WhatsApp:** WhatsApp Green fill, white text, WhatsApp glyph.
- **Arrow link:** Renomax Blue 650 text with a trailing arrow that nudges 3px right on hover.

### Cards / Containers
- **Corner Style:** 24px (segment, price table, checker, systems, photos); 16px (projects, FAQ).
- **Background:** white on white or Sky Tint grounds; translucent white (7%) with a 14% white hairline on the dark section.
- **Shadow Strategy:** Rest at default, Raised for primary content and hover.
- **Border:** 1px Hairline Soft.
- **Internal Padding:** 1.5rem typical; 2rem 1.75rem for system cards; clamp(1.5rem, 3.5vw, 2.5rem) for tool panels.

### Inputs / Fields
- **Style:** white, 1.5px hairline stroke, 12px radius, 52px tall, 17px Inter in Ink Navy; labels above in 15px 600.
- **Focus:** border shifts to Bright Blue with a 4px 15% blue halo; caret is Renomax Blue.
- **Error:** Error Red border with a 10% red halo and a red message below. On the dark section labels are white and errors a light coral.
- **Choice rows** (subsidy checker): 60px tall white rows, 14px radius, trailing arrow; hover Sky Tint with Bright Blue border.
- **Segmented toggle and presets:** selected state is a solid Renomax Blue fill with white text.

### Sample Tag
A small white (or Sky Tint) 6px-rounded tag in 12px 600 Slate Muted that reads "Sample prices", "Sample project" or similar. Every placeholder figure, price or photo standing in for real Renomax evidence carries one or a "placeholders for review" note.

### Navigation
- **Header:** sticky, 80px (68px on phones), 82% white with a 14px backdrop blur; gains a hairline and soft shadow after scrolling. Logo left, links centered, phone and "Get free estimate" button right.
- **Links:** Inter 550 at 16px in Slate Body; hover and current page get Renomax Blue text on a Sky Tint 10px pill.
- **Mobile:** below 1080px a 48px bordered menu button opens a white panel of Montserrat 20px links with hairline separators and full-width estimate and call buttons.

### Mobile Contact Bar (signature)
Below 760px a fixed bottom bar holds Call, WhatsApp and Free estimate (1 : 1 : 1.4), each 52px with 12px radius: secondary actions in Sky Tint with blue text, the estimate in solid Renomax Blue. The bar is 96% white with blur and a hairline top. It slides away (translateY 110%) while the hero estimator is at least 25% on screen, since the estimator has its own buttons, and returns once it scrolls off. The footer reserves room for it.

### Estimator (signature)
A two-panel white card under the hero shadow: a sky-wash input side (bill question, monthly / two-monthly toggle, the bill as a large blue figure, a thick 10px blue-filled range with a 32px white-ringed thumb, preset chips) and a result side (recommended kW, a 2x2 grid of tiles: cost and subsidy on Sky Tint, "You pay" solid Renomax Blue with white figure, "You save" on Green Wash). Primary and WhatsApp buttons follow. Figures dim briefly while updating. Stacks to one column below 860px.

### Process Steps
Numbered 48px circular dots in Renomax Blue with a 6px Sky Tint halo, joined by a 2px Sky Line rule; the final step dot is Energy Green with midnight numeral.

## Do's and Don'ts

### Do:
- **Do** set headings in Ink Navy Montserrat and use Renomax Blue (#0a3d91) for primary buttons, money figures and selected states.
- **Do** keep Energy Green (#72c12c) to fills, dots, ticks and icons; use Leaf Text Green (#3d7a0c) whenever green must be read on white.
- **Do** open with the sky gradient (#d4e6fa to white) and alternate white with Sky Tint sections.
- **Do** lift white cards with the soft navy-tinted shadow vocabulary and 1px hairline borders.
- **Do** tag every placeholder price, figure or photo with a visible sample tag until real evidence replaces it.
- **Do** keep tap targets at 48px or more and body text at 18px.
- **Do** use the single line-icon family (24px grid, 1.75 stroke, round joins), tinted Renomax Blue on light grounds.

### Don't:
- **Don't** put eyebrow labels or uppercase kickers above section headings.
- **Don't** set Energy Green as text on white or white text on Energy Green.
- **Don't** use hard offset or pure-black shadows.
- **Don't** let the mobile contact bar cover the hero estimator.
- **Don't** introduce a second primary action color on light grounds; WhatsApp green is reserved for WhatsApp.
- **Don't** present stock photography or sample figures as Renomax's own work.
