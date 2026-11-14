# Deliveroo shot list

Source: the `[IMAGE n]` slots in `deliveroo.md`. Files go in `assets/deliveroo/` (gitignored),
named `NN-slug.png`. Survey done 2026-11-14 against the Chronicle deck "Portfolio Prezi: Vega &
Deliveroo" (Deliveroo is slides 16 to 22, PDF pages 15 to 21). Crops were taken from the PDF
export rendered at 2268x1275 per page, so they are sharp and carry no watermark. Rendering
tool: `assets/vega/_prezi/node/render.mjs`.

Fleet Switching is slots 1 to 10. Hub is slots 11 to 14. `deliveroo.md` notes that the edge
case evidence (slots 5 to 8) is "none of it in the deck": it lives in Figma.

| # | Slot | Source | Verdict | Status |
|---|------|--------|---------|--------|
| 1 | Tablet in situ, mid-service | Deck p15 (slide 16), `01x-partner-tablets-deck-title.png`, 1130x1190 | Two tablets with the live Prep now list, on a sky background. A device mock, not a mid-service photo. Use as a stand-in or replace with a real in-kitchen shot | have (stand-in) |
| 2 | Annotation toggle, failed under, shipped over | Failed: `02a-fleet-switching-failed-iteration.png` (1280x830, two phone frames, deck slide 19). Shipped: `02b-fleet-switching-shipped-strip.png` (1560x930, four tablet frames, deck slide 20) | Both sides exist, but the failed layer is phone-shaped and the shipped layer is tablet-shaped, so the toggle will not line up without choosing a common frame. Prefer pairing the failed phone frame with one shipped frame, or pull a matching tablet frame of the failed version from Figma | have, needs a pairing decision |
| 3 | Activation sequence, four frames | `03-activation-01.png` to `03-activation-04.png` (365x900 each), from deck slide 20 | Exactly the four frames in the caption: drawer toggle, "You're now using the Deliveroo rider network", prep-time input (20 min), live orders. Cropped at about 2x of deck size. Figma would be sharper | have |
| 4 | Logistics-underneath diagram | `04-five-systems-behind-one-toggle.png` (890x560), `04b-one-tap-hides-with-drawer.png` (2000x960, adds the drawer on the right) | Five nodes match the caption: recalc prep time, reassign orders, re-estimate ETAs, match riders, notify customers | have |
| 5 | Banner priority logic | none in the deck | Figma. Needs the four banner conditions in override order: no internet, low battery, server down, server up | todo |
| 6 | Auto-off states, three frames | none in the deck | Figma. Past opening hours, past rider hours, severe weather | todo |
| 7 | Blocked request state | none in the deck | Figma. Riders unavailable outside opening hours, with the fix in the message | todo |
| 8 | Annotated flow with localisation keys and developer notes | none in the deck | Figma. Evidences the five-markets claim. Needs the first-time use flow with keys and notes in place | todo |
| 9 | Consumer disclosure, banner and modal | none in the deck | Figma. ETA given, rider tracking unavailable, stated before checkout. Keep the named partner brand (decided 2026-09-30) | todo |
| 10 | Impact view | `10-impact-held-across-five-markets.png` (2268x1215, deck slide 22) | Map of five European markets plus ~30% fewer cancelled orders (roughly £2.5M recovered) and 25% better on-time delivery. All three figures match `work-history.md`. Open item 6 in `deliveroo.md`: no external source found for the £2.5M | have |
| 11 | Milestone ladder | none in the deck | Hub. Six milestones translated into four Hub stages | todo |
| 12 | Progression states, three frames | none in the deck | Hub. New partner, after ten orders, delivery master | todo |
| 13 | Partner archetypes | none in the deck | Hub. Single site to enterprise brand HQ, four org shapes. See redaction | todo |
| 14 | Brand-level T&Cs, mobile alternative flow | none in the deck | Hub. One highlight per screen | todo |

## Redaction (from `deliveroo.md`)
- The commercial segmentation board naming McDonald's, Nando's, Wagamama, Zizzi and Carluccio's by
  partner tier is cut entirely. Do not export it for slot 13 or anywhere else.
- The colleague sketch in the kickoff jam names a teammate. Crop the name or drop the artefact.
- The deck's kitchen photo (slides 17 and 18) is not a slot. Check whether it is a licensed
  stock image before it is used anywhere.

## What is missing and where to look
- Slots 5 to 9 and 11 to 14 need the Deliveroo Figma files. Send the links and I will survey and
  export them the same way as Vega. The Figma plan call limit mattered for Vega, so duplicate
  the files into the Project Gather folder first if they sit in a View-seat team.
- Two other Chronicle documents sit in the same workspace and may hold more Deliveroo frames:
  "Deliveroo Case Studies 2026" and "Deliveroo Fleet Switching". I have not opened them.
- Open item 3: numbers in the Figma that are not in `work-history.md` (twenty-second banner
  timeout, five hundred orders, after ten orders, four org shapes) need a decision before they
  appear in captions.

## Other Chronicle docs checked (2026-11-14)
Both exported as PDF and rendered (kept in `assets/deliveroo/_chronicle/`, gitignored).
- "Deliveroo Case Studies 2026" (21 slides, the first is hidden): the Hub case plus a Fleet
  Switching section. Narrative slides over AI-generated stock imagery. The only phone mock (slide
  "Three mechanics, one coherent experience") has garbled text and is not real UI. No usable
  product screens for any slot.
- "Deliveroo Fleet Switching" (10 slides): text slides only apart from the title slide, which has
  the same tablet frame already in the deck.
