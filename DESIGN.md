---
name: AM-27 Portfolio
description: The engineer's datasheet. A component spec for Amr Mohamed, printed on light paper in black ink with one signal red.
colors:
  paper: "#fcfcfa"
  ink: "#121212"
  ink-secondary: "#33332f"
  muted: "#5e5d58"
  hairline: "#d9d7d0"
  signal-red: "#c4122f"
  signal-wash: "rgb(196 18 47 / 0.07)"
typography:
  part-mark:
    fontFamily: "Archivo, Noto Kufi Arabic, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.01em"
    fontVariation: "\"wdth\" 70"
  display:
    fontFamily: "Archivo, Noto Kufi Arabic, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 1.3rem + 3.6vw, 4rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.02em"
    fontVariation: "\"wdth\" 78"
  headline:
    fontFamily: "Archivo, Noto Kufi Arabic, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.2rem + 3.2vw, 3.5rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.02em"
    fontVariation: "\"wdth\" 78"
  title:
    fontFamily: "Archivo, Noto Kufi Arabic, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.55
    fontVariation: "\"wdth\" 78"
  section-head:
    fontFamily: "Archivo, Noto Kufi Arabic, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    letterSpacing: "0.07em"
    fontVariation: "\"wdth\" 80"
  table-head:
    fontFamily: "Archivo, Noto Kufi Arabic, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.05em"
    fontVariation: "\"wdth\" 80"
  body:
    fontFamily: "Archivo, Noto Kufi Arabic, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
    fontVariation: "\"wdth\" 100"
  value:
    fontFamily: "Red Hat Mono, Noto Kufi Arabic, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    fontFeature: "\"tnum\""
rounded:
  none: "0px"
spacing:
  gutter-mobile: "20px"
  gutter-desktop: "32px"
  section: "56px"
  block: "40px"
  sheet-max: "70rem"
  measure: "68ch"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.title}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
  button-primary-hover:
    backgroundColor: "{colors.signal-red}"
    textColor: "{colors.paper}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
  button-secondary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  section-heading:
    textColor: "{colors.ink}"
    typography: "{typography.section-head}"
    padding: "0 0 5px 0"
  spec-table-head:
    textColor: "{colors.muted}"
    typography: "{typography.table-head}"
    padding: "6px 8px 6px 0"
  schematic-node:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  schematic-node-hot:
    backgroundColor: "{colors.signal-wash}"
    textColor: "{colors.signal-red}"
    rounded: "{rounded.none}"
---

# Design System: AM-27 Portfolio

## Overview
**Creative North Star: "The Component Datasheet"**

The site is printed as an engineering datasheet for a part called AM-27. A reviewer reads the part number, the one-line description and the revision, scans Features and the Absolute maximum ratings, follows a pin or a row of the Applications table, and leaves with a spec they can trust. Every surface borrows the datasheet's furniture: a header band closed by a heavy rule, section heads with a full-width rule under them, hairline spec tables, a pin configuration diagram, "typical application" block schematics, and a footer that reports the build actually serving the page.

The world is light paper and black ink, with one signal red that means "this is the thing": the mark, the thing under your pointer or focus, the one node in a schematic that the case study is about. Titles, table heads and navigation speak in a condensed grotesque; prose keeps a regular width so it stays readable; a monospace appears only where a datasheet would print a value. Corners are square, surfaces are flat, and structure comes from rules, not boxes with shadows.

The site rejects the dark terminal, cyan-on-black, fake-telemetry developer portfolio, the hero-plus-card-grid template, skill-percentage bars and modals.

**Key Characteristics:**
- Light paper, black ink, one reserved signal red.
- Rules carry the structure: 3px under the header and over the footer, 1.5px under section heads, 1px hairlines between rows.
- Condensed width axis for titles, heads and nav; regular width for prose; mono for values only.
- Square corners and no shadows anywhere.
- Every diagram element that looks like a link is a link.

## Colors
A two-ink print palette: near-black on warm off-white, with grey steps for secondary text and rules, and one saturated red used sparingly.

