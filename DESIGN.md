---
name: ToolMaster
description: Developer tools in the vignaraj.dev wayfinding system. Black ground, one sign colour, white type.
colors:
  ground: "#0A0A0A"
  turquoise: "#00767A"
  turquoise-text: "#2DC6CA"
  white: "#FFFFFF"
  soft: "#C4C4C4"
  well: "#171717"
  quiet-fill: "#212121"
  rule: "#333333"
  field-edge: "#6B6B6B"
  danger: "#BD2828"
  danger-text: "#ED6363"
typography:
  headline:
    fontFamily: "Overpass, sans-serif"
    fontSize: "34px"
    fontWeight: 800
    lineHeight: 1.1
  headline-narrow:
    fontFamily: "Overpass, sans-serif"
    fontSize: "27px"
    fontWeight: 800
    lineHeight: 1.1
  title:
    fontFamily: "Overpass, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
  body:
    fontFamily: "Overpass, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Overpass, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
rounded:
  none: "0px"
spacing:
  xs: "4px"
  sm: "12px"
  md: "16px"
  lg: "24px"
components:
  button-primary:
    backgroundColor: "{colors.turquoise}"
    textColor: "{colors.white}"
    rounded: "{rounded.none}"
    height: "40px"
    padding: "8px 16px"
  button-primary-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ground}"
  button-secondary:
    backgroundColor: "{colors.quiet-fill}"
    textColor: "{colors.white}"
  button-outline:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.white}"
  nav-item-active:
    backgroundColor: "{colors.turquoise}"
    textColor: "{colors.white}"
  section-sign:
    backgroundColor: "{colors.turquoise}"
    textColor: "{colors.white}"
    size: "48px"
  card:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.white}"
    rounded: "{rounded.none}"
    padding: "24px"
---

# Design System: ToolMaster

## Overview

**Creative North Star: "Another destination on the same directory."**

ToolMaster is one more stop in the vignaraj.dev wayfinding system: a black ground, one turquoise sign colour, white Overpass lettering, square corners and flat surfaces. It is a working tool, so the signs mark where you are and what you can press, and everything else stays quiet.

**Key Characteristics:**
- Dark only.
- Turquoise plates mean "you are here" or "press this".
- Square, flat, ruled. No shadows, gradients or glows.
- Colours a person picks (QR codes, swatches, palettes) are their content and are shown exactly.

## Colors

One accent on black, with greys for structure.

### Primary
- **Sign turquoise** (turquoise): plates behind white print. Primary buttons, the active navigation item, section signs, the logo tile, the rule under each tool name.
- **Turquoise lettering** (turquoise-text): turquoise type and icons on the black ground, where the plate colour would be too dark to read.

### Neutral
- **Ground** (ground): page, header, drawer and cards.
- **White** (white): headings, body text, focus ring.
- **Soft** (soft): descriptions, help text, placeholders.
- **Well** (well): output areas and tab tracks.
- **Quiet fill** (quiet-fill): secondary buttons.
- **Rule** (rule): card and section borders.
- **Field edge** (field-edge): borders of anything you type into or select, kept at 3:1 against the ground.

### State
- **Danger** (danger) fills destructive buttons; **danger text** (danger-text) is the same meaning as lettering on black.

### Named Rules
**The Two Turquoises Rule.** Fills use sign turquoise with white print; type on black uses turquoise lettering.

**The User Colour Rule.** Never restyle a colour the person chose or generated.

## Typography

**Font:** Overpass (bundled, SIL OFL), with sans-serif. Figures are tabular.

### Hierarchy
- **Headline** (800, 27px, 34px from 640px up, 1.1): the tool name beside its section sign.
- **Title** (800, 1.5rem): card headings.
- **Body** (400, 1rem): text. Descriptions use soft.
- **Label** (700, 0.875rem): buttons, navigation, field labels.

Monospace is kept for converted, encoded and generated output.

## Layout

A header over one scrolling column, centred and capped at 80rem. The section sign opens every tool, then the input, then results. Page padding is 12px, 16px from 640px, 24px from 768px. The seven tools sit in the header from 1280px; below that they move into a left drawer 18rem wide.

## Elevation & Depth

Flat. No shadows. Layers are separated by 1px rules and by the well and quiet-fill greys; dialogs sit over a dimmed page. Focus rings are drawn with box-shadow and are the one exception.

## Shapes

Square corners everywhere. Only naturally round controls (radio buttons, slider thumbs, switches) stay round. The one heavy line is the 3px turquoise rule under the section sign.

## Components

### Buttons
- **Shape:** square, bold label, 40px high (36px small, 44px large).
- **Primary:** turquoise plate; turns white with black print on hover.
- **Secondary / Outline:** quiet fill, or a field-edge border; both turn white on hover.
- **Ghost:** bare; turns turquoise on hover.

### Cards
Ground colour, 1px rule, square, 24px padding.

### Fields
Ground colour, field-edge border, white 2px focus ring.

### Navigation
The active tool is a turquoise plate, in the header and the drawer alike. Category headings in the drawer use turquoise lettering.

### Section sign (signature)
A 48px turquoise square holding the tool's pictogram, the tool name beside it, a one-line description and the 3px rule.

## Do's and Don'ts

### Do:
- **Do** open every new tool with the section sign, using the same icon as its navigation entry.
- **Do** keep state colours for state (error, warning).
- **Do** use drawn icons from lucide-react.

### Don't:
- **Don't** add a light theme without a product decision.
- **Don't** round corners, add shadows, gradients or glows.
- **Don't** set paragraphs in turquoise.
- **Don't** use text characters as icons.
