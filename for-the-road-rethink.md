# For the road, rethink

Decided 2026-11-01. This supersedes the "don't add more mechanics around the
card" line in `craft-direction.md`. Current behaviour is documented in
`for-the-road.md`. The prototype is `site/for-the-road/index.html`. Nothing here
is live. Production lives in Framer (`ForTheRoad.tsx`) and is not changed until
this is approved.

## Why

The card is a flat canvas drawing that tilts. The wallpaper is a logo on a
field and doesn't land. Every reference I saved to the Cosmos board "Interfaces"
treats the gift as an object: sealed, opened, revealed, graded, kept. The
feature should feel like that, and still feel slightly unnecessary.

## References (Cosmos, picked 2026-11-01)

| Reference | What I take from it |
|---|---|
| Shrink-wrapped 3D object, Pinterest pin by Delfina Streb | The sealed state before opening: glossy wrap, barcode strip |
| Mewtwo ex reveal from Pokémon TCG Pocket, video by mrgn | The reveal beat and full-art foil. Tap and hold to open |
| Coco Gauff "Autograph" slab, Instagram post by Alice Bloomfield, with video | The case: acrylic, label strip, decorative barcode |
| Hawk Tuah custom card, Instagram carousel by garo01 | A real photo inside a card frame under a sparkle holo overlay |
| Custom cards, Wave 11, by pokemat | One personal scene per card inside one consistent frame |

I only saw stills. Four of the five have videos I haven't watched, and they
probably hold the motion detail. Watch them before polishing motion.

## Newest four saves (2026-11-01), for the foil and the opening

| Save | What I take |
|---|---|
| Cards Against Humanity "Pride Pack", Pinterest pin by Jonatan Torreblanca | **The foil.** Silver mylar with pastel rainbow bands that bleed along the creases, crimped ends, plain black type. The pack now copies this: the ChatGPT foil render as the base, a pastel colour layer over it that shifts with the pointer |
| "Spotted in Prod" clip of the TCG Pocket pack opening, from Twitter | **The opening.** Pick a pack, zoom in, tear the top edge off, the card slides out and settles with a "NEW" tag as the background shifts. The prototype copies the tear: a dashed tear line follows the drag and the top flap lifts |
| Flyerwerk trading card template sheet, Pinterest pin by playboisasuke | One card in many containers: graded slab with a sub-grade label, magnetic case, sleeve, crinkled polybag. Holographic rainbow card borders. Confirms the case and gives the rainbow frame |
| Video by aiden, a "Select your level" list | A selection animation. Nothing for foil or opening, so I set it aside |

The Flyerwerk slab label has sub-grades (centering, corners, edges, surface).
Ours may only carry true things: sections seen, name, first visit date. No
invented grades.

## The flow

1. **Sealed pack.** The footer shows a holographic mylar pack with the visitor's
   ink on its roundel. Drag across the top crimp to tear it open, as in the TCG
   Pocket opening. Holding anywhere else also opens it (about 1 second), Enter
   opens it at once, and reduced motion skips the animation.
2. **Reveal.** The card rises out of the pack with a flash. It has a rarity.
3. **Make it rarer.** The visitor can add their face. It becomes a dithered
   portrait in their ink, and the card becomes Portrait holo.
4. **Keep it.** Save as a 1080 px PNG, with or without a case.
5. **Open another.** A new pack, a new seed. The photo, if there is one, stays
   for the visit.

## Rarity

Real, not theatrical. Three tiers from the card's seed, plus one earned tier.

| Tier | How you get it | Look | Seal (one per card, from its seed) |
|---|---|---|---|
| Standard | Seed | Paper and ink, no foil | Guilloché or Topographic |
| Foil | Seed | Soft foil band | Monogram or Inventory |
| Holo | Seed | Foil band, sparkle, second frame line | Rosette, Contour or Archive |
| Portrait holo | Add a photo | Everything above, with the dithered portrait | Treasury, which nothing else can show |