Conclusion: no new images from either. The product frames for slots 5 to 9 and 11 to 14 have to
come from Figma ("copy pasta (Copy)", key ohatGqSGIF4G5Nj8sZOiSk, in Project Gather).

### Conflicts with `work-history.md` found in those docs (not used, flag before any reuse)
- Hub milestones: the Hub deck says seven milestones in three modes (setup, growth, champion).
  `work-history.md` and `deliveroo.md` say six milestones translated into four Hub stages.
- Title: both decks say "Lead designer" / "Lead Product Designer". `deliveroo.md` and the
  field column say Senior Product Designer.
- Team size: the Hub deck lists 1 Design Manager, 3 Designers, 2 Product Managers, 5 Engineers,
  1 UX Researcher and 1 PMM. None of that is in `work-history.md`, so it cannot be used.
- Fleet Switching metrics: both decks show "15% increase in M+ order fulfilment at peak hours".
  `work-history.md` gives 15% only as the Hub "improvement in partner performance metrics".
  The Fleet Switching figures it does record are ~30%, roughly £2.5M, 25%.
- Quote: "One of my favourite features this year" (and "My favorite app of 2022") attributed to
  a named restaurant and city. The wording differs between the two decks and the attribution
  names a real business, so check provenance and the confidentiality rule before using it.

## Figma pass (2026-11-14)
File: "copy pasta (Copy)" (key ohatGqSGIF4G5Nj8sZOiSk, in Project Gather). Exported at 3x unless
noted; phone frames are 360x722 in Figma, so 1080x2166 exported. In the UI the feature is called
"Busy mode" and the drawer label is "Request riders on Deliveroo".

| Slot | Files in `assets/deliveroo/` | Figma nodes | Notes |
|------|------------------------------|-------------|-------|
| 1 | 01a-tablet-live-orders-fs-on-big-tablet.png (3072x1836), 01b-live-orders-core-busy-mode-fs-on.png | 526:11956, 526:11222 | 01a is the only tablet-size frame but the queue is empty. 01b is phone-size with four orders. Still a stand-in, not a mid-service photo |
| 2 | (none new) | no frame labelled as the failed version | The Figma frames are phone-sized, which matches the deck's failed phone iteration (`02a`). Pair `02a` with a shipped phone frame such as `03d`, not with the tablet strip |
| 3 | 03a to 03d (drawer off, confirmation modal, prep-time modal, live orders) at 1080x2166 | 527:23465, 527:22630, 527:22501, 527:23104 | Replaces the lower-res deck crops (`03-activation-01` to `-04`). Phone-sized Figma frames, where the deck shows them inside tablet hardware. Pick one set |
| 4 | deck crop only | none in Figma | No five-systems diagram in Figma |
| 5 | 05x-tablet-logic-board.png (2427x1557, reference only) | 526:9414 | Board of rider order states, banner indicator logic and translated banner mocks. No override order or "twenty seconds" text found. The case study's four-condition priority needs a source or a redraw |
| 6 | 06a, 06b, 06c (past opening hours, rider operational hours, bad weather) at 1080x2166 | 526:10320, 526:10435, 526:11658 | Matches the caption exactly |
| 7 | none | no frame found | Blocked request state is not in this file |
| 8 | none | 526:12605 (a localisation tag card only) | No annotated flow. Some frames carry key labels and an "Annotation" vector (526:10384, 526:10499), so one could be annotated by hand. Ask before building anything |
| 9 | 09-consumer-disclosure-modal.png (1125x2001) | 527:27204 | iOS alert "Delivered by Burger King: you'll get an ETA but won't be able to track your rider". The named brand is covered by the 2026-09-30 decision to keep it. Modal only, no banner |
| 10 | deck crop only | none in Figma | Impact view is the deck slide |
| 11 | 11-milestone-pyramid-six-milestones.png (3684x2940) | 536:150917 | Six milestones, Onboarded to Customer Champion, matching `work-history.md`. No frame joins them to the four Hub stages; the translation is only text (536:150955) |
| 12 | none | no frame found | Three-state progression is not in this file |
| 13 | none | loose layers 536:150967, 536:150968, 536:150997, 536:150998, 536:151020 | Four org shapes exist as separate layers. 536:150998 reads "Enterprise e.g. McDs, Subway etc", which names chains: do not export as is |
| 14 | 14a, 14b, 14c, 14d (carousel 1 to 3, and 3 ticked) | 527:35329, 527:35365, 527:35668, 527:35702 | 1101 wide each. "One highlight per screen" not verified. 14b shows "A 35% commission fee applies to each new order accepted when using Deliveroo riders": that figure is not in `work-history.md`, so check it before any caption repeats it |

Redaction: locations of the segmentation board and the kickoff jam were found and avoided. In
the Contextual Hub XP page: chain stickies 536:151095 to 536:151131, headings 536:151117 to
536:151120, "COMMERCIAL" text 536:151069, section 536:150444, text 536:150998, sticky 536:150741
(names a person). Kickoff jam: text 536:150778 and surrounding shapes. Other frames show only
dummy first names (Emma, Habib, Ola).

Gaps: slots 4 and 10 rely on the deck crops. Slots 7, 8, 12 are not in the file. Slot 5 has only
the reference board. Slot 13 needs one frame built from loose layers (without the chain names).

## Slotted in Framer (2026-11-14)
Slots 3, 4, 6, 9, 10 and 11 are uploaded and set in the Work CMS item "deliveroo" (unpublished).
Held back: 1 (stand-in only), 2 (pairing decision), 14 (the 35% commission figure). See `missing-slots.md`.
