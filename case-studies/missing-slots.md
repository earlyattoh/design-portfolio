# Image slots: what is in Framer, what is missing

Updated 2026-11-18. Sources: `vega-shot-list.md`, `deliveroo-shot-list.md`, `renmoney-shot-list.md`.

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

## Renmoney (12 of 19 slotted; 7 not)

All frames came from the main file's page 143:10 "Graveyard [it's here]" (the R3.0 redesign), exported
2026-11-18 at 2x and viewed before slotting. Sequences are composed into one image per figure.

| Slot | What it should show | Status | Notes |
|------|---------------------|--------|-------|
| 1 | The original 2020 loan application with the drop-off point marked | Not slotted | The three "select terms" nodes exported as 233x21 text labels, not screens. The loan frames I have are the older Android style and show no compliance step. Needs the real compliance screen id (Lending Graveyard 1283:2) and a drop-off marker drawn from your text |
| 2 | ID verification, eleven frames | Slotted | Eleven frames: document type, three capture states, check quality, two selfie states, check quality, verify, confirmation |
| 3 | Quality check and retake states | Slotted | The document and selfie "Check quality" screens, each with a retake action |
| 4 | Home, wireframe under and shipped over | Not slotted | The frame I exported as the wireframe is an onboarding story screen, not a home wireframe. Needs the real wireframe frame. The shipped R3.0 home is exported |
| 5 | Three home directions | Slotted | Three Android-style home variants. One was named "gradient" in Figma but has no gradient, so check the caption |
| 6 | Sign up, five frames | Slotted | Number, confirm code, verifying, create password, password valid. Matches the caption exactly |
| 7 | Create a savings goal, seven frames | Slotted, with a flag | Three goal choices, target, keypad, monthly amount, created. The Vacation card reads "Over 100 miliion Indonesians" (a typo in the source copy). Fix the source or crop before publishing |
| 8 | Savings goal states: in progress, reached, empty | Not slotted | The goal-reached frame is washed out under an overlay, and there is no empty state |
| 9 | Send money, six frames | Slotted | Menu, amount, confirmation, processing, sent (five steps). The caption lists "recipient" where the first frame is the payments menu |
| 10 | Loan application, six frames | Slotted | Offer summary, PIN, processing, receipt, home with active loan. Older Android style, 2021 dates |
| 11 | Activity and spending reports | Slotted | Monthly totals, trend, category breakdown, category detail with transactions |
| 12 | Card request, five frames | Slotted | Benefits, two tier frames (Ren Standard), delivery, request sent. The tier frames name **Ren Standard** and **Ren Onyx** in the app |
| 13 | ATM finder | Slotted | Searching, nearby list, directions |
| 14 | Linked accounts and cards, with unlink and primary payment states | Slotted | Matches the caption exactly: primary badge, unlink account, "set as primary payment method" |
| 15 | The eight agreed constraints beside two card variants | Slotted | Brief image (eight requirements plus five agreements) above Card 28 and Card 82, front and back |
| 16 | The 25-direction card exploration grid | Not slotted | A 21-card art spread is exported (2048x1366), but the caption says 25 and I could not confirm that count |
| 17 | Shipped tiers: Ren Standard and Ren Onyx, front and back | Not slotted | The app names the tiers (Standard is the blue "Ego. Owo. Kudi. Money." card, Onyx is black). The black wave cards (Card 28 and 82) may be Onyx. You to confirm before this is captioned |
| 18 | Component library screens | Not slotted | Only the Bloom cover is exported. The component pages are unopened |
| 19 | Documentation screens | Not slotted | A measuring kit and design principles text, not documentation screens |

Pages still unopened (call limit earlier): Archive, User journey and Junk in the main file; five pages of
Mobile 2.1; all 35 pages of Mobile 3; most of Bloom.

## Facts to confirm (not images)
- Renmoney: what the score line "Card1 - 4 Card2 - 5 ..." (cards file 1:2937) means; Standard and Onyx; the 25 count.
- Deliveroo: the 35% commission figure; and the deck conflicts with `work-history.md` (title Lead vs Senior,
  seven vs six Hub milestones, team size breakdown, the 15% attribution, the named-restaurant quote).
  See `deliveroo-shot-list.md`.
- Vega: README and `vega.md` still say screens are redacted, but client and person names are kept on screen
  by decision. One of them needs updating.