Rules:
- The odds are in the code (`baseTier`) and are never shown. No "1 of 900",
  no edition counts, no grades. The Gauff slab has them. The numbers wouldn't be
  true here.
- The case label may show only true things: the name, "SEEN 3/5", and a
  decorative number (EA plus six digits from the seed). The brief already says
  the number must never read as a real count.
- Title stays earned from sections visited (`titleFor` in the code).

## The photo

- **Consent.** The camera opens only on an explicit tap. "Choose a photo"
  is always offered, and is the fallback if the camera is blocked.
- **Processing happens in the browser.** The frame is cropped to the art window,
  turned to grey, auto-levelled, sharpened a little and dithered (Atkinson by
  default, Bayer or halftone available) in the visitor's ink.
- **Nothing is uploaded or saved.** The original frame is discarded inside
  `photoToTone`. A small grey tone map stays in memory for the visit so the dot
  style can change. It is never written to `localStorage` or sent anywhere. It
  is gone when the tab closes, or on "Remove photo".
- **Not a generative restyle.** No model, no server. A third-party model would
  mean sending a stranger's face somewhere.
- **The saved PNG contains the dithered portrait.** That's the visitor's choice
  and their file.
- The README rule against real faces covers my case study content. A visitor's
  own face on their own device is a different thing.

## The case

Ships in the first release. The visitor opts in with a checkbox. Acrylic plate, label strip, decorative barcode, glass highlight.
Drawn on the same canvas as the card, so the saved image matches what they see.
Bars are decorative and the label carries no digits under them, so it can't
read as scannable (see the avoid list in the 2026-10-01 brief).

## Other gifts (phase 2, not built)

| Gift | Direction |
|---|---|
| Wallpaper | A sticker and collage sheet instead of a logo on a field. Mark, stamps, cutouts, tape |
| Note | A taped scrapbook card |
| Recipe | An embossed ticket |

They share the pack: "Open another" can reveal any of the four.

## Realism and ChatGPT

Live code does the foil, tilt, dither and per-visitor ink. Generated renders
supply texture only, because the card is drawn live and tinted per visitor. The
prototype loads these if present and falls back to procedural versions:

| File in `site/for-the-road/textures/` | Used for |
|---|---|
| `paper.jpg` | Multiplied over the card paper |
| `pack-foil.jpg` | Soft-light over the pack body |

Generated in ChatGPT on 2026-11-01 and converted to JPEG (quality 82). Both are
in `site/for-the-road/textures/` and the prototype uses them:

| File | Size | Prompt used |
|---|---|---|
| `paper.jpg` | 1254 x 1254 | "A seamless tileable texture of warm off-white cotton card stock, fine paper fibres, very low contrast, flat even lighting, no shadows, no text, no objects, no borders. Square, 2048 by 2048." |
| `case.jpg` | 1024 x 1536 | "A studio photograph of an empty clear acrylic trading card case with bevelled edges and a blank label strip across the top, photographed straight on against a pure black background, strong crisp edge highlights and soft glassy reflections along the bevels, the inside of the case completely clear, no card inside, no text, no logos. Portrait, 1024 by 1536." |
| `pack-foil.jpg` | 1024 x 1536 | "A top-down studio photograph of crinkled neutral silver foil packaging, soft creases, fine vertical crimp lines, even soft lighting, no text, no logos, no colour cast, filling the whole frame edge to edge. Portrait, 1024 by 1536." |

ChatGPT ignored the 2048 request and returned 1254 px for the paper. It tiles
with no visible seam at 400 px. For a larger card, ask for a bigger render or
tile it at a smaller size. The foil has crimp lines down both edges, which suit
the pack's sides.

`case.jpg` is screen-blended over the case frame only (never the label or the
card), so its bevel highlights light the edges. It is black where the case is
clear, which is why the prompt asks for a black background.

