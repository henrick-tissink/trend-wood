---
name: Trend Wood
description: Solid-wood joinery from a Transylvanian-rooted workshop, shown like work in a quiet gallery.
colors:
  cream: "#FDFBF7"
  charcoal: "#1C1C1C"
  stone: "#6B6B6B"
  forest: "#2D4739"
  moss: "#4A6741"
  border: "#E8E4DF"
  hover: "#F5F3EE"
typography:
  hero:
    fontFamily: "Playfair Display, serif"
    fontSize: "clamp(48px, 8vw, 96px)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  display:
    fontFamily: "Playfair Display, serif"
    fontSize: "clamp(36px, 5vw, 64px)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Playfair Display, serif"
    fontSize: "clamp(28px, 4vw, 48px)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Playfair Display, serif"
    fontSize: "clamp(22px, 2.5vw, 32px)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title-sm:
    fontFamily: "Playfair Display, serif"
    fontSize: "clamp(18px, 2vw, 24px)"
    fontWeight: 500
    lineHeight: 1.3
  quote:
    fontFamily: "Playfair Display, serif"
    fontSize: "clamp(24px, 3.5vw, 40px)"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body-lg:
    fontFamily: "Source Sans 3, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.7
  body:
    fontFamily: "Source Sans 3, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Source Sans 3, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.5
rounded:
  none: "0px"
  full: "9999px"
spacing:
  gutter-mobile: "24px"
  gutter-tablet: "48px"
  gutter-desktop: "64px"
  section-sm: "96px"
  section: "128px"
  section-lg: "160px"
  section-xl: "192px"
  content-max: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.cream}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.moss}"
  button-primary-large:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.cream}"
    rounded: "{rounded.none}"
    padding: "16px 32px"
    typography: "{typography.body-lg}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
  button-secondary-hover:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.cream}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
  button-ghost-hover:
    backgroundColor: "{colors.hover}"
  button-light:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
  button-outline-light:
    backgroundColor: "transparent"
    textColor: "{colors.cream}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
  button-outline-light-hover:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.charcoal}"
  input:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.none}"
    padding: "12px 16px"
  project-card:
    backgroundColor: "{colors.border}"
    rounded: "{rounded.none}"
---

# Design System: Trend Wood

## Overview

**Creative North Star: "The Joiner's Gallery"**

Trend Wood's site is a quiet, well-lit showroom. The finished wood is what's on show: a staircase, an oak table, a restored house. The interface is the gallery around it: cream walls, charcoal text, one deep forest green, and generous space between rooms. Photography fills whole viewports and the chrome steps back. Nothing competes with the grain.

