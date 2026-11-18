# Renmoney shot list

Source: the `[IMAGE n]` slots in `renmoney.md`. Files go in `assets/renmoney/` (gitignored), named
`NN-slug.png`. Surveyed 2026-11-14 across the five Renmoney copies in Project Gather, then swept
page by page. Nothing exported yet: the Figma tool-call limit (Full seat, Pro plan) was reached
during the sweep, so exports and screenshots of the key page wait for it to reset.
Redaction: cleared 2026-09-30. Faces are the user's own and ID names are fake.
Dates: settled. The "2022" in "v3 mobile renmoney 2022" is the collation year; every frame counts
as tenure work (Jul 2020 to Nov 2021).

Files, by short key (first 5 characters of the Figma file key):
- **0cPWz** "v3 mobile renmoney 2022 (Extu) (Copy)": the main file, 38 pages. Holds the key page below.
- **K9Kum** "Renmoney Mobile 2.1 (Copy)": 2020 to 2021 era, 26 pages (Fixed Deposit, Target Savings, Save Easy,
  Nano Loan, Prototype, More). Some pages are marked as dropped.
- **DzMPS** "Renmoney Mobile 3 (Copy)": oldest loan flows (v1, v2) plus a Material kit. 35 pages, none opened yet.
- **7anR3** "Renmoney - Bloom (Copy)": component library, called "Bloom" on its cover and "RENCORE V2.0" on the logo sheet.
- **25FjB** "cards (Copy)": card design, one page.

## The key page: 0cPWz page 143:10 "Graveyard [it's here]"
About 941 top-level nodes. Not old work: it holds the "R3.0" redesign (375x812 frames, sky-blue home),
laid out as a labelled grid at roughly x -26867 to -19295, y -23858 to -10535. Higher node IDs (3005,
3074, 3079, 3125, 3145, 3193) are later edits layered on the 1023 and 1051 ids. Sibling pages:
1283:2 "Lending Graveyard [here too]" (the 2020 lending flow) and 799:0 "Graveyard - Annex" (home
explorations and a reserve-card flow). Mapped from frame names and sizes only: **no screenshot of this
page has been taken yet** apart from two frames viewed (R3.0 Home 3079:41675 and ID capture 1051:17250).