Image models don't reliably tile. Check `paper.jpg` for seams by offsetting it
half a tile before using it. Generated imagery stays texture and set dressing.
It is not evidence of shipped work.

## Porting to Framer

The prototype is standalone and reimplements a small dither. Production should
reuse `renderDitheredMark` and the Bayer, Atkinson and halftone helpers in
`DitheredLogo.tsx`, and keep `VisitStamp.tsx` as the source of visits. Port into
`ForTheRoad.tsx` after approval, preview in the Framer editor, then publish
(always ask first, per `CLAUDE.md`). The eight seals from the current card are
not in the prototype yet and should come across.

## What the videos show (watched 2026-11-01)

I pulled frames from the videos with ffmpeg and looked at them.

| Video | What it shows | What I take |
|---|---|---|
| Mewtwo ex reveal (TCG Pocket, 12 s) | The card floats free and is swung through big angles, about 25 degrees each way, under strong perspective. Rainbow foil sits on the frame, an energy swirl glows on the art | Tilt amplitude about 25 degrees, more perspective, foil strongest on the border |
| Gauff slab (Instagram, 6 s) | The case turns slowly like a turntable, a few degrees each way, with glassy reflections | A slow idle sway for the cased card when nobody is touching it |
| Hawk Tuah card (Instagram, 10 s) | Star-shaped sparkles in several colours flicker in and out as the card tilts | Replace the round sparkle dots with small four and eight point stars in rainbow colours |
| Slab spin on black (mrgn, 50 s, a related video on the board) | A graded slab turns on black with rainbow light running along its edges | Edge glow on the case that changes colour with angle |

The prototype's tilt is 16 and 18 degrees with shallow perspective, so the
Mewtwo reference says to push it further.

## Decisions (2026-11-01)

1. **Motion references.** Watch the Mewtwo reveal first (the reveal beat), then
   the Gauff slab (case), then Hawk Tuah (photo in a holo frame). The pokemat
   set and the shrink-wrap are close to stills.
2. **Seals map to rarity.** Table above. I chose the split: the two quiet seals
   for Standard, the two pattern seals for Foil, the three optically variable
   seals for Holo. Easy to change in `SEAL_BY_TIER`.
3. **Portrait holo unlocks a seal.** Treasury, the most ornate, is reserved for
   it. Confirmed 2026-11-01: Lagos and London may appear on the seals, as the
   airport style codes LOS and LON (Contour and Treasury carry them). The UK move
   date in `work-history.md` is 28 October 2021.
4. **The case ships in the first release.**
5. **Visitor number stays.** EA plus six digits from the seed, decorative only.

## Still open

- Motion detail from the five videos, once watched.
- Whether to show the seal name in the caption in production, as the prototype
  does, or leave it to be discovered.
- Wallpaper, note and recipe (phase 2).

## Port status (2026-11-01)

Ported into `ForTheRoad.tsx` in Framer, not published:

1. Stage 1: `tierFor` and seals chosen by tier. Treasury is held back.
2. Stage 2: foil band, rainbow frame and star sparkles by tier on the card.
3. Stage 3: `PackGate`. The visitor card starts sealed in the mylar pack (the
   foil texture is embedded as a 25 KB data URI). Tear across the top, hold, or
   press "Open it". The opened state is kept per card in `sessionStorage`
   (`ea-ftr-open`), and "another" seals a new card. Other gifts are unchanged.

4. Stage 4: the optional portrait. "Add your photo" opens a dialog (camera on
   an explicit tap, "Choose a photo" as the fallback). The photo becomes a
   120 x 96 tone map in memory, dithered in the visitor's ink on the card.
   Portrait holo gets the strongest foil and the Treasury seal. Nothing is
   stored or sent. The Treasury ring text uses LOS and LON with "FOR THE ROAD"
   rather than the earlyattoh.com domain, which isn't live yet.

