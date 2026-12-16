---
name: Agile Brax
description: A production floor at the end of the shift. Deep forest ground, gold for the order that needs attention, green for what is on time.
colors:
  forest: "#0d3324"
  forest-2: "#15432f"
  green: "#1d6b43"
  green-2: "#14502f"
  gold: "#f2b233"
  gold-2: "#fbdc8a"
  gold-ink: "#3a2800"
  sheet: "#f6f3e4"
  sheet-2: "#e4ecd8"
  ink: "#0d2a1e"
  soft: "#3e5a4c"
  line: "#b7c8b5"
  line-strong: "#6f8a78"
  ok-bg: "#d2eadb"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontWeight: 700
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontWeight: 400
    lineHeight: 1.55
  data:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontWeight: 500
rounded:
  base: "8px"
  pill: "999px"
motion:
  enter: "420ms cubic-bezier(0.16, 1, 0.3, 1)"
  state: "200ms cubic-bezier(0.16, 1, 0.3, 1)"
  rule: "Only transform and opacity. Never an infinite loop on text. prefers-reduced-motion keeps colour and opacity changes and removes movement."
---

# Agile Brax design

Thesis: the planning board is the brand. Green is the schedule that is holding; gold marks the order at risk. Gold leads with the one signal a plant manager scans for.

Palette: forest and green carry the ground and the structure; gold is the single accent and the only colour for risk, the primary CTA on dark, and the wordmark's X. Sheet is the light ground. Ink on sheet is forest-tinted, never grey.

Type: Barlow Condensed 700 for headlines (tight, industrial); Barlow for body; IBM Plex Mono only for order numbers and schedule data.

Shape: 8px radius on cards and buttons, pill for chips. Shadows carry an offset and soft blur.

Motion: one entrance for the hero board (rise and fade, 420 ms), 200 ms state changes on buttons and links, a gold focus ring. Nothing loops on text. Reduced motion removes all translation.

Anti-reference: the previous cream-and-Archivo page.
