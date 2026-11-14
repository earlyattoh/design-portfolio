# Vega shot list

Source: the `[IMAGE n]` slots in `vega.md`. Files go in `assets/vega/` (gitignored), named
`NN-slug.png`, exported at 2x. Survey done 2026-11-05 across the six Figma files supplied.

Files, by short key (first 5 characters of the Figma file key):
- **KqNWK** is the main V2 file. Current work is on the OpsWorkbench page (481:74819).
- **GlZsX** is the V1/V2 file. Its page 0:1 holds a V1 set and a V2 set.
- **p1wEU** is the older V1 file.
- **xL4Xz** has the same structure as GlZsX (not exported separately).
- **uJ4tg** returned the same pages as KqNWK, so treat it as an alias until checked.
- The Figma Make Kanban link cannot be read by the tools.

Status: `todo` until the file exists in `assets/vega/`.

| # | Slot | Best source | Verdict | Status |
|---|------|-------------|---------|--------|
| 1 | Six teams to one subscription | KqNWK 483:80799 Subscriptions - Overview (approval history lists all six teams) | Source data only. Draw the diagram | todo |
| 2 | Linear vs parallel | GlZsX 1:115135 Closed-end fund approval process (11555x2418, parallel primary then secondary approvers, maker-checker) | Real flowchart. Needs a zoomed crop. No linear contrast frame, so draw that half | todo |
| 3 | Annotation toggle, V1 under, V2 over | V2: KqNWK 11672:60281 (Tasks) with 483:80799 (drill-down). V1 Kanban: none found | Blocked on a V1 Kanban source | todo |
| 4 | Permissions matrix | Nearest: KqNWK 441:90887, investor roles by permission | Wrong kind (investor roles, not review teams by document type). Not usable as is | todo |
| 5 | Maker-checker sequence | KqNWK 7060:173561, 7060:173871, 7060:174192 (Reject or Approve, Processing, Approved) | Good. 3 frames. No explicit lock state | todo |
| 6 | Tasks view | KqNWK 11672:60281. GlZsX 1:98427 is a single department's queue (Tax) | Good. Extra frames for a sequence: KqNWK 568:116261, 7060:171644; GlZsX 1:108826, 1:110002, 1:109395 | todo |
| 7 | Funds view | KqNWK 483:79739, 483:78096, 483:80736, 483:80799 (fund to closing to subscription) | Good. Maker-checker shows only as a "waiting for checker review" line | todo |
| 8 | Rejection flow | KqNWK 703:113482 and Components 759:161324 Submit review options | Reject UI with required reason only. No post-rejection state | todo |
| 9 | Expired deadline | none | Gap. Nothing shows a deadline passing | todo |
| 10 | Missing documents | KqNWK 1013:146915 Funds - Operations - Issue Document | Fund-level document request. Does not name a blocked team | todo |
| 11 | Insufficient permissions | none | Gap. No denied state | todo |

## Second pass (2026-11-13)
Confirmed empty: Graveyard and "----" in KqNWK; Cover holds only a thumbnail; the V1 file's
Apollo, Carlyle and two separator pages. Confirmed different: xL4Xz is its own file with two
flow-map pages (section per team, plus registered, closed-end and evergreen processes).
Still nothing for slots 3, 9, 11, a six-team permissions matrix, or a post-rejection state.
Slot 10 is still only the fund-level document screen (KqNWK 1013:146915).
Access note: the files now live in the Project Gather folder of the Selar + Spec Work (Rev)
team, which lifted the Figma call limit. Copies to use: V2 Carlyle copy (KqNWK, unchanged key),
Vega Workbench copy (GlZsX), Apollo update copy (uJ4tg), plus new copies Early Subscriptions
(COLL7) and V1 Apollo (kHlRw).

## Third pass (2026-11-13), all pages of all six files that the tools can read
Nothing new for slots 3, 4, 9, 10 or 11. The V1 Apollo copy has no Kanban or board anywhere.
- Slot 3: no board in any file. Nearest is the Closings stage strip in uJ4tg 3024:175224 (five
  stages above a table). The Kanban has to come from the Make file (user exports it).
- Slot 4: no six-team by document-type matrix. Only contact permission grids (COLL7 1:8067),
  investor role tables (KqNWK 441:90887), flat user lists. Dept Tag KqNWK 714:57855 supplies the
  six team names and colours. GlZsX 1:191649 is a restricted view showing only Wire
  Instructions, the nearest picture of "a team sees its slice".
- Slot 8: the rejection step is real. GlZsX 1:184389 Rejection Confirmation modal (reason box,
  Confirm rejection) sits inside the actions menu frame 1:182731. COLL7 1:182169 is a
  questionnaire tab, not a reject state. Nothing shows who rejected or the state afterwards.
- Slot 9: only task due dates reading "Yesterday" or "8 days ago" (kHlRw 2:87333). No expired
  state.
- Slot 10: only a text string. Slot 11: no denied state. Closest, KqNWK 7060:173561 (Treasury
  wire review).
- Not checked: about 500 Reference frames in GlZsX and COLL7 (keyword hits only), the Permissions
  cell and Subscription deadline components (GlZsX 1:168685, 1:204311), uJ4tg Presentation Assets
  Knowledge Base and Events frames, and the V2 file's remaining OpsWorkbench top-level frames.

## Redaction before any export
- Decision (2026-11-13): the client names and the person names on screen stay as they are, no
  scrubbing. `README.md` and `vega.md` still say screens are redacted, so one of them needs
  updating to match.
- Context: every V1 and V2 screen carries a client name (logo, fund names, an email, a case title).
  Slots 5 to 7 are affected most. This conflicts with the "cleared 2026-09-30, data is
  dummy" note in `vega.md` open item 5, so confirm what exactly was cleared.
