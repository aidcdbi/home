# AIDC Design System

## Tokens

Primary tokens are in `src/app/globals.css`.

- DBI Navy: `#284382`
- Light grey: `#EAEAEA`
- Alto grey: `#DCDCDC`
- DBI Red accent: `#F50103`
- Navy tint values marked "derived, not from DBI source" are implementation derivatives.

## Typography

DM Sans is loaded with `next/font` for a softer, readable interface. Roboto Mono is reserved for technical tags and metric labels.

## Component inventory

Header, mobile drawer, search dialog, action prompt, hero, feature tiles, project cards, stats strip, news cards, partner strip, CTA band, footer, page heading, breadcrumb and forms. Buttons use primary, dark-banner outline, light-background secondary and white-banner variants with shared sizing and responsive CTA widths.

Motion is intentionally restrained: the hero has a slow ambient glow, content groups reveal as they enter the viewport, and cards/buttons use brief hover feedback. All motion is disabled or softened for `prefers-reduced-motion`.

## DBI pattern mapping

- Header and action prompt map to the institutional header.
- Navy hero and cards retain DBI banner/card patterns.
- Three-up cards reuse the campus-style card structure.
- iRIDE and footer patterns are mapped to AIDC content.
- Grey partner/standards band uses the testimonial-band visual weight.
