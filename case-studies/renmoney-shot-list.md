# Renmoney shot list

Source: the `[IMAGE n]` slots in `renmoney.md`. Files go in `assets/renmoney/` (gitignored), named
`NN-slug.png`. Survey done 2026-11-14 across the five Renmoney copies in Project Gather. Nothing
exported yet: most sequences are not confirmed, so the exports wait on the decisions below.
Redaction: cleared 2026-09-30, faces are the user's own and the ID names are fake.

Files, by short key (first 5 characters of the Figma file key):
- **K9Kum** "Renmoney Mobile 2.1 (Copy)": 2020 to 2021 era. Pages Onboarding, Loans, Target Savings,
  Fixed Deposit, Save Easy, Plans. Only Loans and Onboarding were opened.
- **0cPWz** "v3 mobile renmoney 2022 (Extu) (Copy)": newest and fullest (Loan, Save, Payments, Cards,
  Dashboards, Onboarding, Components, Error State Modals). Many frames labelled Renflex / Insta Loan.
- **DzMPS** "Renmoney Mobile 3 (Copy)": oldest flows (Loan Onboarding v1 and v2) plus a Material kit.
- **7anR3** "Renmoney - Bloom (Copy)": component library only, no app screens.
- **25FjB** "cards (Copy)": card design work only, one page.

## Watch this first: dates
`renmoney.md` says Jul 2020 to Nov 2021 and the era note says the work shipped in 2020 and 2021.
The fullest file is named "v3 ... 2022", and its newest frames (Send Money 15606:*, Loan
10725:* and 15981:*) are a "NEW 2022 set". Anything made after Nov 2021 must not be shown as
this role's work. Confirm which frames date from the tenure before they are exported.