### Primary
- **Signal Red** (#c4122f): The period of the AM-27 mark, the hover fill of the primary button, the hover/active color of title links, the focus outline, lit pin traces and labels, and the single hot node in each schematic. Nothing else.
- **Signal Wash** (rgb(196 18 47 / 0.07)): Fill of the hot schematic node only, behind a 2px Signal Red stroke.

### Neutral
- **Datasheet Paper** (#fcfcfa): Page background, schematic node fill, text on ink.
- **Print Ink** (#121212): Body text, headings, heavy rules, diagram strokes, primary button fill, the text-selection background.
- **Secondary Ink** (#33332f): Ledes, prose bodies in case studies, table description cells, the status line.
- **Muted Grey** (#5e5d58): Table heads, header descriptor and revision, captions, row codes (AN-01), schematic sublabels, unavailable rows.
- **Hairline** (#d9d7d0): Row rules in tables, the rule under figure captions, the rule above the status line and the "next" link.

### Named Rules
**The One Signal Rule.** Signal Red is reserved for the AM-27 mark, hover/focus/selected states, and the single hot node per schematic. If a second red element appears at rest on a screen, one of them is wrong.

**The Two Inks Rule.** Hierarchy comes from Print Ink versus Secondary Ink versus Muted Grey and from rule weight, never from added hues or tinted panels.

## Typography
**Display / Body Font:** Archivo (variable, with the `wdth` axis), falling back to Noto Kufi Arabic and the system sans. One family does both voices: condensed (`wdth` 70 to 82) for titles, section heads, table heads, nav and buttons; regular (`wdth` 100) for prose.
**Value Font:** Red Hat Mono with tabular numerals, for values, codes, dates and the live status line.
**Arabic Font:** Noto Kufi Arabic leads the stack when `dir="rtl"`; the condensed width axis and the uppercase tracking are switched off for Arabic.

### Hierarchy
- **Part mark** (700, 2.5rem, line-height 1, -0.01em, `wdth` 70): The AM-27 mark in the header band, followed by a Signal Red period.
- **Display** (600, clamp(2.25rem to 4rem), 1.02, -0.02em, `wdth` 78, max 19ch, balanced): The homepage device description.
- **Headline** (600, clamp(2rem to 3.5rem), 1.04, -0.02em, `wdth` 78, max 22ch): Case-study titles. Quick reference uses a smaller step (clamp(1.75rem to 2.5rem)).
- **Title** (600, 1.0625rem, `wdth` 78): Linked rows in Applications, side-project names, button labels (0.9375rem).
- **Section head** (700, 0.8125rem, uppercase, 0.07em, `wdth` 80): Every datasheet section, with a 1.5px ink rule beneath.
- **Table head** (600, 0.75rem, uppercase, 0.05em, `wdth` 80, Muted Grey): Column heads over a 1px ink rule.
- **Body** (400, 1rem to 1.125rem, line-height 1.55, measure 68ch): Ledes, features, case-study prose.
- **Value** (Red Hat Mono, 0.75rem to 0.875rem, tabular): Rating values, AN codes, periods, stack lists, URLs, email, deploy sha and region.

### Named Rules
**The Mono Means Value Rule.** Monospace is only for values, codes, dates and the live status line. Never set a prose label, heading, nav item or button in mono.

**The Two Widths Rule.** Condensed is for things you scan (titles, heads, nav, buttons); regular width is for things you read. Condensed is disabled under `dir="rtl"`.

## Layout
A single centered sheet (max 70rem) with 20px side gutters on phones and 32px from 640px up. The homepage opens on a two-column band at 768px (1.2fr text, 0.8fr pin diagram, 40px gap) and then pairs Features with Ratings in two equal columns. Below that, full-width sections stack at 56px intervals; case-study sections stack at 40px. Prose is capped at a 68ch measure and case-study tables at 48rem.

Breakpoints follow Tailwind defaults in use: 640px (gutters, header descriptor alignment, side-project grid of three), 768px (two-column grids).

### Named Rules
**The Stacked Rows Rule.** Below 640px, multi-column tables (`ds-stack`) do not scroll sideways: the head is visually hidden and each row becomes a two-column grid (a 4rem code column, then content), or one column for single-detail tables. Schematics are the one exception and scroll inside their figure at a 40rem minimum width.

**The Logical Sides Rule.** Layout uses logical properties (`ps-`, `ms-auto`, `text-start`, `padding-inline`) so the sheet mirrors under RTL. Diagrams and Latin codes are pinned `dir="ltr"`; directional arrows flip with `rtl:-scale-x-100`.

## Elevation & Depth
Flat. There are no shadows, no blur, no layered surfaces. Depth is replaced by rule weight: a 3px ink rule closes the header band and opens the footer, a 1.5px rule sits under section heads and around buttons, 1px ink outlines figures, and 1px hairlines separate rows.

### Named Rules
**The Ruled Paper Rule.** If an element needs separating, give it a rule, not a shadow or a tinted card.

## Shapes
Square corners everywhere (0px): buttons, figures, the headshot, schematic nodes. Lists use square bullets in Print Ink. Schematics use rectangles with 1.25px strokes, a 2px stroke for the hot node, dashed strokes (4 3) for optional or external parts, and dashed 1.5px to 2px enclosures for network or server boundaries. Arrows use a solid triangular marker. The headshot is greyscale inside a 1px ink border.

## Components
### Buttons
Printed labels, not pills. Condensed 600 at 0.9375rem, 10px by 16px padding, square.
- **Primary:** Print Ink fill, Paper text; hover fills Signal Red. Used once per view for the main action ("Read the case studies", "Download CV").
- **Secondary:** 1.5px ink outline on paper; hover inverts to ink fill and paper text.
- **Copy email:** A smaller secondary (0.8125rem, 4px by 10px) that swaps its label to a confirmation for 1.6s via a polite live region, falling back to `mailto:`.
- **Focus:** All interactive elements take a 2px Signal Red outline offset 3px.

### Navigation
A datasheet header band: the part mark at the start, descriptor and revision at the end in condensed Muted Grey, closed by a 3px ink rule; then a one-line condensed nav (0.875rem, 500) closed by a 1px ink rule. Nav links are underline-on-hover only. Quick reference and the language switch sit at the far end.

### Spec Tables
Full-width, collapsed borders, 0.9375rem. Heads use the table-head style over a 1px ink rule; rows are separated by hairlines; values in mono with tabular numerals and no wrapping. Row-header tables (case-study meta: role, period, stack, URL) use `th[scope=row]` labels in the table-head style. Linked rows turn their title Signal Red on row hover and nudge the arrow 2px in the reading direction.

### Pin Configuration (signature)
An SVG chip body labelled with the part number in the condensed face, with pins on both sides. Each pin is an anchor: mono label, small mono pin number, and a trace. Traces draw in once on load (600ms, cubic-bezier(0.16, 1, 0.3, 1), staggered 60ms per pin from 120ms); hover or focus lights the trace and label Signal Red and thickens the trace to 2.5px; focus also underlines the label. A note marker (*) is explained in the caption. Framed in a 1px ink figure with a hairline-ruled caption.

### Typical Application Schematic (signature)
Per case study, a block diagram inside a 1px ink figure titled "Figure · AN-0x". Nodes are paper rectangles with a condensed title and a mono sublabel; arrows carry short mono labels. Exactly one node is hot (Signal Wash fill, 2px Signal Red stroke, red title): the part of the system the case study is about.

### Status Line
A mono line (0.75rem, Secondary Ink) fed by `/api/status`: relative deploy time, short commit sha linked to the repo, serving region. It shows a loading label first, announces politely, and degrades to a "local" label without a sha. It sits between rules under the homepage actions and at the foot of every page.

### Motion
**The One Moment Rule.** The site has one authored motion moment: pin traces draw once on load, and hovering or focusing a pin lights its trace red. Everything else is a plain color transition on hover. Under `prefers-reduced-motion: reduce`, traces render fully drawn and smooth scrolling is off.

## Do's and Don'ts
### Do:
- **Do** reserve Signal Red (#c4122f) for the AM-27 mark, hover/focus/selected states, and one hot node per schematic.
- **Do** set values, codes, dates and the status line in Red Hat Mono with tabular numerals, and everything else in Archivo.
- **Do** use the condensed width axis (`wdth` 78 to 80) for titles, section heads, table heads, nav and buttons, and regular width (`wdth` 100) for prose.
- **Do** separate content with rules: 3px ink for the sheet's top and bottom, 1.5px under section heads, 1px hairline (#d9d7d0) between rows.
- **Do** stack multi-column tables into rows below 640px.
- **Do** write layout with logical properties and switch off the condensed axis and uppercase tracking for Arabic.
- **Do** make every pin, row title and diagram link a real link with a visible red focus state.
- **Do** honor `prefers-reduced-motion` by showing the end state with no animation.

### Don't:
- **Don't** use a dark theme, cyan-on-black, terminal chrome or fake telemetry.
- **Don't** build hero-plus-card grids, skill-percentage bars or modals.
- **Don't** add shadows, rounded corners or tinted panels.
- **Don't** set prose labels, headings or buttons in mono.
- **Don't** put red on more than one schematic node, or use red decoratively at rest.
- **Don't** let tables scroll sideways on phones.
- **Don't** add a second motion moment; hover color changes are the only other movement.
- **Don't** print an invented number in a ratings or spec table; illustrative values are labelled.

<!-- UNDECIDED: The "Absolute maximum ratings" content (src/content/en.ts, ar.ts) is a placeholder pending Amr's confirmation of real limits. The table component and its style are settled; its rows are not. -->
