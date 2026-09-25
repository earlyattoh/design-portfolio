# Renmoney · Consumer banking, rebuilt

Subtitle · When the words the regulator required were losing the borrowers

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

I found it with Fullstory session recordings, which showed exactly where
applicants dropped, and interviews with people who had abandoned mid-flow. I
then A/B tested the rewritten affordability section.

[IMAGE 1 · the original loan flow, drop-off point marked]
Caption: The 2020 loan application. Completion stalled at the compliance step.

## Section 2 · Proving identity without losing the person

Identity verification is where a regulated lender loses people. It's also where
the design either builds trust or destroys it.

The flow I built: choose an ID type, capture the document, check the capture
quality before submitting, retake if it fails, capture a selfie, check that too,
confirm, then a clear statement of what happens next and how long it takes.

Quality checking before submission rather than after is the decision worth
naming. An automated rejection came back in about ten minutes and a manual one
took 24 to 48 hours, and either one loses the customer, whereas a retake prompt
arrives in two seconds.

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

It was a redesign, not a refresh. The version that shipped was built for where
the bank was going, a full-service digital bank, rather than a home built only
around lending and savings products.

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

[IMAGE 18 · component library screens]
Caption: Components. The shared library used across all three squads.
[IMAGE 19 · documentation screens]
Caption: Documentation for the same library.

## Section 7 · Outcome

- Loan application completion rose from around 60% to around 87%.
- 76% weekly engagement.
- 92% satisfaction.
- Design system adopted across three squads at over 90%.

State the completion figure as 60% to 87%. Not 27%. See work-history.md.

## Section 8 · Trade-offs and what I'd do differently

**Friction I chose to keep**

Checking capture quality before submission adds two steps to a flow I was
already trying to shorten, and it sits on a screen where people were dropping
out.

I kept it anyway, because the alternative failure is so much worse. A document
that went to manual review came back in 24 hours on a fast day and 48 on a slow
one, so you don't just lose the step,
you lose the customer and usually pick up a support call as well, whereas a
retake prompt arrives in two seconds and costs three taps.

What it cost was a longer verification flow, and I never measured how many
people dropped out at the quality check itself, which is the first thing I'd
fix if I ran it again, because I made the right call on instinct and can't
prove it with a number.

I'd make the same trade again on a regulated product, though on an unregulated
one I'm less sure it holds.

**The arguments I lost**

I couldn't remove the compliance language, since the regulator required it, so
I worked on everything around it instead: where the terms sat in the sequence,
what surrounded them, and what someone understood they were agreeing to at the
moment they agreed.

Where I pushed back on the rest, I mostly lost. The monthly repayment led, with
the total cost below it in smaller grey type, the requested amount defaulted to
the maximum approved, and affordability questions were skipped for returning
customers.

Every one of those converts better, which is why they win, but they also mean
some people borrow more than they meant to, on terms they'd have read
differently if the numbers had been the same size.

What I'd do now is stop arguing it as a design principle, because I lost all
three as taste and taste doesn't beat a conversion number. The way to win is to
put a cost on the other side, and that argument lives in default rates and
complaint rates by cohort, which I didn't have and didn't think to ask for.

---

## Open items

1. Faces: the face in the hero is mine and stays. Any other real face or real
   identity document still gets replaced. Names in screens are dummy data.
2. Export the component and documentation screens (images 18 and 19).
3. Screen count: 19 slots identified, comfortably inside the floor.

## Rubric position

Passes 1, 2, 3, 4, 5, 6, 7, 8.
Check 9 handled by the era note plus the card work, which carries the visual
craft on its own.
