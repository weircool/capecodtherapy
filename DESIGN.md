---
name: Cape Cod Family Therapy
description: Cape shore and family snapshots in one picture.
colors:
  coral: "#c9402c"
  coral-deep: "#a93221"
  ink: "#0c3a3f"
  dune: "#184537"
  foam: "#f4f5ee"
  tide: "#9cc9c6"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Source Serif 4, serif"
    fontSize: "clamp(2.75rem, 4.9vw, 4.5rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Source Serif 4, serif"
    fontSize: "clamp(2rem, 3.6vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Source Serif 4, serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.333
  quote:
    fontFamily: "Source Serif 4, serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.625
  subhead:
    fontFamily: "Figtree, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.375
  lead:
    fontFamily: "Figtree, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.4
  body:
    fontFamily: "Figtree, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Figtree, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.6
  small:
    fontFamily: "Figtree, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  none: "0px"
  field: "12px"
  image: "16px"
  band: "32px"
  full: "9999px"
spacing:
  gutter: "24px"
  gutter-wide: "40px"
  grid-gap: "48px"
  section: "80px"
  section-wide: "112px"
components:
  button-primary:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "16px 40px"
  button-primary-hover:
    backgroundColor: "{colors.coral-deep}"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.field}"
    padding: "12px 16px"
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
  snapshot-print:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.none}"
    padding: "12px"
  portrait:
    rounded: "{rounded.image}"
  service-marker:
    textColor: "{colors.white}"
    rounded: "{rounded.full}"
    size: "76px"
---

# Design System: Cape Cod Family Therapy

## Overview

**Creative North Star: "The Dune Snapshot"**

The system puts the Cape shore and family snapshots into one picture: what grows together on the dune. A sunset dune photograph, painted beach plum, rose hips and beach grass, a sea-white tide band with a pale tide line, deep dune green, a coral action color, deep teal serif headlines and a rounded sans body.

The page is warm and roomy. Large serif headings carry the voice, plain sans carries the reading, and full-width color fields change the ground from one section to the next. Photographs of families appear as loose prints set down at a slight angle. The shore appears at the edges and in the shape of the tide band.

**Key Characteristics:**
- Warm sea-white ground with deep teal ink, broken by dune-green fields.
- One action color, coral, on pill-shaped buttons.
- Bold serif headings over a rounded sans body.
- White-bordered snapshot prints, tilted, casting one soft shadow.
- Painted shore plants as edge decoration and a curved tide line as divider.

## Colors

A shore palette: sea-white and pale tide, two deep blue-greens, and coral for action.

### Primary
- **Beach Plum Coral** (coral): button fill, focus outline, text caret, and one of the four service markers.
- **Deep Coral** (coral-deep): button hover.

### Secondary
- **Dune Green** (dune): full-width fields for the mission section and footer, with sea-white text, and the lower edge of the tide band.

### Tertiary
- **Tide** (tide): the tide line, hairline dividers, text selection, and at 30% opacity the wash behind the contact section.

### Neutral
- **Deep Teal Ink** (ink): all text on light grounds, and at 60% opacity the field border.
- **Sea White** (foam): page ground, the tide band, marker rings, text on dune green, and the translucent scrim that keeps hero copy readable over the photograph.
- **White** (white): snapshot borders, form fields, button text, and the one plain white section.

### Named Rules
**The Coral Acts Rule.** Coral is the only button fill. It also colors focus, caret and one service marker, and it appears in the painted flowers. It is not used for running text or section grounds.

**The Changing Ground Rule.** Neighboring sections are separated by a change of ground (sea white, dune green, white, tide wash), not by boxes or shadows.

## Typography

**Display Font:** Source Serif 4 (with serif)
**Body Font:** Figtree (with sans-serif)

**Character:** A sturdy bold serif in deep teal against a round, open sans. Headings are balanced across lines and set tight.