| # | Slot | Best source | Verdict | Status |
|---|------|-------------|---------|--------|
| 1 | Original loan flow, drop-off marked | 0cPWz none. DzMPS "Flows - Loan Onboarding v1" (page 723:4) and "v2" (page 422:0), 360x640 frames | The flow exists (calculator, create account, personal, employment, account details, provisional offer). No frame has a compliance step, drop-off marker or 60% anywhere. Do not label any frame as the compliance step: the drop-off must be drawn or annotated from the case study text | partial |
| 2 | ID verification, eleven frames | 0cPWz Onboarding: BVN 787:14793, BVN OTP 787:14627, Face Selfie 1000:149, others. Document upload 1511:29159, 1511:29166, 10719:91037, 10719:91058. NIN frames 2283:39797, 2335:40578, 10975:91793 | No document type to capture to quality to retake to selfie to confirmation run exists, and no eleven-frame run. Pieces only | partial |
| 3 | Quality check and retake | 0cPWz Error State Modals (14283:114325): "3D" facematch 14283:114450, 14283:115001 ("No face captured") | A face-capture failure modal, not a document quality check or retake. The caption's claim (quality checked before submission) is not shown | partial |
| 4 | Home, wireframe under, shipped over | none | Not in Bloom or cards. Look in 0cPWz Dashboards (36:0) and the unopened Wireframe/rough pages in K9Kum | gap |
| 5 | Three home directions | none | Same as 4. Dashboards 2 (2190:37681) and Mockups unopened | gap |
| 6 | Sign up, five frames | 0cPWz Onboarding: Email 787:14419/14605, Password incomplete 787:14758, complete 712:141098, BVN 787:14793, OTP 787:14627 | Live password checklist exists (8 characters pass, special character fail). The flow is Email, Password, BVN, OTP, selfie, PIN, not "number, OTP, verification, password". Caption needs to match the frames | partial |
| 7 | Create a savings goal, seven frames | 0cPWz Save (50:26): Define Target 14746:112535, Confirmation 213:1612, Created 14749:115751 and 14746:112956, payment method 14749:115503, 14749:115547, 14749:115591 | Closest ordering only. The first step is "Name your Smart Goal", not goal type then target then monthly amount. Seven frames not confirmed | partial |
| 8 | Savings goal states | 0cPWz Save: In progress "Trip to Dubai" 16379:124221 (also 15428:141596, 4701:90273), Goal reached 4701:90084 | Two of three found. No empty-goals state: the zero-state frames are dashboards, not savings | partial |
| 9 | Send money, six frames | 0cPWz Payments (50:28): 2022 set 15606:122020, 15617:123731, 15606:122078, 15606:122206, 15606:122332. Older set 642:13420, 642:9950, 642:9999, 642:10097, 642:9811, 2283:39969 | Two sets. The 2022 set is outside the tenure (see dates). The older set has recipient, amount, note, PIN, receipt. Processing and sent not identified | partial |
| 10 | Loan flow, six frames | 0cPWz Loan (214:4311): Offer Summary 10719:91372, Enter PIN 10725:91073, Loading 10725:90988, Receipt 10725:91278. Middle set 10353:88328, 10353:88374, 10353:88383 | 10725:91485 is the home dashboard, not an active loan. 15981:126223 is a cancellation reason screen, not the offer. Active loan screen not confirmed. 10725:* ids are the latest set (check dates) | partial |
| 11 | Activity and reports | none | Only Activity - Transactions 213:9382, 213:9406 and History 2362:49. No monthly totals, trend or category charts | gap |
| 12 | Card request, five frames | 0cPWz Cards (22:192): Cards 11460:93020, Customize 11461:94367, Confirm 11460:93142, Enter Pin 11460:93385, Request Sent 11460:93352 | Request, customise, confirm, PIN, sent. No benefits, tier or delivery-option frames. Caption needs to match | partial |
| 13 | ATM finder | none | Nothing | gap |
| 14 | Linked accounts and cards | none | Only Block/Unblock (11213:92668, 11228:92962) and "Saved card" payment frames | gap |
| 15 | Eight constraints beside two cards | none | No frame or text lists the eight requirements. The constraint list has to come from the user or be drawn from the case study text | gap |
| 16 | 25 card exploration grid | 25FjB "renmoney" page: art grid image 637:4502 (4096x2731, also 638:10077, 637:7529); concept cards "Card 1" to "Card 12" (frames 1:2885 to 1:2932); art cards "xCard 1" to "xCard 24" (1:9711, 1:10354, 1:10258 and others) | No single frame holds 25. The art grid is a dense tiled spread, a good stand-in. 25 distinct directions are not confirmed | partial |
| 17 | Shipped tiers, Standard and Onyx, front and back | 25FjB "Card 28, Front & Back" 703:4085 (2396x726), "Card 82, Front & Back" 703:4086 (2410x726); presentation frames 708:4315, 709:4956, 711:5158, 708:4352 | Two black matte cards. Nothing in the file is labelled Ren Standard or Ren Onyx, so which is which is unconfirmed. Back shows the cardholder name "Ann Abubakar" (fake) | partial |
| 18 | Component library screens | 7anR3 Bloom: Cover 1040:33448 (1920x960), Components 01 Buttons 0:11224, 02 Forms 0:13492, Dropdown 0:18324, Tables 0:18850 | Strong. A real library with Normal/Hover/Active/Disabled states. Marked "WORK IN PROGRESS", version 1.0. 0cPWz Components (2:2906) is the older, smaller library. Nothing in either file proves "three squads" | have |
| 19 | Documentation screens | 7anR3 Addons (0:22741), Grids (0:6064); 0cPWz Components has redlines and three design principles | Documentation kit (spacing measures, notes, Material and Bootstrap grids), not documentation screens | partial |

## Other things to resolve
- **"safebank":** the only winner marker, 25FjB 704:4225 "Card Winner - Guerilla testing", shows a black card
  branded "safebank", with a green renmoney variant beside it. Check against what shipped before any caption
  says which card won.
- **Card test scores:** text node 1:2937 reads "Card1 - 4 Card2 - 5 ... Card12 - 3". It looks like per card
  rankings but its meaning is unconfirmed. Do not quote it.
- **Unopened pages that could close gaps:** 0cPWz More (213:4107, saved but unparsed), Lending 2, Savings
  duplicate, Onboarding v3.0.1/2/3, Notifications, Mockups, Offer page iterations, Archive; K9Kum Target
  Savings, Fixed Deposit, Save Easy, Plans, Dashboard, More, rough designs; DzMPS User Journey, Mockups, Web Draft.
- **Open item 2 in `renmoney.md`:** export the component and documentation screens (18, 19). Bloom covers 18.

## Needed from the user
1. Which frames date from Jul 2020 to Nov 2021, or the intended source for each flow.
2. Slots 11, 13, 14 and 15: do they exist elsewhere, or are they cut?
3. The compliance step and drop-off marker for slot 1: is there a screenshot of the original?
4. Ren Standard and Ren Onyx: which frames are they?
