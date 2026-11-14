# Missing and partial image slots, all case studies

Updated 2026-11-14. Source: `vega-shot-list.md`, `deliveroo-shot-list.md`, `renmoney-shot-list.md`.
"Gap" means no frame found. "Partial" means something exists but not what the slot needs.
Tick a row off here and in the shot list when the file is in `assets/<project>/`.

## Vega

| Slot | What the slot should show | Status | What exists / where to look |
|------|---------------------------|--------|------------------------------|
| 4 | Permissions matrix: the six review teams (Tax, Treasury, Investor Services, Compliance, World Sky, Funds Counsel) by document type, each cell what that team can see or do | Partial | Deck slide 9 matrix has four teams by three document types (Tax forms, Wire Instr., Legal docs). Needs six rows, or a caption saying four of six |
| 8 | Rejection flow: what the submitting team sees after a rejection (what was rejected, by whom, why) and the subscription's state afterwards | Partial | Only the rejecting step (modal with reason box) exists |
| 9 | Expired deadline: closing date passes mid-review. The subscription says so plainly and shows what happens next | Gap | Not in Figma or deck slides 1 to 12 |
| 10 | Missing documents: one document missing blocks one team while others carry on. The state names the blocked team and the item | Gap | Only a fund-level "Missing documents? Submit a request" text |
| 11 | Insufficient permissions: Tax attempting an action outside its role scope. The state tells Tax why, instead of hiding the control | Gap | Nothing. The Treasury maker cannot self-approve per a demo annotation, but it is not drawn |
| 3 | V1 Kanban | Have | `03a-kanban-v1.png` (user export). Needs matching to the V2 frame size |

## Deliveroo

| Slot | What the slot should show | Status | What exists / where to look |
|------|---------------------------|--------|------------------------------|
| 1 | The partner tablet during dinner rush: orders expected, no rider assigned | Partial | Stand-ins only: two tablets on a sky background (deck), an empty-queue tablet frame (Figma). A real mid-service photo or a full tablet frame with orders would replace them |
| 2 | Failed dense iteration (under) and the shipped one-tap version (over), same device and size so a toggle lines up | Partial | Failed is phone-sized (deck crop). Shipped phone frames exist in Figma. No Figma frame labelled as the failed version |
| 5 | Banner priority logic: one banner slot, override order no internet, then low battery, then server down, then server up. Confirmations clear after twenty seconds | Gap | Only a reference board ("Tablet Logic") without the override order. Needs the four banner states, ideally as four frames |
| 7 | Blocked request: requesting riders outside opening hours cannot work, and the message says how to fix it | Gap | Auto-off modals exist (slot 6), but not a blocked request error |
| 8 | First-time-use flow with localisation keys and developer notes in place, plus copy changes logged as from and to pairs, evidencing five markets | Gap | A localisation tag card and some frames with key labels only. Needs an annotated flow |
| 12 | Hub progression: new partner, partner after ten orders, delivery master. Same surface, different Hub | Gap | Not in the file |
| 13 | Partner archetypes: single site up to enterprise brand HQ, four org shapes, one Hub | Partial | Four shapes exist as loose layers. One reads "Enterprise e.g. McDs, Subway etc": do not use chain names |
| 11 | Milestone ladder: six milestones translated into four Hub stages | Partial | Six-milestone pyramid exists. The translation to four stages is text only |
| 4, 10 | Five-systems diagram, impact view | Deck only | Crops from the deck. No Figma source |
| to check | "A 35% commission fee applies..." on the T&Cs screen | Check | Figure not in `work-history.md`. Confirm before any caption repeats it |

## Renmoney

Most of this case study lives on one page: 0cPWz page 143:10 "Graveyard [it's here]" (the R3.0 redesign).
The rows below are what is still missing or partial after that page was mapped (by name; not yet viewed).

| Slot | What the slot should show | Status | What exists / where to look |
|------|---------------------------|--------|------------------------------|
| 1 | The original 2020 loan application with the drop-off point marked: the compliance step where completion stalled (about 60% finished) | Partial | The flow and the regulator wording exist (Lending Graveyard 1283:2, note "The CBN and CPC require information...") but no drop-off marker or 60% figure. Mark it up from the case study text |
| 3 | Quality check and retake states | Partial | A "Check quality" frame (1051:17329) exists. No retake frame |
| 4 | Home, wireframe under and shipped over, same size | Partial | Frames named WF1.0 to WF1.2 exist but at different sizes from the shipped home. View them |
| 8 | Savings goal states: in progress, reached, and the empty state | Partial | In progress and reached exist. No empty-goals state |
| 9 | Send money, six frames | Partial | Five steps found, sixth unclear |
| 10 | Loan application, six frames | Partial | Five found (offer, PIN, waiting, receipt, active loan) |
| 11 | Activity and spending reports: monthly totals, trend, categories, transaction detail | Partial | Three frames incl. "Show per Category". Monthly totals/trend and transaction detail not confirmed |
| 14 | Linked accounts and cards, with unlink and primary payment states | Partial | Four Bank & Cards frames. Unlink states exist in the older Mobile 2.1 file. Primary state not confirmed |
| 16 | The 25-direction card exploration grid | Partial | A tiled spread and about 15 art cards plus 12 concepts. No clean 25. User to confirm the count |
| 17 | Shipped tiers: Ren Standard and Ren Onyx, front and back | Partial | Black wave cards (Card 28, 82) and a white card, unlabelled. User to confirm which is which |
| 19 | Documentation screens for the component library | Partial | A measuring kit and design principles text, not documentation screens |
| now covered | 2, 5, 6, 7, 12, 13, 15 | Have (ids) | See `renmoney-shot-list.md`. Exports waiting on the Figma tool-call limit |

## Facts to confirm (not images)
- Renmoney score text "Card1 - 4 Card2 - 5 ..." (25FjB 1:2937): what do the numbers mean?
- Deck vs `work-history.md`: Deliveroo title (Lead vs Senior), Hub milestones (seven vs six), team
  size breakdown, the 15% attribution, the named-restaurant quote. See `deliveroo-shot-list.md`.
- Renmoney Standard and Onyx names.