The system is precise and unhurried. Edges are square and flat, the way well-made joints meet. Headlines are large, confident Playfair Display. Body text is plain, readable Source Sans. Motion is slow and decelerating: content rises into place, photos drift (the hero's Ken Burns) or lean in on hover. Sections are very far apart (128–192px), so each one reads as its own room.

**Key Characteristics:**
- Warm cream and charcoal neutrals with a single forest-green accent
- High-contrast serif display over a quiet humanist sans
- Square corners everywhere; circles only for icon rings and small marks
- Flat surfaces; depth comes from photography, dark overlays and tonal section bands
- Photography at full bleed or edge to edge; captions appear only on hover
- One easing curve (`cubic-bezier(0.16, 1, 0.3, 1)`), with long durations

## Colors

A warm, near-monochrome gallery palette, broken by one deep conifer green.

### Primary
- **Carpathian Forest** (forest): the brand accent. Primary buttons, the focus ring, text selection, the nav underline, hover text on links and project titles, and the contact-form success panel (at 10% fill with a 20% border). Also the background of the OG and Twitter images.
- **Carpathian Moss** (moss): the hover and active state of Carpathian Forest buttons, and nothing else. It is a state colour, not a second accent.

### Neutral
- **Gallery Cream** (cream): the page background, text on dark bands and photos, and the field background in forms. It is warm, never pure white.
- **Charcoal** (charcoal): body and heading text on light surfaces. It is also the background of the dark bands (testimonial, portfolio call to action, footer, mobile menu), and the base of the photo overlays (30–80% opacity).
- **Stone** (stone): secondary text such as subtitles, captions, metadata and supporting paragraphs.
- **Linen** (hover): the alternate light section band (Recent Work, page heroes) and the ghost-button hover. It gives tonal separation without lines.
- **Sawdust** (border): hairline borders on inputs, and the placeholder background behind images while they load.

### Named Rules
**The Single Accent Rule.** Carpathian Forest is the only accent colour. Moss exists only as its pressed or hovered state. Don't add a second accent hue; separate things with cream, Linen and charcoal bands instead.

**The Warm Neutral Rule.** Light surfaces are Gallery Cream or Linen, never `#FFFFFF`. The one exception: the light button brightens to white on hover.

Form errors currently use Tailwind's default red (`red-500`, `red-50`, `red-200`). This is not a brand token. Treat it as functional, and keep it confined to validation.

## Typography

**Display Font:** Playfair Display (fallback: serif), loaded at weights 400–700 with latin-ext for Romanian diacritics
**Body Font:** Source Sans 3 (fallback: sans-serif), loaded at weights 400–700 with latin-ext

**Character:** A sharp, high-contrast transitional serif carries the voice: confident, a little classical, like a carved nameplate. Source Sans stays out of its way, warm and plain.

### Hierarchy
- **Hero** (600, clamp 48–96px, 1.05, −0.02em): the home-hero headline only, in cream over photography, with balanced wrap.
- **Display** (500, clamp 36–64px, 1.1, −0.02em): page titles and the main section headings ("Recent Work", "Our Story"). Also the link size in the mobile menu.
- **Headline** (500, clamp 28–48px, 1.15): secondary section headings.
- **Title** (500, clamp 22–32px, 1.2): project-card titles and value-card headings.
- **Title-sm** (500, clamp 18–24px, 1.3): footer column headings and small display labels.
- **Quote** (400, clamp 24–40px, 1.3): blockquotes and testimonials in Playfair, wrapped in „ " quotation marks, with balanced wrap.
- **Body-lg** (400, 19px, 1.7): hero and section lead paragraphs, at most about 36rem wide (`max-w-xl` / `max-w-2xl`).
- **Body** (400, 17px, 1.7): running text, nav links and buttons. Measure up to 65ch.
- **Label** (500, 14px, 1.5): form labels, card eyebrows (wood type) and metadata.

### Named Rules
**The Serif Speaks Rule.** Every heading (h1–h6) is Playfair at weight 500 or above, which the global stylesheet enforces. Source Sans never sets a headline, and Playfair never sets running body copy.

**The Diacritics Rule.** Romanian (ă, â, î, ș, ț) and German (ä, ö, ü, ß) must render in the brand fonts. Any new font must ship latin-ext.

## Layout

- **Container:** centred, with a maximum width of 1200px. Side gutters are 24px on mobile, 48px from 768px and 64px from 1024px.
- **Vertical rhythm:** sections are deliberately far apart. Heroes and hero-adjacent bands use 128–160px. Main sections use 160px on mobile and 192px from `md`. Section headings sit 64–80px above their content.
- **Section banding:** pages alternate full-width bands of Gallery Cream, Linen and Charcoal, and each band is one idea. Bands are separated by colour change, never by divider lines.
- **Grids:** the portfolio uses 1, then 2, then 3 columns with tight 16–24px gaps, so photos read as a wall. The portfolio index is 2 columns with 32–40px gaps. The footer uses a 12-column grid (logo 4–5 columns, nav 2–3, contact 3–4).
- **Hero:** full viewport height (`h-screen`). A full-bleed photograph drifts slowly behind a charcoal gradient (30% fading to 70%). The large logo, the headline, the lead paragraph and one primary call to action are all centred, with a pulsing arrow near the bottom.
- **Fixed header:** 80px tall at rest (112px from `md`), shrinking to 64/80px after 50px of scroll. Pages without a photo hero offset the main content by 80–96px.
- **Breakpoints:** the Tailwind defaults (sm 640, md 768, lg 1024, xl 1280). The main layout shift happens at `md`.

## Elevation & Depth

The system is flat. There are no shadows on cards, buttons or inputs. Depth comes from the photography itself, from charcoal gradient overlays that darken towards the text, and from switching between light and dark bands. The one exception is the sticky header: once scrolled, it becomes 95% cream with `backdrop-blur-md` and a faint `shadow-sm`, so it lifts off the content beneath.

### Named Rules
**The Flat Joinery Rule.** Surfaces meet flush. Don't add drop shadows to cards, panels or buttons. When something needs to stand forward, darken what's behind it (an overlay or a charcoal band) instead of raising it.

## Shapes

Square corners throughout (0px), on buttons, inputs, image tiles, panels and the success message. Joints are meant to look cut, not moulded. Circles appear only in small, deliberate places: the "view project" ring on portfolio hover (80px, 1px cream at 50%), the hamburger bars, and other icon details. Borders are 1px hairlines, in Sawdust on light surfaces and charcoal or cream on outline buttons. Image tiles are 4:3 on the home grid, and the portfolio index alternates between portrait and landscape crops.

## Components

Precise and unhurried: square, flat and exact, with slow decelerating feedback.

### Buttons
- **Shape:** square (0px). Source Sans 500 at body size, inline-flex and centred.
- **Primary:** Carpathian Forest fill with cream text, padded 12px × 24px. The large size (16px × 32px at 19px) is used for hero calls to action.
- **Hover / Focus:** the fill shifts to Moss over 600ms on the smooth curve. Focus shows a 2px forest ring offset by 2px. Disabled buttons drop to 50% opacity.
- **Secondary:** transparent with a 1px charcoal border and charcoal text, which inverts to a charcoal fill with cream text on hover. Used for "View all" on light bands.
- **Ghost:** transparent charcoal text that gains a Linen fill on hover.
- **Light / Outline-light:** for dark bands and photos. Light is a cream fill that brightens to white on hover. Outline-light is a 1px cream border that fills cream with charcoal text on hover.

### Cards / Containers (project tiles)
- **Corner Style:** square (0px), with overflow hidden.
- **Background:** Sawdust shows while the photo loads.
- **Behaviour:** the photo scales to 1.05 over 800ms. A charcoal gradient (80% at the bottom fading to transparent) fades in over 600ms, and the caption (wood type as a label at 70% cream, title in Playfair) rises 16px into view. On the home grid the caption appears only on hover. On the portfolio index the title also sits below the image, in charcoal, and turns forest on hover.
- **Shadow / Border:** none.

### Inputs / Fields
- **Style:** a Gallery Cream fill with a 1px Sawdust border, square, padded 12px × 16px, with charcoal text. Placeholders are Stone at 50%. Labels sit above in label style.
- **Focus:** the border goes transparent and a 2px forest ring appears.
- **Error:** a red-500 border with a red-500 message in small text below. The form-level error is a red-50 panel.
- **Success:** a Carpathian Forest panel at 10% fill with a 20% forest border, a title-sized forest heading and a Stone message.

### Navigation
- **Desktop:** Source Sans body-size links with 32–40px gaps. Over the photo hero they are 90% cream turning full cream; elsewhere they are charcoal turning forest. A 1px underline grows from the left to full width over 600ms. The language switcher sits at the right end.
- **Logo:** the light logo artwork, inverted to dark once the header turns solid. It shrinks when you scroll.
- **Mobile:** three 1.5px hamburger bars morph into an X. A full-screen charcoal overlay fades in with Display-size Playfair links, staggered 80ms apart, and both phone numbers with names sit at the bottom.

### Quote band (signature)
A full-width band (cream for the brand line, charcoal for the testimonial) with a centred Quote-style blockquote in „ " marks, at most 4xl wide. A Stone or 50%-cream attribution sits below. On the charcoal band, an oversized quotation glyph sits at 5% cream in the top-left corner.

### Footer
A charcoal band with a light logo, a description at 60% cream, and Title-sm Playfair column headings. Links are 60% cream turning full cream, with 16px icons for phone, email and WhatsApp.

## Do's and Don'ts

### Do:
- **Do** let photographs lead. Use full-bleed or edge-to-edge tiles and keep captions out of the way until hover.
- **Do** keep every corner square (0px) on buttons, inputs, tiles and panels.
- **Do** separate sections by switching bands (Gallery Cream, Linen, Charcoal) with 128–192px of vertical space.
- **Do** animate with the smooth curve `cubic-bezier(0.16, 1, 0.3, 1)` over 400–800ms (micro feedback 200ms, hero and background 1200ms). Fade up from 20–30px, stagger at 80ms, and respect `prefers-reduced-motion`.
- **Do** use Carpathian Forest for the one primary action in a view and for focus.
- **Do** set headlines in Playfair 500–600 with balanced wrap, and keep lead paragraphs at 19px in Stone or 80% cream.

### Don't:
- **Don't** add drop shadows to cards, buttons or panels (The Flat Joinery Rule).
- **Don't** introduce a second accent hue or use pure white page backgrounds.
- **Don't** round corners on rectangular elements. Circles are for icon rings only.
- **Don't** use fast, springy or bouncy motion on content. The site never hurries.
- **Don't** separate sections with divider lines.
- **Don't** ship type that lacks latin-ext glyphs for Romanian and German.
