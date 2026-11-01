# For the road

Reference for the footer gift on every page of earlyattoh.framer.ai. Written
2026-11-01 from the live Framer code, the visitor card brief and the Sept to
Oct build sessions. The code is the source of truth. If this file and the code
disagree, the code wins and this file needs updating.

## What it is

Nobody leaves a Nigerian house empty-handed, so every page ends with one small
thing to take away. The section offers four gifts, one at a time, with an
"another" button that moves to the next:

| Gift | What the visitor gets |
|---|---|
| A visitor card | A personal card, tilts toward the pointer with a foil sheen, saveable as an image |
| A wallpaper | The dithered "ea" mark on a soft field, desktop (2880x1800) or phone (1290x2796), light or dark |
| A recipe | A recipe card saved as an image |
| A note | A short note |

All four sit in the same grid cell and only the chosen one shows, so the footer
never changes height when "another" is pressed. The pick is kept for the
session (`sessionStorage`, key `ea-for-the-road`). The label scrambles into the
next one, and is static under reduced motion.

Design position (from `craft-direction.md`): the system is disciplined, the
life inside it isn't, so the card is allowed to feel like an artefact from
another system. Keep it slightly unnecessary. Don't add mechanics around it.

## Where it lives

| What | Where |
|---|---|
| The component | `ForTheRoad.tsx`, Framer project vNBgBsE7Z7EriDXw20ID (code file, about 1,800 lines) |
| Visit tracking | `VisitStamp.tsx`, same project. One sits on each Career, Notes, Playlists, Things and About page |
| Dithered mark generator | `DitheredLogo.tsx`, exported as `renderDitheredMark`. The card and wallpaper both use it |
| Design brief | `~/Downloads/Visitor Card Brief.html`, dated 2026-10-01 (not in git) |
| Concept boards | `assets/inspiration/visitor-card/` and `assets/inspiration/for-the-road/` (gitignored, keep a local backup) |
| Last build session | Claude session `14e6fb6f`, 2026-09-24 to 2026-10-10, in `~/.claude/projects/` |

The code is not mirrored into git (see `CLAUDE.md`). Back it up by exporting the
code files from Framer if it matters.

## How the card works

Drawn in code on a canvas by `drawVisitorCard`, at any width W. Portrait, ratio
1 : 1.38 (`CARD_RATIO`), cream paper (`#FFFDF5`) with perforated edges.

- **Name.** Typed by the visitor, remembered in `localStorage` (`ea-visitor-name`).
  Shows "visitor" until they type.
- **Title.** Earned from sections visited. First match wins:

  | Visited | Title |
  |---|---|
  | all five | Stayed a While |
  | Career and Notes | Deep Reader |
  | Playlists | Crate Digger |
  | Things | Curious Wanderer |
  | Career | Here for the Work |
  | Notes | Close Reader |
  | About | Friendly Stranger |
  | none | Was Here |

- **Stamps.** Five small perforated postage stamps, letters C, N, P, T, A for
  Career, Notes, Playlists, Things, About. Collected ones are printed in the
  accent colour with the visit date, the latest boldest. The rest stay faint.
- **Visits.** Stored in `localStorage` (`ea-visits`) as the first-visit date and
  a timestamp per section. `VisitStamp` records a visit on mount and fires an
  `ea-visit` event. The card also watches the address, because the footer lives
  in the shared layout and stays mounted while Framer swaps pages.
- **Mark.** The "ea" monogram dithered fresh per visitor from a seed.
- **Accent colour.** Taken from that visitor's mark, then darkened until it
  reads on cream. No two cards match.
- **Watermark.** Guilloché or topographic, chosen per card, very faint.
- **Seal.** Always bottom right (`sealGeometry`). One of eight treatments,
  chosen from the card's seed and fixed for that card across preview, copy and
  saved image. Printed in a two or three colour ink that shifts as the card
  tilts.
- **Tilt and foil.** The card tilts toward the pointer with a holographic sheen
  over a soft glare. The card stays paper, not a rainbow. The brief also
  describes it opening large on a phone (up to 340 px wide) and tilting with the
  phone; I haven't confirmed that in the code.
- **Save.** PNG at 1080 px wide on a soft field of the accent
  (`visitor-card-early-attoh.png`). Also copy to clipboard where the browser
  allows (`canCopyImage`).
- **Footer size.** Roughly 180 to 240 px wide, in a 700 px box. Nothing
  smaller than about 9 px at that size.

### The eight seals

Four from the concept board (guilloché, topographic, monogram field, stamp
inventory) and four from the seal explorations (OVI rosette, contour mark,
archive seal, visitor treasury). Seal text is `FOR THE ROAD • EARLY ATTOH •
VISITOR COPY •`, with the double cross from the mark (one stem, two bars) and
"ea" in the middle. Ink sets are in `SEALS` in `ForTheRoad.tsx`.

## Where the code differs from the brief

The brief (2026-10-01) asked for two redesigns, a passport stamp page and a
library card. The code does not implement either. It follows the earlier concept
boards: portrait card, watermark, perforated stamps, eight seals. I don't know
whether the two brief directions were abandoned or never delivered. Treat that
as open.

Other differences, all in the code's favour as the current state:

- Titles. The brief listed Was Here, Talent Scout, Close Reader, Crate Digger,
  Curious Wanderer, Friendly Stranger, Completionist. The code has the eight
  in the table above. The concept boards still show "Completionist".
- The boards show a placeholder name, "ChatGPT", on the cards. That is
  mock-up text, not the live name field.
- The brief wanted single-colour SVG stamps and seals and a tileable paper PNG.
  The code draws everything on a canvas and has no paper image.

## Rules that still hold

From the brief and `craft-direction.md`:

- Live text stays live: name, title, dates. Don't bake it into artwork.
- Anything on the card must work in any deep ink, since the accent changes per
  visitor.
- Visitor number, if shown, is decorative (for example EA 102826). Never present
  it as a real count.
- Avoid anything that imitates a real passport or ID: national emblems,
  machine-readable zones, official seals, real airline or brand marks,
  scannable-looking barcodes.
- The card stays paper in both site themes.
- No new mechanics around the card. Lifted 2026-11-01 for the rethink in
  `for-the-road-rethink.md`. The rest of this list still applies.

## Status and open items

- On 2026-10-10 the last build session reported 11 code files updated in the
  main project and not published, including `ForTheRoad.tsx`. Whether they were
  published since is unconfirmed. Check Framer before assuming the live site
  matches the code.
- Realism pass (proposed 2026-11-01): the likeliest wins are a tileable paper
  texture, ink and foil texture, and the field behind the saved image. A
  generated raster can't replace the card itself, because the card is drawn
  live and tinted per visitor. Not started.
- Generated imagery should read as texture and scene-setting. Don't present it
  as evidence of shipped work.
- Decision needed: which of paper, seal or ink looks least real today.