5. Stage 5: the acrylic case (opt-in checkbox, label with name, SEEN n/5 and a
   decorative number, case texture embedded as a 19 KB data URI) and the saved
   PNG in the case. The footer card also tilts about twice as far, follows the
   pointer faster and has a stronger glare, to match the prototype.

6. Stage 6: a slow idle sway on the footer card, the foil band, frame and stars
   painted into the saved PNG, and calmer controls: one sentence, a name field,
   two chips (Add photo, Case), then Take it home and Copy. The full privacy
   wording now lives in the camera dialog, where the consent happens.

Published to production 2026-11-01 (Framer version 08d65e86d) after stage 6.

Not yet ported: the other three
gifts as objects. A local copy of the current code is in
`assets/framer-code-backup/ForTheRoad.stage6.tsx`.

## Phase 2 brief (started 2026-11-01)

Principle from the review of the footer after stage 5: every gift needs one
obvious action and at most two small options. The card had a heading, a
paragraph, a button, a checkbox and two more buttons stacked in a column, which
read as a settings panel. Stage 6 fixed that for the card. Phase 2 keeps to it.

| Gift | Object | One action | Options |
|---|---|---|---|
| Wallpaper | A sticker and collage sheet: the mark, stamps, cutouts and tape on a field in the visitor's ink | Take it home | Desktop or phone, light or dark |
| Note | A scrapbook card taped to a surface, handwritten feel, no new typeface | Copy or take it home | None |
| Recipe | An embossed ticket with a perforated stub | Take it home | None |

All three come out of the same sealed pack as the card (see "Other gifts"
above), so "another" opens a new pack and the gift inside can be any of the four.
Build each in the prototype first, then port. Start with the wallpaper, since it
is the one that reads weakest today.

### Wallpaper prototype (2026-11-02, third pass: photoreal Lagos and London)

`site/for-the-road/wallpaper.html`, standalone, run from the same localhost
server. Pass 1 (kraft, tape, stamps) and pass 2 (pins and decals drawn in code)
were both rejected: "doesn't look well crafted". Direction now: a Lagos and
London motif instead of the repeated hero pin, and ChatGPT renders so the objects
are photoreal.

Three ChatGPT sheets (four objects each, on a flat background), cut into
transparent PNGs by a flood fill from the border (`site/for-the-road/textures/items/`):

| Sheet | Objects | Background asked for |
|---|---|---|
| Lagos pins | danfo minibus, Third Mainland Bridge at sunset, palm and sun, green and white plane | pure white |
| London pins | red double-decker, black taxi, Elizabeth Tower, Tower Bridge | pure white |
| Decals | "LOS to LON" ticket, red telephone box, palm and sun badge, umbrella | dark charcoal, so the white die-cut border shows |

Prompts (pins): "Create an image: a photorealistic macro product photo of four
separate hard enamel souvenir pins from [Lagos, Nigeria / London] arranged in a
clean 2 by 2 grid with wide empty gaps ... glossy domed enamel in saturated
colours, thin polished gold metal outlines, crisp cloisonne detail ... Pure flat
white background, soft even studio lighting, no cast shadows, no text, no
letters." Decals: "... four separate glossy die-cut vinyl stickers, each with a
thick white border following its outline ... on a flat dark charcoal background"
with the four subjects above. The canvas weave texture (`canvas.jpg`) is from the
earlier pass and stays as the ground, tinted by the seed.

Each visit picks two Lagos and two London pins, always the ticket, one more decal
and two small decals, and places them with two-layer shadows on the tinted canvas.
Objects are sized by area so tall and wide ones read evenly. One action (Take it
home), two options (Desktop or Phone, Light or Dark), plus "Another". Nothing
invented: the only text is LOS and LON, which are the real route.

