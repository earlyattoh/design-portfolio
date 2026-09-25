# Deliveroo · Fleet Switching

Subtitle · What a restaurant does when its driver doesn't show

Status: DRAFT. Narrative from the Chronicle deck, evidence from the Figma
audit. Structured to craft-direction.md. Gaps flagged, not filled.

One page, two sections. Fleet Switching is the deep case. Hub follows as a
shorter second section, showing systemic range at the same employer without
splitting the depth across two pages.

---

## Field column

Company · Deliveroo
Date · Nov 2021 to Jul 2023
Role · Senior Product Designer
Team · GAP. Fleet Switching had engineering, product, localisation and legal
counterparts across five markets. Name them and their number.
What I did · Research in restaurant operations, end-to-end design across
partner tablet and consumer app, localisation and copy system, rollout.

## Lead paragraph

Many Deliveroo partners run their own delivery. When a partner's own driver
no-shows, which happens at around 30% of peak times, orders pile up and the
restaurant has no backup. The user is a manager mid-service, one hand on the
phone, orders going cold.

---

## Section 1 · Three weeks in real kitchens

I spent three weeks shadowing restaurant operations during the dinner rush, on
the line in real kitchens.

A Birmingham manager: your app assumes I'm at a desk, I'm running between a
burning stove and an angry customer.

Partners had no backup when a driver fell through, and the tools assumed
someone sitting down thinking about logistics. No one was.

[IMAGE 1 · the tablet in situ, mid-service]
Caption: The Deliveroo partner tablet during dinner rush. Orders expected, no
rider assigned.

## Section 2 · One button that says Help

Early iterations failed because they read like a spacecraft manual. A manager
mid-rush will not read a settings screen.

What shipped was one tap, with prep-time intelligence, rider matching, tracking
and error handling underneath it.

[IMAGE 2 · annotation toggle. Failed dense iteration under, shipped one-tap
over] Caption: Early iterations exposed the logistics. Failed. The shipped
version puts one toggle in the drawer and hides the rest until needed.

[IMAGE 3 · the activation sequence, four frames]
Caption: Activation. Toggle, confirmation of what changes, prep-time input,
live orders switched.

## Section 3 · What the one tap hides

Underneath a single toggle: recalculate prep time, reassign orders, re-estimate
ETAs, match riders, notify customers.

[IMAGE 4 · the logistics-underneath diagram]
Caption: Five systems behind one toggle.

## Section 4 · Designing for the states nobody plans for

This is the strongest evidence in the file and none of it is in the deck.

**Banner priority.** Not all banners stack, so they needed an override order:
no internet, low battery, server down, server up, no banner. Confirmation
messages clear themselves after twenty seconds so the queue isn't buried.

**Auto-off conditions.** Fleet switching turns itself off past opening hours,
past rider operational hours, and during severe weather when riders can't
safely operate. Each one needed its own message explaining what changed and
when it would return.

**Blocked requests.** Requesting riders outside your own opening hours fails
with a message telling the manager how to fix it, not that it broke.

[IMAGE 5 · banner priority logic]
Caption: Banner override order. Four conditions, one slot.
[IMAGE 6 · auto-off states, three frames in sequence]
Caption: Auto-off. Past opening hours, past rider hours, severe weather.
[IMAGE 7 · blocked request state]
Caption: Riders unavailable outside opening hours, with the fix in the message.

## Section 5 · Five markets, one copy system

Every string carried a localisation tag and a developer note. Copy changes were
tracked as from-and-to pairs against the reason for the change, so five markets
and their legal frameworks stayed in sync through rollout.

[IMAGE 8 · annotated flow with localisation tags and developer notes]
Caption: First-time use flow with localisation keys and engineering notes in
place.

This is the artefact that evidences the five-markets claim. Show it annotated
rather than cleaned up.

## Section 6 · The consumer side

Fleet switching changes what the customer gets. Their order is delivered by the
restaurant rather than a Deliveroo rider, and they lose live rider tracking.

I designed the disclosure and set the rules for it: only surface it when the
customer is in the main flow, never mid-modal, mid-form or mid-edit, and
message the change in both directions, restaurant to Deliveroo and back.

[IMAGE 9 · consumer disclosure, banner and modal]
Caption: Consumer disclosure. ETA given, rider tracking unavailable, stated
before checkout.

REDACTION · This artefact names a real partner brand. Either keep it, since it
is a design artefact rather than commercial data, or swap the brand for a
neutral one. My read is keep, but it's your call and your NDA.

## Section 7 · Held across five markets

- Around 30% fewer cancelled orders, roughly £2.5M in recovered revenue.
- 25% better on-time delivery once a switch triggers.
- Rolled out across five European markets.

[IMAGE 10 · impact view]
Caption: Rollout across five European markets.

## Section 8 · Trade-offs and what I'd do differently

GAP · CHECK 6. This is the page's only real weakness. Vega has this section and
Deliveroo doesn't. The raw material is in your Figma and you just need to
decide what you actually think. Four candidates, all yours:

1. **The disclosure tension.** Your own note asks whether messaging the switch
   back to Deliveroo riders would confuse customers further, and whether
   tracking would show conversion loss. You shipped disclosure anyway. That's a
   trade-off of conversion against honesty and it's a strong answer.
2. **Tablet sizing deferred.** How to display fleet switching on larger tablets
   was explicitly parked as post-MVP. Why that was right, and what it cost.
3. **Hiding the logistics.** One tap was the whole design principle, but it
   also means a manager can't see what's happening underneath. Where did that
   bite?
4. **Timing against peak.** Your note asks whether the change should land
   before or after peak traffic. Did you resolve it, and how?

Pick two. Write them as decisions with a cost, not as regrets.

---

# Deliveroo · Hub lifecycle

Shorter second section. Roughly six to eight images, no more.

## What it was

The partner Hub treated every restaurant the same, whether they were on day one
or five hundred orders in. I redesigned it around a milestone model: onboarded,
launched, delivery master, operational wizard, customer champion.

Partner archetypes ran from a single owner-operator to an enterprise brand HQ
with regional managers, franchises and site managers. The same Hub had to serve
both.

## What shipped

A progression state per partner, with the right tasks, guidance and metrics
surfaced for where they actually are.

[IMAGE 11 · the milestone ladder]
Caption: Six milestones, translated into Hub terms.
[IMAGE 12 · progression states, three frames]
Caption: New partner, after ten orders, delivery master. Same surface,
different Hub.
[IMAGE 13 · partner archetypes]
Caption: Single site to enterprise brand HQ. One Hub, four org shapes.
[IMAGE 14 · brand-level T&Cs, mobile alternative flow]
Caption: T&Cs on mobile. One highlight per screen so the terms are read, not
scrolled past.

## Outcome

- 15% improvement in partner performance metrics.
- 40% reduction in feature delivery time for Hub product teams.

REDACTION · The commercial segmentation board naming McDonald's, Nando's,
Wagamama, Zizzi and Carluccio's by partner tier is cut entirely. Internal
commercial data.

REDACTION · The colleague sketch in the kickoff jam names a teammate. Crop the
name or drop the artefact.

---

## Open items

1. Team composition for the field column.
2. Two trade-offs written, from the four candidates above.
3. Decision on the named partner brand in the consumer disclosure.
4. Redaction pass: segmentation board out, colleague name out.
5. Screen count: 14 slots identified, which is inside the floor.

## Rubric position

Passes 1, 2, 3, 4, 5, 7, 8, 9.
Fails 6 until the trade-offs section is written.
Check 4 is the strongest on the whole site. Lead the section rather than
burying it.