### Hierarchy
- **Display** (700, `clamp(2.75rem, 4.9vw, 4.5rem)`, 0.98, -0.02em): the hero headline.
- **Headline** (700, `clamp(2rem, 3.6vw, 3.25rem)`, 1.08, -0.015em): section headings.
- **Title** (700, 1.5rem): biography subheads and the terms in the reasons list. The practice name in the header is the same serif bold, 1.5rem rising to 2.4rem.
- **Quote** (400, 1.25rem, 1.625): testimonials, in the serif.
- **Subhead** (600, 1.25rem rising to 1.75rem): the line under the hero headline.
- **Lead** (400, 1.25rem): the opening paragraph of the mission section.
- **Body** (400, 1.125rem, 1.6): running text, held to roughly 46 to 62ch.
- **Label** (600, 1.125rem): navigation, buttons, attributions, contact links.
- **Small** (400, 1rem): service descriptions and the note under the form.

### Named Rules
**The Serif Speaks Rule.** The serif is for the practice name, headings, list terms and quotes. Navigation, buttons, forms and body copy are Figtree, as are the four service names, which are headings set small in bold sans.

## Layout

Content sits in a centered column 72rem wide with 24px gutters, 40px from 768px up. The header and hero are wider (1440px) and inset by 6% and 10% on wide screens.

Sections take 80px of vertical padding, 112px from 768px; the mission field takes 64px and 96px. Two-column sections use a 48px gap and uneven tracks (1.1 to 1, 1 to 1.4, 1.3 to 1, 1 to 1.3). Testimonials run three across with a 40px gap. All of these stack to one column below 768px; the name fields of the form sit side by side from 640px.

The hero is 620px tall on small screens and `clamp(540px, 40vw, 680px)` from 768px. The services band overlaps its lower edge. Below 768px the band is a two by two grid on a sea-white panel topped by a tide curve; from 768px it is four across along the curved tide line, each marker at its own height.

## Elevation & Depth

The page is flat. Depth comes from layering: the photograph, the scrim over it, the painted plants in front, and the tide band overlapping the hero. The one shadow belongs to the snapshot prints.

### Shadow Vocabulary
- **Print on the table** (`box-shadow: 0 18px 30px -12px rgba(0,0,0,0.45)`): snapshot prints only.

### Named Rules
**The Only Prints Lift Rule.** Buttons, fields, lists and sections carry no shadow.

## Shapes

Actions and service markers are fully round. Form fields have gently rounded corners (12px), the portrait slightly softer ones (16px), and snapshot prints are square-cornered with a white border, rotated between 3 and 6 degrees. The mobile services panel rounds its top corners (32px). The tide band is a drawn, irregular wave with a 4px tide line that stays the same weight as it stretches.

## Components

### Buttons
Round and solid.
- **Shape:** full pill.
- **Primary:** coral fill, white semibold text, 16px by 40px padding. The hero button is the same fill at 1.25rem with 14px vertical padding.
- **Hover / Focus:** fill deepens to coral-deep over a short color transition; focus draws a 3px coral outline offset 3px.

### Inputs / Fields
- **Style:** white fill, thin translucent ink border, 12px corners, 12px by 16px padding, label above in body type.
- **Focus:** the shared coral outline; coral caret.

### Navigation
Three semibold ink links in a row over the sky, underlined on hover with an 8px offset. The header is not sticky and wraps under the practice name on narrow screens.

### Snapshot Prints
A 5:4 photograph in a white border (8px, 12px from 768px) with the print shadow, tilted. Used as an overlapping pair on dune green and singly on white.

### Services Band
The signature component. Four centered columns, each a 76px round marker with a 6px sea-white ring and a white line icon (1.6 stroke, rounded ends), then the name and one line. Marker fills are ink, coral, sea green (#3f7a6c) and sea teal (#3d7f86).

### Lists and Quotes
The reasons list is a definition list between tide hairlines: serif term on the left, description on the right, wrapping when narrow. Testimonials are unboxed serif quotes with a semibold first name below.

### Shore Art
Painted beach plum, rose and beach grass cutouts anchor the lower corners of the hero and the mission section. They have empty alt text, ignore the pointer, and one grass painting is mirrored to make a pair.

## Do's and Don'ts

### Do:
- **Do** put deep teal ink on sea white, white and tide wash, and sea white on dune green.
- **Do** keep a sea-white scrim between hero copy and the photograph.
- **Do** keep shore art at outer edges, decorative and clear of copy.
- **Do** separate list items and quotes with hairlines or space.
- **Do** honor reduced motion; smooth scrolling turns off with it.

### Don't:
- **Don't** fill a button with any color but coral.
- **Don't** set buttons, navigation or form text in the serif.
- **Don't** add shadows to anything but snapshot prints.