Not ported to Framer yet. Port plan: shrink each cut-out to about 450 px as WebP
(12 files, about 20 to 40 KB each, so about 350 KB), host them as Framer assets
if upload works from the sandbox, otherwise as data URIs, and replace
`wallpaper()` in `ForTheRoad.tsx`. Old files (`tape.jpg`, `kraft.jpg`,
`gold.jpg`) are unused.

#### Fourth pass (2026-11-02): more Lagos and London life, curated fabric

Feedback: add niche objects from Lagos and London life (2010s to 2022), keep the
existing ones, reuse the same ChatGPT chat, ask ChatGPT for transparent PNGs
instead of cutting backgrounds out, and use a fabric colour that works with the
objects (black included). Asset generation was delegated to a subagent, which sent
five prompts in the same chat and split each sheet with `site/for-the-road/tools/split_sheet.py`
(uses the sheet's alpha when transparent, flood fill otherwise; needs pillow, numpy, scipy).

New objects (20), all in `textures/items/`:
- Lagos pins: suya, puff-puff, okada, pure water sachet, NEPA pole and bulb, petrol
  generator, keke napep, QWERTY phone.
- Lagos decals: BRT bus, jollof plate, plus two naira note stickers
  (`decal-naira200`, `decal-naira500`).
- London pins: tea and biscuit, fish and chips, sausage roll, hire bike.
- London decals: travel card, MIND THE GAP strip, pigeon, pint.

The two naira stickers are NOT used. Each shows a realistic portrait and reads
close to real banknote design, so they are held back until I regenerate them as a
portrait-free pattern note. The pool lists in `wallpaper.html` skip them.

Fabric: the random hue is gone. The ground comes from a curated list of colours that
sit well with the pins. Light: oat, sage, dusty blue, sand, stone, blush. Dark:
black (double weight), navy, forest, warm charcoal, aubergine. The canvas weave
shows through on all of them.


#### Stage 7: wallpaper ported to Framer (2026-11-02, not published)

Added to the pool: Agege bread, naira coins, a pound coin, a Bible and a cross pendant
(a token of faith, one in most visits), a Tube-style roundel, a Tube train and a transit
line sticker. The naira note stickers stay out of this iteration by choice.

`ForTheRoad.tsx` in Framer (project vNBgBsE7Z7EriDXw20ID) now has the pins-and-decals
wallpaper in place of the old mesh-gradient one. 39 images (38 objects plus the canvas
weave, WebP, about 60 KB each) are uploaded as Framer assets by passing a data URL to
`framer.uploadImage` (raw bytes still fail in the sandbox). Only the 9 a visit uses are
fetched, when the wallpaper panel opens; the CDN allows cross-origin canvas, so the saved
file works. The asset ids are in `site/for-the-road/tools/framer-asset-manifest.json`.
The preview and Take one home both wait for the images (9 s cap). The saved file is now a
JPEG (about 0.9 MB phone, about 2 MB desktop) instead of a PNG (8.8 MB). Backup of the
Framer file: `assets/framer-code-backup/ForTheRoad.stage7.tsx` (gitignored).

Checked in the local harness with the live CDN images: preview, desktop and phone
export. Not yet checked: the real Framer preview, a phone device. One unused test asset
(`ftr-test-danfo`) is left in the Framer asset library. The Agege loaf reads as a
generic sliced loaf, the cross pendant's cross is pearl rather than gold.


#### Published (2026-11-02)

Stage 7 went live as Framer version `090b98a7c` at https://earlyattoh.framer.ai, with
the user's go-ahead. The footer now carries the Lagos and London pins-and-decals
wallpaper. Not yet checked on a real phone or in the live footer.

#### Future iteration: let visitors compose their own wallpaper

Today a visit gets a set chosen from the seed. A later version should let the visitor
make the choices instead of taking what they are dealt:
- **Pick and choose the objects.** A tray of every pin and decal, so they can add the
  ones that mean something to them and leave out the rest.
- **Move them.** Drag to reposition, with rotate and resize, so the layout is theirs.
- **Background colour.** Choose from the curated grounds (black included), not just
  the one the seed gave.
- **Background material.** Choose the fabric: canvas, and other materials such as denim,
  felt, leather or corkboard (each a ChatGPT texture, as the weave was).
- Keep the principle from the brief: one obvious action, at most two small options on
  the surface. The composer opens as its own view behind "Make your own", so the footer
  stays calm.
- Save the arrangement in the browser for the visit only, never uploaded.


#### Note, stage 8 (2026-11-02, in Framer, not published)

The note was a quote and a "Copy it" button. It is now a paper note: ChatGPT rendered four
blank papers (lined index card, torn notebook page, graph square, kraft tag) and four
holders (masking tape, washi tape, paperclip, red pushpin), all transparent, no writing.
`site/for-the-road/note.html` is the prototype. The note is set in ballpoint blue (Inter,
no new typeface) on the same canvas ground as the wallpaper. Each paper is levelled in
code and the text sits on its printed rules (measured from the renders: rule pitch 0.055
and 0.0745 of the paper's width), with "Early Attoh" as the sign-off. One action (Take it
home, a 1280 x 1600 JPEG of about 300 KB), plus Copy. "Another" picks the next note and
the next paper. The quote stays as live text beside the thumbnail, so it can be read and
selected.

Ported to `ForTheRoad.tsx` as `noteImage` and `noteReady`, sharing `wallGround` with the
wallpaper. Eight more assets uploaded (47 in the manifest). Also fixed in this stage: the
wallpaper preview loaded its nine images on every page even when another gift was showing.
Each gift now fetches only when it is the one on screen (the note takes three images, the
card takes none). Backup: `assets/framer-code-backup/ForTheRoad.stage8.tsx`. Typechecks;
checked in the local harness only. Next: the recipe, as an embossed ticket with a
perforated stub.


#### Recipe, stage 9 (2026-11-02, in Framer, not published)

The recipe was a plain white text image. It is now printed on a ticket. ChatGPT rendered
four blank tickets (cream, tomato red and mustard embossed cardstock with side notches, a
perforated line and a stub; and a pale kitchen docket with a zigzag top), transparent and
with no text. `site/for-the-road/recipe.html` is the prototype. The recipe is set on the
ticket's body in the ticket's own ink (pressed in, with a light edge below), "Early Attoh"
and the site on the tear-off stub, held down by tape, a pin or a clip on the same canvas
ground as the wallpaper and note. The text is sized to fit: a longer recipe gets smaller
type, never clipped (tested by doubling the steps). One action (Take it home, a 1280 x 2000
JPEG of about 450 KB), plus Print. The recipe stays as live text beside the thumbnail.

Ported to `ForTheRoad.tsx` as `recipeTicket` and `ticketReady` (the old `recipeImage` is
gone). Four more assets uploaded (51 in the manifest). Typechecks, checked in the local
harness only. Backup: `assets/framer-code-backup/ForTheRoad.stage9.tsx`.

Phase 2 status: wallpaper (published), note and recipe (in Framer, not published). Still
open from the brief: all four gifts coming out of the sealed pack, so "another" opens a new
pack and the gift can be any of the four.


#### Published (2026-11-02, second publish)

Note and recipe went live as Framer version `f51b44c18`, on the user's go-ahead.

#### Sealed pack for every gift, stage 10 (2026-11-02, in Framer, not published)

Every gift now comes out of the same sealed foil pack, not only the visitor card. "Another"
brings a new sealed pack, and the gift inside is the next in the cycle (card, wallpaper,
recipe, note). Until the pack is opened the footer does not say what is in it: the heading
reads "A sealed pack", the line beside it says "Your pack is sealed. Tear across the top to
open it." with an Open it button, and the gift's own text (the quote, the recipe, the
buttons) is hidden, not just covered. Tearing the pack or pressing Open it reveals the gift;
the thumbnail rises out of the pack the way the card does. An opened pack stays open for the
visit (session storage), so moving between pages does not seal it again.

