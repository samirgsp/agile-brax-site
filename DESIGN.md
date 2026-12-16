---
name: Agile Brax
description: The planning board as the page. Concrete-grey daylight by default, a graphite control room at night; signal blue for the one action, vermilion for the order at risk.
colors:
  ground: "#eef0ed"
  surface: "#ffffff"
  surface-2: "#e2e5e1"
  ink: "#14181e"
  muted: "#4b535d"
  line: "#c4c9cf"
  accent: "#1c4ed0"
  accent-ink: "#ffffff"
  risk: "#b8371b"
  ontime: "#d3e0fb"
  band-bg: "#14181e"
  band-ink: "#eef0f2"
  band-muted: "#b3bbc4"
  band-accent: "#9ab8ff"
  dark-ground: "#0e1116"
  dark-surface: "#161b22"
  dark-ink: "#e9ecf0"
  dark-muted: "#aab2bd"
  dark-accent: "#9ab8ff"
  dark-risk: "#ff8a6b"
  dark-ontime: "#1e3462"
typography:
  display:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontWeight: 800
    letterSpacing: "-0.005em"
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontWeight: 400
    lineHeight: 1.6
  data:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontWeight: 500
rounded:
  base: "6px"
  frame: "8px"
motion:
  reveal: "420ms cubic-bezier(0.2, 0.7, 0.2, 1), section enters once, opacity and translate only"
  bars: "420ms to 480ms, the order moves from its slot at risk to the new slot; one pass on load"
  state: "180ms transform on buttons; 220ms underline scale on nav links"
  rule: "Transform and opacity only, 150 to 500 ms. Under prefers-reduced-motion every animation is removed and the final state is shown."
---

# Agile Brax design

## Thesis
The page is a planning board. The first screen is the week's schedule, not a stock photo: five lines, five days, numbered orders. The one order at risk moves to a slot that holds its delivery, and the page says so in the same frame.

## Scene
A planner at a plant office in daylight, checking the week before the shift; and the same planner at night, on a control-room screen. Light is a concrete-grey floor under strip light (default). Dark is graphite under a screen, for the late reader. The theme follows the system until the visitor chooses, then the choice is kept.

## Palette
Restrained colour with one accent and one alarm. Neutrals are tinted toward the cool grey of concrete and graphite; the accent is signal blue, the action colour; vermilion is used only for risk.

- Light: ground `#eef0ed`, surface `#ffffff`, ink `#14181e`, muted `#4b535d` (7:1 on ground), accent `#1c4ed0` (button text white, 7:1), risk `#b8371b`, on-time tint `#d3e0fb`.
- Dark: ground `#0e1116`, surface `#161b22`, ink `#e9ecf0`, muted `#aab2bd`, accent `#9ab8ff` (button text `#0b1430`), risk `#ff8a6b`, on-time tint `#1e3462`.
- Bands (the result, the schedule spec, the closing): their own full set, `--band-*`, so their text never depends on the page theme. Light band is ink `#14181e` with `#eef0f2` text; dark band is `#1a2029`.

Why not green and gold: the previous identity had a green ground and a gold accent with the one risk colour inside it, which made the risk colour and the brand colour the same hue. Blue and vermilion keep the alarm distinct from the brand, and the schedule still reads at a glance.

## Type
- Display: Big Shoulders Display 800, condensed, for the headline, the section titles and the big tab names. Chosen because the planning board has condensed labels; it keeps headlines tall enough to read as a board header.
- Body: Manrope 400 to 800, 17 px on desktop, 1.6 line height, measure about 60 characters.
- Data: JetBrains Mono 500 only for order numbers, week labels and metrics.
Type scale steps by size and weight, not colour alone.

## Layout
- Hero: headline left, lede and actions right, the Gantt board full width beneath. The board is the hero image.
- Result: a dark band with one large statement, the four-word chain (order, cost, margin, profit) and three links.
- Services: three rows, not a card grid. Each row is a working view: alerts, a sequence checklist, a data flow.
- Scheduling: a dark band with one order in two states, a specification list and an inspector.
- Products: a list of four tools beside one framed screen; keyboard tablist with arrow keys.
- Integration: a triangle diagram and a four-step progress rail.
- Method: four steps and a project checklist.
- Close: a dark band with the contact statement.

Rhythm: ground, band, ground, band, ground, ground, ground, band. More space above a heading than below it; sections start at 5 to 9.5 rem.

## Shape
Buttons 6 px radius, frames 8 px, pills for nothing. Borders carry the structure; shadows only lift the board and the product frame, with an offset and soft blur. No gradient text, no glass, no decorative icon tiles.

## Motion
Once, on load, the board's bars fade in left to right (45 ms stagger); the order at risk is replaced by its new slot with a scale from the left edge. Sections fade up 14 px once on entering the viewport. Product screens and tab panels fade. Buttons lift 2 px on hover. No loops. Reduced motion removes every movement and shows the final state.

## Accessibility
Every visible text pair was measured in both themes, at 1440 px and 390 px, with the OS set light and dark and the toggle both ways: no pair below 4.5:1 (3:1 for large text). Focus is a 3 px outline in the accent. The board is a labelled image; its visual labels are hidden from assistive tech and the full meaning is in the figure label.

## Anti-references
The previous cream-and-Archivo page; the green-and-gold forest identity; generic consultancy card grids with stock icons.
