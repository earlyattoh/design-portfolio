# Renmoney · Consumer banking, rebuilt

Status: DRAFT. Assembled from the Figma audit and work-history.md. No deck
source for this one, so the narrative here is new rather than ported.

This is the consumer mobile fintech case and the closest thing in the portfolio
to the product the reader works on. It carries more weight than its age
suggests.

---

## Field column

Company · Renmoney
Date · Jul 2020 to Nov 2021
Role · Lead Product Designer
Team · Two designers reporting to me, across three product squads. GAP: name
the engineering and product counterparts.
What I did · End-to-end redesign of the consumer app, design system, team
leadership, product strategy with exec leadership.

## Lead paragraph

Renmoney is a regulated Nigerian lender. Only about 60% of people who started a
loan application finished it, and the drop-off clustered around the compliance
language the regulator required us to show. The money was there, the demand was
there, and the words in the middle were losing people.

## Era note

Placed before the first image, not hidden at the bottom.

This work shipped in 2020 and 2021. It's shown as it was, not restyled.

Rubric check 9 says either the UI holds up or the era is named. Naming it is
the stronger move: it pre-empts the thought without arguing against your own
work, and it makes the 2024 and 2026 work read as progression rather than
inconsistency.

---

## Section 1 · The drop-off was in the language

GAP · How did you establish that the compliance copy was the cause? Analytics,
session recordings, user interviews? One sentence naming the method makes this
section evidence rather than assertion. It's the only weak joint in the page.

[IMAGE 1 · the original loan flow, drop-off point marked]
Caption: The 2020 loan application. Completion stalled at the compliance step.

## Section 2 · Proving identity without losing the person

Identity verification is where a regulated lender loses people. It's also where
the design either builds trust or destroys it.

The flow I built: choose an ID type, capture the document, check the capture
quality before submitting, retake if it fails, capture a selfie, check that too,
confirm, then a clear statement of what happens next and how long it takes.

Quality checking before submission rather than after is the decision worth
naming. A rejection that arrives ten minutes later loses the customer. A
retake prompt that arrives in two seconds doesn't.

[IMAGE 2 · ID verification, eleven frames in sequence]
Caption: ID verification end to end. Document type, capture, quality check,
retake, selfie, confirmation.
[IMAGE 3 · the quality check and retake states]
Caption: Capture quality checked before submission. The retake happens in
seconds, not after a rejection.

REDACTION · These screens use real faces and real-looking identity documents.
Replace with generated or licensed stand-ins before anything is published. This
is the highest-risk asset in the entire portfolio: real ID documents on a
public page is a different category of problem from a client logo.

## Section 3 · From wireframe to shipped

Home went through wireframes, a set of explorations and three numbered versions
before it shipped.

GAP · What changed between them and why? The frames prove iteration happened.
Rubric check 5 wants the reason one version beat another. You were there.

[IMAGE 4 · annotation toggle. Wireframe under, shipped home over]
Caption: Home, wireframe to shipped.
[IMAGE 5 · the home variants side by side]
Caption: Three directions for the home screen. What each one prioritised.

## Section 4 · The rest of the system

Sequenced as flows, not a grid.

[IMAGE 6 · sign up, five frames]
Caption: Sign up. Number, OTP, verification, password with live validation.
[IMAGE 7 · create a savings goal, seven frames]
Caption: Creating a savings goal. Goal type, target, monthly amount,
confirmation.
[IMAGE 8 · savings goals states]
Caption: Goal in progress, goal reached, and the empty state before any goal
exists.
[IMAGE 9 · send money, six frames]
Caption: Send money. Recipient, amount, confirmation, processing, sent.
[IMAGE 10 · loan flow, six frames]
Caption: Loan application. Offer summary, PIN, processing, receipt, active
loan.
[IMAGE 11 · activity and reports]
Caption: Spending reports. Monthly totals, trend, categories, transaction
detail.
[IMAGE 12 · card request, five frames]
Caption: Requesting a card. Benefits, tier, delivery option, confirmation.
[IMAGE 13 · ATM finder]
Caption: ATM finder. Searching, nearby list, directions.
[IMAGE 14 · bank and cards]
Caption: Linked accounts and cards, with unlink and primary payment states.

## Section 5 · Twenty-five cards against a written constraint list

The card design ran against a client constraint list agreed up front: gold chip
on the front, contactless mark, silver foil placement, the word debit in a top
corner, standard magnetic strip, signature strip, customer name on the back,
matte finish for durability.

I explored twenty-five directions inside those constraints, using contemporary
Nigerian and African art as the visual system.

[IMAGE 15 · the constraint list beside two card variants]
Caption: The agreed constraints. Eight fixed requirements before any visual
decision.
[IMAGE 16 · the card exploration grid]
Caption: Twenty-five directions inside the same eight constraints.
[IMAGE 17 · the shipped tiers]
Caption: What shipped. Ren Standard and Ren Onyx, front and back.

This is the section that proves visual craft rather than describing it, and it's
the one a design-led reviewer will spend longest on. Give it room.

## Section 6 · Design system across three squads

A modular system adopted by three product squads at over 90%. Two designers
reporting to me, and the hiring, rituals and feedback that went with it.

GAP · Do component or documentation screens exist? One artefact here turns a
claim into evidence, and this is the section carrying the lead-level signal.

## Section 7 · Outcome

- Loan application completion rose from around 60% to around 87%.
- 76% weekly engagement.
- 92% satisfaction.
- Design system adopted across three squads at over 90%.

State the completion figure as 60% to 87%. Not 27%. See work-history.md.

## Section 8 · Trade-offs and what I'd do differently

GAP · CHECK 6. Candidates, all from the artefacts. Pick two and write them as
decisions with a cost.

1. **Friction bought trust.** Quality checking before submission adds steps to
   a flow you were trying to shorten. Defend it.
2. **Constraint before expression.** Eight fixed card requirements before any
   visual decision. What did that cost the strongest of the twenty-five, and
   would you fight harder now?
3. **Compliance language.** You couldn't remove the regulator's requirements,
   only reframe them. Where was the line between reframing and misleading?
4. **Savings goals.** Goal-based saving assumes people save toward named
   things. Did the data support that, and what would you check first now?

---

## Open items

1. Method behind the compliance-copy finding. One sentence.
2. What changed between the home versions, and why.
3. Real faces and identity documents replaced. Blocking.
4. Design system artefact, if one exists.
5. Two trade-offs written.
6. Screen count: 17 slots identified, comfortably inside the floor.

## Rubric position

Passes 1, 2, 3, 4, 5, 7, 8.
Fails 6 until trade-offs are written.
Check 9 handled by the era note plus the card work, which carries the visual
craft on its own.
