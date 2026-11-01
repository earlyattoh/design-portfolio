# Craft direction

Settles three decisions: how a long-form case study page is laid out, how image
sequences are presented, and what type holds up for reading at length.

Built from a measured audit of fourteen reference pages, headless Chrome at 1440×900,
computed CSS rather than eyeballing.

---

## The finding that matters

**Almost none of these are case study sites.** Jenny Wen has no on-site project
pages at all. Ali Mamedov has none. Daniela Muntyan's product work all links
off-site, leaving three graphic design projects from 2018 to 2020. Sesan's two
case studies are PIN-gated. Ariana's Salesforce studies are password-gated.
Diego's longest study is about 1,400 characters. Daniel Sun's Clerk page has
roughly 14,000px of images after its only text block.

Only Nelson has publicly readable long-form case studies, and the longest is
about 7,300 characters.

So this collection is an index and aesthetic reference set, not a case study
reference set. Not one of these pages would clear `rubric.md`. That isn't a
problem with the taste, it's a statement of where the bar actually sits: a
portfolio that shows full flows, edge cases and a failed iteration in public
is an outlier. Build it as one.

Take layout, type and captioning from here. Take depth from nowhere on this
list.

The second audit round added four pages that are genuine long-form case
studies. Across all fourteen there are zero trade-offs sections, and two of the
four case studies have no outcome numbers at all. So these aren't just
aesthetic references: nobody in this set does what the rubric asks.

---

## Decision 1 · Page structure

The pattern, assembled from Ariana, Daniel Sun and Bryn Taylor:

1. **Title and one-line subtitle.** No image before it.
2. **Field column beside the lead paragraph.** Company, dates, role, team
   composition, what I did. Ariana's move. It answers rubric check 8 in the
   first screen, before anyone has to hunt for it.
3. **Lead paragraph in bold**, carrying the problem in real terms.
4. **Hero image.**
5. **Named sections**, each heading stating a finding rather than labelling a
   stage. Only two of eight sites do this. My deck already does.
6. **Outcome with scoped numbers.**
7. **Scope sentence and credits.** The page closes by saying what fraction of
   the work is shown, then credits grouped Role → Name, me first (Jon Howell).

The field column gains a **Live at** line (Abhijit Rout's preface).

One **oversized statement** per page, set large between two sections (Dropbox,
72px). A finding, not a heading.

Section headings must be visibly larger than body text. Nelson sets headings at
15px, the same size as body, on a 12,500px page, and section breaks stop
registering when you scroll.

Fixed elements are allowed (dropped 2026-09-30, see Motion below). They must
never cover a heading or the start of a line of text: Diego's bottom pill nav
blurs part of the first H1, and Ali's fixed header overlaps the Instories
heading at scroll.

## Decision 2 · Images

**Text column 620–660px. Image column 800–840px.** Images extend roughly 90 to
110px past the measure on each side. Nelson runs 608 text to 832 image, Sesan
630 to 798. Contained, never full bleed.

One image per row for flow steps. Two-up pairs only for comparison, the failed
version beside the one that worked.

Ratios: around 1.6 to 1.7 for single landscape rows, portrait phone frames at
their native ratio, squares for composed shots.

**Every image gets a caption.** This is the single most important decision here.
Seven of eight sites caption nothing, and the result is Daniel Sun's 14,000px
of images a reviewer can't interpret, and Daniela's eleven identical frames. My
asset floor is 20 to 25 images per case. Without captions that floor produces a
dump, not evidence.

Caption format, taken from Ali Mamedov: screen name in 14px black, then the
change in grey on the same line. "Busy mode activation (cancellations −30%,
on-time +25%)". Ties an outcome to an artefact without prose.

Captions now come in two formats:

- **Metric caption** (Ali Mamedov) for screens that carry an outcome.
- **Annotation card** (Grocery deck) for screens that carry a decision: a tag
  chip, a bold title of four words or fewer, and two to four sentences of
  rationale. Tags: NEW, CHANGED, REMOVED, LOCALISATION, EDGE CASE.

Every caption is also written into the image's alt text.

## Decision 3 · Type

**17 to 18px, line height 1.6, measure 620 to 660px.** Lands around 60 to 70
characters per line.

Jenny Wen is the only site measuring inside the comfortable 45 to 75 range at
about 59 CPL. Daniela is about 66. Everything else runs long: Ariana about 80,
Sesan about 90, Daniel Sun about 93.