- The Initial close and Closings frames (KqNWK 483:80736, GlZsX 1:101204) show four
  real-looking person names.
- No photo faces were found, only initial avatars.

## Gaps that need a decision, not a guess
- Slots 9 and 11 do not exist as designs. Options: leave them out and say so in the
  case study, or design them. Nothing gets mocked up as if it shipped.
- Slot 3 needs the V1 Kanban from the Figma Make file or from a screenshot.
- Slot 4 needs the team by document type matrix, or the slot is cut.
- Slot 8 and slot 10 are partial.

## Volume (rubric check 9)
Slot 5 is a three-frame sequence already. Slots 6 and 7 can become sequences from the
extra frames listed above, which is the cheapest gain.

## Tooling note
The Figma plan's MCP call limit was reached during the survey. Exports may need to wait
for it to reset, or be done by hand from Figma (select frame, export at 2x).

## Exported (2026-11-13)
Files are in `assets/vega/` (gitignored, so local only). Product screens are 3456x2234 (2x). The
flowchart is 8000x1718 (0.69x, the frame is 11555 wide). The modal is 1620x1071 (3x). The
screens captured with the screenshot tool (08a, 04x, 07e, 07f, 06b) are 1728x1117 (1x), because
that tool will not scale past natural size. Re-export at 2x with the download tool if needed.

| Slot | Files | Source frames |
|------|-------|---------------|
| 2 | 02-approval-process-flowchart.png | GlZsX 1:115135, the parallel half only; draw the linear contrast |
| 4 (support) | 04x-restricted-view-wire-instructions.png, 04y-dept-tags.png | GlZsX 1:191649, KqNWK 714:57855; not the matrix itself |
| 5 | 05a-maker-checker-pending.png, 05b-...-processing.png, 05c-...-approved.png | KqNWK 7060:173561, 7060:173871, 7060:174192 |
| 6 | 06-tasks-view.png, 06b-tasks-filtered-mentioned.png | KqNWK 11672:60281, 568:116261 |
| 7 | 07a-funds-view, 07b-closings-expanded, 07c-initial-close, 07d-subscription-overview, 07e-documents-tab, 07f-activity-log | KqNWK 483:79739, 483:78096, 483:80736, 483:80799, 703:112437, 714:55298 |
| 8 | 08a-actions-menu-reject-with-reason.png, 08b-rejection-confirmation-modal.png | GlZsX 1:182731, 1:184389 |

Slots 1, 3, 9, 10, 11 have no export: no suitable frame (3 is the Make file export, 9 and 11
are with the user). Frames 05a to 05c and 07c carry the client names on screen, per the
decision above.

## Deck pass (2026-11-13)
Source: the Chronicle deck "Portfolio Prezi: Vega & Deliveroo" (22 slides; Vega is slides 1 to 12,
Deliveroo 13 to 22). The PDF copy in `assets/vega/` is an older 20 page export, so the live
deck was used. Chronicle's PDF export (21 pages, `assets/vega/_prezi/deck-2026-11-13.pdf`) was rendered at 2268x1275 per page and the regions below were cropped from it, so they are sharp and carry no watermark. Rendering tool: `assets/vega/_prezi/node/render.mjs` (pdf-to-img). The earlier 1x browser captures were replaced.

| Slot | File | Deck slide | Notes |
|------|------|------------|-------|
| 1 | 01-six-teams-one-subscription.png | 4 | Six team boxes converge on one Subscription card, "Linked only by email + Excel". Native deck graphic. 1300x510 |
| 2 | 02b-linear-vs-parallel-reframe.png | 6 | "The Reframe" card: four grey linked boxes versus six orange parallel blocks. 700x740. The rest of slide 6 is a call recording with a named Apollo employee's face: not captured, do not use |
| 3 | 03a-kanban-v1.png (user export, 2610x1684) | 7 | V1 board: In Review, Approved, Rejected. Same tasks as the V2 Tasks table, so the toggle lines up. Scale to match the V2 frame |
| 5 (text) | 05x-maker-checker-text-deck-slide9.png | 9 | Four step maker-checker flow (proposes, pending locked, checker approves, applied and logged). 800x700. Pairs with the three Figma frames for slot 5 |
| 4 | 04-permissions-matrix-deck-slide9.png | 9 | Matrix is four teams (Tax, Treasury, Compliance, Funds Counsel) by three document types (Tax forms, Wire Instr., Legal docs). 820x790 |

Gaps this changes: slots 1 and 4 now have a source. Note the case study says six teams and the
deck matrix shows four, so either redraw with six rows or keep it as shown and say "four of the
six teams" in the caption. Slots 9, 10, 11 are not in the deck (slides 1 to 12 have no
rejection, expired-deadline, missing-document or denied state). Slot 3 V2 side is slide 8
(screens, not needed, use the Figma frames).
Slide 10 is a case dashboard (the case study flags the Salesforce one as cut: check which this
is). Slide 11 is the Tasks and Funds views already exported from Figma.

Slot 10 in the deck (slide 10, the case dashboard): decision, keep it cut. Deck slides 1 to 12 contain no rejection, expired, missing-document or denied state.

## Slotted in Framer (2026-11-14)
Slots 1 to 7 are uploaded and set in the Work CMS item "vega" (unpublished). Composed images are in
`assets/slotted/` (gitignored), with the Framer URLs in `assets/slotted/framer-manifest.json`. Slot 5 is
three frames stacked, slot 7 three frames stacked, slot 3 uses the overlay field for V2. Slots 8 to 11
are not slotted. See `missing-slots.md`.