| # | Slot | Frames (in order) | Where | Verdict | Status |
|---|------|-------------------|-------|---------|--------|
| 1 | Original loan flow, compliance step | "Select Loan Terms" 1283:251, 1283:314, 1283:377; Loan Amount 1283:1048; Calculator 1283:955; bank link Okra 1283:657 and Mono 1283:669; Offer 1283:1150; credit check 1283:639 | 0cPWz 1283:2 | The 2020 flow. Note 1283:1148 reads "The CBN and CPC require information to be passed on to the customers in the clearest way possible", which is the regulator wording behind the case study. Several screens carry "By selecting 'Continue' you agree to the terms" and "By proceeding you give us permission to collect financial information and run credit checks". No drop-off or 60% marker, so the marker is drawn or annotated from the case study text | partial |
| 2 | ID verification, eleven frames | 1051:16519, 1051:16761, 1051:17083, 1051:17174, 1051:17250, 1051:17329, 1051:17399, 1051:17475, 1051:17551, 1051:17619, 1051:17865 | 0cPWz 143:10 | Exactly eleven. Supersedes the older set on 213:4108 Account Management (1211 to 1222). 1051:17250 is passport capture (viewed) | have (ids) |
| 3 | Quality check and retake | 1051:17329 "Check quality" (review); older 213:4948, 213:5231 | 0cPWz 143:10, 213:4108 | A quality-check frame exists inside the eleven. No frame named retake | partial |
| 4 | Home, wireframe under and shipped over | WF1.0 1023:17639 (360x720), WF1.1 1023:17664, WF1.2 1023:17682 (360x812) against R3.0 Home 1023:16685 and 3079:41675 (375x812) | 0cPWz 143:10 | Named "WF" but sizes differ and none were viewed. Check they are real wireframes. A common size is needed for the toggle | partial |
| 5 | Three home directions | Dashboard: Simple 799:1 (frame 799:1178), Simple with gradient 799:4 (799:252), Large card text exploration 799:7 (799:1431); also Lively with gradient, Clean, Clean - Dark 799:2567 to 799:2573 | 0cPWz 799:0 | Three real variants, set in two rows. Viewed | have |
| 6 | Sign up, five frames | 1013:16261, 1013:16332, 1013:16403, 1013:16487, 1013:16580 | 0cPWz 143:10 | Number, confirm number, verifying, create password, filled. Live password validation not confirmed. Older set: Onboarding 0:1 (Phone 999:3092, OTP 999:3154, BVN 787:14793, Password 787:14758 and 712:141098) | have (ids) |
| 7 | Create a savings goal, seven frames | 3005:46257, 3005:46330, 3005:46424, 3005:46508, 3005:46619, 3005:46694, 3005:46815 | 0cPWz 143:10 | Emergency, New Home, Vacation, Target, Set Amount, Confirmation, Created. Exactly seven | have (ids) |
| 8 | Savings goal states | In progress 3005:45610, 3005:45786; reached 3005:46051; list 3005:45461 | 0cPWz 143:10 | No empty-goals state. Zero State NTB frames are dashboards (2373:41119, 14928:117240, 15440:124178). Ask whether a goals empty state exists | partial |
| 9 | Send money, six frames | recipient 642:12270 (later 1096:16634, 1097:44611); amount 642:12471; confirm 642:12536 (later 1097:44881); processing 642:12644; sent 642:12772 (later 1097:44994) | 0cPWz 143:10 | Recipient, amount, confirm, processing, sent: five distinct steps. Sixth not identified (the "later" duplicates may fill it) | have (ids) |
| 10 | Loan flow, six frames | Offer summary 3125:74888, Enter PIN 3125:74657, Waiting 3125:74613, Receipt 3125:74681, Active Loan 3125:74690 | 0cPWz 143:10 | Five found; processing is likely "Waiting". Also Loan page 214:4311 sets 10725:* and 13953:* | have (ids) |
| 11 | Activity and reports | 642:12844, 642:13036, 642:13254 ("Show per Category") | 0cPWz 143:10 | Three frames. No monthly totals/trend or transaction-detail frame confirmed | partial |
| 12 | Card request, five frames | 1010:16255, 1010:16256, 1010:16257, 1010:16258, 1010:16259 ("R3.0 Requst Card 1-5") | 0cPWz 143:10 | Exactly five | have (ids) |
| 13 | ATM finder | Searching 642:11961, Result 642:12012, Detail 642:12168 | 0cPWz 143:10 | Result holds the nearby list, Detail is directions | have (ids) |
| 14 | Linked accounts and cards | Settings Bank & Cards 1051:18143, 1051:18293, 1051:18390, 1051:18484; older K9Kum More 3375:0 (edit and delete card/bank states, empty state 4450:24955) | 0cPWz 143:10, K9Kum | Four frames; unlink and primary states not confirmed. K9Kum has the delete/empty states | partial |
| 15 | The eight card constraints | image 101:4062 "image 18" (4074x2509) | 25FjB 0:1 | **Found.** An image of the brief. Eight requirements: coloured Mastercard logo; gold chip on front; white wifi sign on front; silver foil (front or back); "debit" on a front top corner; standard black strip on back; authorised signature strip on back; customer name on back. Plus five "things we agreed on" (big white logo, logo without the blossom, colour options, full colour front and back, matte). Beside two card variants: Card 28 and Card 82 | have |
| 16 | 25 card exploration grid | spreads 637:4502 and 638:10077 (4096x2731, 21 cards each); 15 art cards xCard 1:9711, 1:9867, 1:9964, 1:10066, 1:10162, 1:10258, 1:10354, 906:4142, 101:4063, 101:4219, 101:4316, 101:4418, 101:7671, 101:7767, 101:7863; concept Cards 1 to 12 (boards 1:2885 to 1:2932) | 25FjB 0:1 | No clean 25 grid. About 7 art illustrations plus about 7 typographic and colour directions plus the 12 earlier concepts. A spread image is the best stand-in; the "25" claim in the caption needs the user to confirm the count | partial |
| 17 | Shipped tiers, Standard and Onyx | Card 28 703:4085 (2396x726), Card 82 703:4086 (2410x726); presentation 708:4315, 709:4956, 711:5158 (white card), 708:4352 | 25FjB 0:1 | Black wave-pattern Renmoney cards, front and back. Nothing is labelled Standard or Onyx. 711:5158 is a white card (maybe the second tier). User to confirm | partial |
| 18 | Component library | Bloom cover 1040:33448; Components pages 0:11224 (Buttons), 0:13492 (Forms), 0:18324 (Dropdown), 0:18850 (Tables), 0:19417 to 0:22550 | 7anR3 | Library exists. Only the cover and Logo sheet were screenshotted | have (ids) |
| 19 | Documentation screens | Addons "Measuring & Notes" 0:22741, Grids 0:6064; 0cPWz Design Principles 1179:21448 (three principles), Components redlines | 7anR3, 0cPWz | A measuring kit and principles text, not documentation screens | partial |

## Answers recorded
- **"safebank":** a working or placeholder brand name on card mockups, not a client. The guerilla-test winner
  (704:4225, typographic "Ego. Owo. Kudi. Money.") is branded safebank. The shipped cards are the black
  Renmoney wave cards. So the winner is a tested concept, not what shipped. Unconfirmed whether it shipped.
- **Score text 1:2937** ("Card1 - 4 Card2 - 5 ... Card12 - 3"): no legend found. Do not state a meaning. Ask the user.

## Not yet opened (call limit)
0cPWz: Archive 5594:86740, User journey 13596:106055, Junk 1493:25439, Dashboards 2 and Lending 2 screenshots.
K9Kum: Nano 6759:0, ui kit 256:345, 1st Review 2378:0, app store materials 1640:0, rough designs 2478:0.
DzMPS: all 35 pages (Mockups 3:30020, Flows v1 723:4 and v2 422:0, Material and Android Components,
Guide pages). 7anR3: Grids, Typography, Layer Styles, Icons, Components 01 to 13, Addons.

## Next steps
1. When the Figma limit resets: screenshot page 143:10 in sections to confirm the frame lists above, then
   export the sequences at 2x (about 60 frames) into `assets/renmoney/`.
2. User to confirm: Standard and Onyx, the 25 count, the score text, whether a savings empty state exists.

## Exported and slotted (2026-11-18)
The Figma limit reset and all 78 frames were exported to `assets/renmoney/` (gitignored). Twelve figures
are set in the Work CMS item "renmoney" (unpublished). Composed images are in `assets/slotted/`. Status
by slot is in `missing-slots.md`. Findings from viewing: the R3.0 card-request frames name Ren Standard
and Ren Onyx; the "select terms" nodes 1283:251, 1283:314, 1283:377 are text labels; the wireframe
candidates 1023:17639 to 1023:17682 are onboarding story screens, not a home wireframe.