Two settings to avoid outright. Diego at 16px on 1.2 leading in 70% black.
Ariana at 22px on 1.36 leading across about 80 characters. Both are set for
looking at, not reading, and these pages will be read.

No 14px body. Sesan runs 4,200 characters at 14px and about 90 CPL, which suits
index copy and not a case study.

---

## Steal list

**1. Metric captions under every image** (Ali Mamedov). Serves rubric check 7.
The only site in the set that does it.

**2. The annotation toggle** (Nelson, linear-renders). Two same-size images
share one grid cell, `col-start-1 row-start-1`, annotated layer on top, a small
button bottom-left with a backdrop blur toggling it off. The critique and the
clean render occupy one slot. This is how the Kanban-that-failed sits beside
the dual-nav model that worked without doubling the page length. Serves
check 5.

**3. The field column** (Ariana). Company, date, role, team, what I did, set
beside the lead paragraph. Serves check 8.

**4. Long story short plus chips** (Daniel Sun). Narrative left, a right column
of scope and tools chips. A skimmer gets scope, a reader gets the argument, in
the same screen.

**5. Role statement sentence** (Grocery deck, slide 3).

**6. Principles grid, named again in later sections** (Marketer deck, slide 9).

**7. Scope sentence plus grouped credits** (Jon Howell).

**8. External confirmation of a number,** such as a press article (Grocery
deck).

## Avoid list

- Uncaptioned image runs of any length.
- Headings at body size.
- Line lengths over 75 characters.
- Untranslated or unproofed caption text. Ali's first caption still contains a
  Russian word, in the first image block on the page.
- Headings that stop where artefacts get dense. Both Pitch decks go headless
  for six slides exactly where the screens pile up.
- A hypothesis stated and never returned to (Jon Howell).
- A method named but not shown (Abhijit Rout's contrast plugin gets one
  sentence and a video that doesn't show it).
- Internal notes left in published copy (Grocery deck).
- A heading that promises one thing and delivers another ("Compromises &
  constraints" delivers a list of questions).

## Confidentiality note

Ariana's password gate runs client-side in `password-gate.js`, and the full
text of the protected study is still in the page HTML under the overlay. It
hides content from a casual viewer and protects nothing.

Relevant because Vega is confidential. If anything here is ever gated, it is
checked server-side and the content is not served until it passes. Redacted
public work beats a fake gate.

Sesan's gate screen is the right pattern for the wrapper: one sentence saying
why it's gated, and a click-to-copy email so a reviewer without a code isn't
stranded.

---

## Position: a disciplined system, an undisciplined life

Decided 2026-10-01, from outside feedback on the person-first build.

The underlying system is disciplined. The life inside it isn't. That is the
design position, and it's more interesting than "beautiful minimalist
portfolio".

- Don't make every page equally designed. Career can be rigorous; photos can
  be a bit chaotic; Things can have mismatched image ratios; Notes can be
  mostly text; Playlists can behave its own way; the visitor card can feel like
  an artefact from another system.
- Not everything needs a section heading. Things that explain themselves (the
  letter, the scraps, places) sit on the page unlabelled, so they're found
  rather than announced.
- Specific over explanatory. "14 people. I planned for 10." beats saying I
  like hosting.
- Keep the visitor card slightly unnecessary. Its charm is that it's an
  artefact from another system. Superseded 2026-11-01: the "no more mechanics"
  limit is lifted for the For the road rethink (sealed pack, reveal, rarity, an
  optional dithered portrait, an optional case). See `for-the-road-rethink.md`.
- The architecture is largely done. The next effort goes into the stuff inside
  it: deepen 6 to 10 real Things (photos, tiny stories, menus, invitations,
  audio) rather than adding sections.

Home runs: intro, Right now, Career, Things, Notes, Lately, then the visitor
card in the footer. Things should hold its own visually against Career, since
the point is that the job isn't the whole person.

## Motion

Decided 2026-09-30: the site has moved past the near-zero motion budget. Motion
is allowed everywhere, case study pages and fixed elements included. The bar
is taste, not quantity:

- Motion answers something the reader did (hover, press, scroll, click), or
  plays once on arrival. Nothing loops forever under text.
- Short and eased. UI feedback stays under about 300ms; reveals under a second.
- It stops under reduced motion, and hover effects only run on devices that
  hover.

## Not yet decided

Colour and display typeface. Revisit with the rest of the reference library.
