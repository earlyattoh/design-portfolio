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
Unviewed leads: xL4Xz 1:182169 "Reject with reason" (best slot 8 UI), xL4Xz 1:41792 flow
nodes for a rejected subscription, xL4Xz 1:8067 contacts permissions drawer, KqNWK Settings
483:81966, User Access 483:78941 and 732:109562, Set roles 441:90848 (found by name only).
Not yet covered because of the call limit: V1 file pages 2:81320, 0:1, 2:150895, 2:220884,
2:159696, and uJ4tg pages 1:3, 0:1, 13:8055, 13:8056, 254:43859. uJ4tg shares the page names
of KqNWK but its contents have not been compared.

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
