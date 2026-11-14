# Image slots: what is in Framer, what is missing

Updated 2026-11-14. Sources: `vega-shot-list.md`, `deliveroo-shot-list.md`, `renmoney-shot-list.md`.

**Slotted** means the image is uploaded to Framer and set in that figure of the Work CMS item. The
CMS edits are in the project but **not published**, and the finished pages have not been previewed.
**Missing** means no frame found. **Partial** means something exists but not what the slot needs.
The pre-slotting CMS backup is `assets/framer-code-backup/work-cms-before-slotting.json` (gitignored).
Multi-frame sequences go in as one composed image (the figure has one image field, plus an
"annotated overlay" field used for the before/after toggles).

## Vega (8 of 11 slots filled; 3 missing)

| Slot | What it should show | Status | Notes |
|------|---------------------|--------|-------|
| 1 | Six teams converging on one subscription | Slotted | Deck diagram crop |
| 2 | Linear pipeline vs parallel work | Slotted | Deck "The Reframe" card. The Figma approval-process flowchart is an alternative for more detail |
| 3 | Annotation toggle: V1 Kanban under, V2 dual-nav over | Slotted | Image = Kanban (user export), overlay = Tasks view. Sizes differ by 0.2%, so the toggle should line up |
| 4 | Permissions matrix, six teams by document type | Slotted, with a caveat | The deck matrix has four teams (Tax, Treasury, Compliance, Funds Counsel) by three document types. The case study says six teams. Redraw with six rows or caption it as four of six |
| 5 | Maker-checker sequence | Slotted | Three Figma frames stacked: pending, processing, approved. Shows the client name on screen (kept per decision) |
| 6 | Tasks view | Slotted | |
| 7 | Funds view: fund to closing to subscription | Slotted | Three frames stacked: funds, closings, subscription overview with the "waiting for Treasury checker" state |
| 8 | Rejection flow: what the submitting team sees after a rejection, and the subscription's state | Missing | Only the rejecting step (modal with reason box) exists, not slotted because it does not show the aftermath |
| 9 | Expired deadline: closing date passes mid-review, and the subscription says so plainly | Missing | Not in Figma or the deck |
| 10 | Missing documents: one document blocks one team while the others carry on; the state names the team and the item | Missing | Only a fund-level text string |
| 11 | Insufficient permissions: Tax attempts an action outside its role and is told why | Missing | Nothing |

## Deliveroo (6 of 14 slots filled; 8 not)

| Slot | What it should show | Status | Notes |
|------|---------------------|--------|-------|
| 1 | The partner tablet during dinner rush: orders expected, no rider assigned | Not slotted | Only stand-ins (a device mock on sky; an empty-queue tablet frame). Neither shows "no rider assigned". Needs a real shot or a full tablet frame with orders |
| 2 | Failed dense iteration (under) and shipped one-tap (over), same device size | Not slotted | Both exist but need a pairing decision: the failed one is phone-sized (deck crop), the shipped phone frames are in Figma. No Figma frame is labelled as the failed version |
| 3 | Activation sequence, four frames | Slotted | Drawer, confirmation modal, prep-time modal, live orders. Figma phone frames |
| 4 | Five systems behind one toggle | Slotted | Deck diagram crop |
| 5 | Banner priority: no internet, then low battery, then server down, then server up; confirmations clear after twenty seconds | Missing | A reference board only, no override order |
| 6 | Auto-off states, three frames | Slotted | Past opening hours, past rider hours, bad weather |
| 7 | Blocked request: riders unavailable outside opening hours, with the fix in the message | Missing | Not in the file |
| 8 | First-time-use flow with localisation keys and developer notes, evidencing five markets | Missing | Only a localisation tag card and frames carrying key labels |
| 9 | Consumer disclosure: banner and modal, ETA given, rider tracking unavailable | Slotted | Modal only, no banner. Names Burger King, covered by the 2026-09-30 decision to keep the partner brand |
| 10 | Impact view | Slotted | Deck slide crop. Figures match `work-history.md` |
| 11 | Milestone ladder: six milestones into four Hub stages | Slotted | The six-milestone pyramid. The four-stage translation is text only |
| 12 | Progression states: new partner, after ten orders, delivery master | Missing | Not in the file |
| 13 | Partner archetypes: single site to enterprise brand HQ, four org shapes | Partial | Loose layers only, one naming restaurant chains. Needs one frame without chain names |
| 14 | Brand-level T&Cs on mobile, one highlight per screen | Not slotted | Frames are exported. Held because screen 2 states "A 35% commission fee applies...", which is not in `work-history.md` and may be internal commercial detail. Needs your call |