Built by wrapping each gift's thumbnail in the existing `PackGate` (a 132 x 182 slot, the
thumbnail centred in it; the wallpaper thumbnail is a little smaller on desktop than before,
132 x 82). A bug found in testing: the pack forced its contents `visibility: visible`, which
overrode the hidden state of inactive gift panels and let their thumbnails show through once
any pack opened. It now inherits visibility. Backup:
`assets/framer-code-backup/ForTheRoad.stage10.tsx`. Typechecks, checked in the local harness
only. Static render (no JavaScript, or Framer's canvas) now shows a sealed pack for every gift,
so the quote and recipe text are in the page but hidden until opened.


#### Stage 11: the sealed pack goes back to the card only, and a bigger stage (2026-11-02, in Framer, not published)

Feedback on stage 10: the sealed pack did not feel like it worked for every gift, so it is
reverted to the visitor card only (the decision that "every gift comes from the pack" is
dropped; the earlier open item in this doc no longer applies). Second point: the gifts were
too small on desktop, so the layout was rethought.

What was wrong: the component is a fixed 700 px wide, and each gift was a 132 px thumbnail
beside a block of text. Every gift also took the height of the tallest panel (the card's
column of controls), which left a lot of dead space under the smaller ones.

What it is now: every gift sits on the same large "stage" on the left (380 x 300, a soft
neutral surface with an inner line), with the text and the actions in a column on the right.
- wallpaper: the real wallpaper image, 340 x 212 on desktop or 120 x 260 for phone
- note: the finished note, 208 x 260
- recipe: the ticket, 166 x 260 (the recipe stays as live text beside it)
- card and its pack: drawn as before and shown 1.45 times larger (the card is drawn at 3x
  density so it stays sharp), about 192 x 264
One stage height means the panels are close in height, so there is far less empty space.
Panels top-align. The text column is centred beside the stage. When the component is narrower
than about 600 px the stage goes on top and the text below it.
Backup: `assets/framer-code-backup/ForTheRoad.stage11.tsx`. Typechecks, checked in the local
harness at 700 px only. The `visibility: inherit` fix to the pack from stage 10 stays.


#### Stage 12: the stage fills the panel (2026-11-02, in Framer, not published)

Feedback on stage 11: there was still dead space (the panel is as tall as the recipe's long
text, but the stage was a fixed 300 px), so the foil card should extend to fill it. The stage
now stretches to the full height of the panel (min 300 px) and measures itself; whatever is on
it is sized from that measurement, so it fills the space:
- the sealed pack and the card scale to the stage (up to 2.1 times, about 1.8 at the current
  height), drawn at a density that stays sharp
- the note and the ticket take the stage's full height, keeping their proportions
- the wallpaper takes the stage's width (desktop) or height (phone)
Previews are drawn at about 2x the size they are shown. Backup:
`assets/framer-code-backup/ForTheRoad.stage12.tsx`. Typechecks, checked in the local harness
at 700 px only. The wallpaper is a landscape image, so on desktop it still sits with space
above and below it in the stage.


#### Published (2026-11-02, third publish)

Stages 11 and 12 (sealed pack back to the card only, one large stage for every gift that
fills the panel) went live on the user's go-ahead. Framer version `e1938abb1`.

#### Stage 13: case no longer cropped (2026-11-02)

With the case on, the open card is about 202 px tall against the 182 px the stage assumed, so
the bottom of the case was cut off. The stage now measures the case's real height for the
wrapper and the fit scale, the open card container no longer has a fixed height, and the fit
scale can drop to 0.5 instead of stopping at 1. Typechecks. Not checked in the local harness.
Backup: `assets/framer-code-backup/ForTheRoad.stage13.tsx`.

#### Published (2026-11-02, fourth publish)

Stage 13 went live on the user's go-ahead. Framer version `44ab84d10`.
