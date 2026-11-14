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

| Slot | What the slot should show | Status | What exists / where to look |
|------|---------------------------|--------|------------------------------|
| 1 | The original 2020 loan application with the drop-off point marked: the compliance step the regulator required, where completion stalled (about 60% finished) | Partial | The original flow exists (calculator, details, offer). The compliance step and drop-off marker are not identified |
| 2 | ID verification, eleven frames in sequence: document type, capture, quality check, retake, selfie, confirmation | Partial | Pieces only (BVN, document upload, selfie). No run |
| 3 | Quality check and retake states: capture quality checked before submission so the retake takes seconds | Partial | Only a face-capture failure modal |
| 4 | Home, wireframe under and shipped over, same size so a toggle lines up | Gap | Look on the page named "it's here" and in Dashboards, wireframes, rough designs |
| 5 | Three home directions side by side and what each prioritised | Gap | As slot 4 |
| 6 | Sign up, five frames: number, OTP, verification, password with live validation | Partial | Real flow is email, password, BVN, OTP, selfie, PIN. Caption must match the frames |
| 7 | Create a savings goal, seven frames: goal type, target, monthly amount, confirmation | Partial | Closest set starts at "Name your Smart Goal". Seven not confirmed |
| 8 | Savings goal states: in progress, reached, and the empty state before any goal | Partial | In progress and reached found. No empty state |
| 9 | Send money, six frames: recipient, amount, confirmation, processing, sent | Partial | Two sets. Processing and sent not identified |
| 10 | Loan application, six frames: offer summary, PIN, processing, receipt, active loan | Partial | Offer, PIN, loading, receipt found. No active-loan screen |
| 11 | Activity and spending reports: monthly totals, trend, categories, transaction detail | Gap | Only transaction list and history |
| 12 | Card request, five frames: benefits, tier, delivery option, confirmation | Partial | Request, customise, confirm, PIN, sent. No benefits, tier or delivery steps |
| 13 | ATM finder: searching, nearby list, directions | Gap | Nothing |
| 14 | Linked accounts and cards, with unlink and primary payment states | Gap | Only block/unblock and saved-card payment frames |
| 15 | The eight agreed card constraints (chip and contactless mark, foil, strips, matte finish and so on) beside two card variants | Gap | No frame lists them. Needs the list from the user |
| 16 | The 25-direction card exploration grid, using Nigerian and African art as the visual system | Partial | A tiled art grid and numbered sets. No single 25-card frame |
| 17 | Shipped tiers: Ren Standard and Ren Onyx, front and back | Partial | Two black matte cards, not labelled as the tiers. User to confirm which is which |
| 19 | Documentation screens for the component library | Partial | A measuring and grid kit, not documentation screens |

## Facts to confirm (not images)
- Renmoney "safebank" branding on the guerilla-test winner card: check against what shipped.
- Deck vs `work-history.md`: Deliveroo title (Lead vs Senior), Hub milestones (seven vs six), team
  size breakdown, the 15% attribution, the named-restaurant quote. See `deliveroo-shot-list.md`.
- Renmoney Standard and Onyx names.