## Renmoney (0 of 19 slotted: nothing exported yet)

Most of this case study is on one page of the main file: 0cPWz page 143:10 "Graveyard [it's here]"
(the R3.0 redesign). Frame ids are mapped by name but **not yet viewed or exported**: the Figma
tool-call limit was reached during the sweep.

| Slot | What it should show | Status | Notes |
|------|---------------------|--------|-------|
| 1 | The original 2020 loan application with the drop-off point marked: the compliance step where completion stalled (~60% finished) | Partial | The flow and the regulator wording exist (Lending Graveyard 1283:2, note "The CBN and CPC require information..."), but no drop-off marker. Mark it up from the case study text |
| 2 | ID verification, eleven frames | Mapped | Exactly eleven ids on 143:10 |
| 3 | Quality check and retake states | Partial | A "Check quality" frame inside the eleven; no retake frame |
| 4 | Home, wireframe under and shipped over, same size | Partial | Frames named WF1.0 to WF1.2 exist at a different size from the shipped home. View them |
| 5 | Three home directions | Mapped | Annex page 799:0 (Simple, Simple with gradient, Large card text) |
| 6 | Sign up, five frames | Mapped | |
| 7 | Create a savings goal, seven frames | Mapped | Exactly seven |
| 8 | Savings goal states: in progress, reached, empty | Partial | No empty-goals state |
| 9 | Send money, six frames | Partial | Five steps found, sixth unclear |
| 10 | Loan application, six frames | Partial | Five found (offer, PIN, waiting, receipt, active loan) |
| 11 | Activity and spending reports | Partial | Three frames including "Show per Category". Totals/trend and transaction detail not confirmed |
| 12 | Card request, five frames | Mapped | Exactly five |
| 13 | ATM finder | Mapped | Searching, result list, detail |
| 14 | Linked accounts and cards, unlink and primary states | Partial | Four Bank & Cards frames. Unlink states exist in the older Mobile 2.1 file. Primary state not confirmed |
| 15 | The eight agreed card constraints beside two card variants | Mapped | Found as an image (cards file 101:4062): the eight requirements plus five agreements |
| 16 | The 25-direction card exploration grid | Partial | A tiled spread, about 15 art cards, 12 concepts. No clean 25. Confirm the count |
| 17 | Shipped tiers: Ren Standard and Ren Onyx, front and back | Partial | Black wave cards and a white card, unlabelled. You to confirm which is which |
| 18 | Component library screens | Mapped | Bloom components. Only the cover was screenshotted |
| 19 | Documentation screens for the library | Partial | A measuring kit and design principles text, not documentation screens |

Pages still unopened because of the call limit: Archive, User journey and Junk (main file); five pages
of Mobile 2.1; all 35 pages of Mobile 3; most of Bloom.

## Facts to confirm (not images)
- Renmoney: what the score line "Card1 - 4 Card2 - 5 ..." (cards file 1:2937) means; Standard and Onyx; the 25 count.
- Deliveroo: the 35% commission figure; and the deck conflicts with `work-history.md` (title Lead vs Senior,
  seven vs six Hub milestones, team size breakdown, the 15% attribution, the named-restaurant quote).
  See `deliveroo-shot-list.md`.
- Vega: README and `vega.md` still say screens are redacted, but client and person names are kept on screen
  by decision. One of them needs updating.
