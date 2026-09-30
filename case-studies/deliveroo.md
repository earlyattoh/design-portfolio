# Deliveroo · Fleet Switching

Subtitle · What a restaurant does when its driver doesn't show

Status: DRAFT. Narrative from the Chronicle deck, evidence from the Figma
audit. Structured to craft-direction.md. Gaps flagged, not filled. Lines
starting NOTE · are for me, not the page.

One page, two sections. Fleet Switching is the deep case. Hub follows as a
shorter second section, showing systemic range at the same employer without
splitting the depth across two pages.

---

## Field column

Company · Deliveroo
Date · Nov 2021 to Jul 2023
Role · Senior Product Designer
Team · I was the senior product designer on Fleet Switching, working with
engineering, product, localisation and legal counterparts across five markets.
What I did · Research in restaurant operations, end-to-end design across
partner tablet and consumer app, localisation and copy system, rollout.
Live at · Inside the Deliveroo partner tablet app. Still live under the same
name: Deliveroo's Help Centre documents it at
help.deliveroo.com/en/articles/11478165-how-to-use-fleet-switching (updated
May 2025).
NOTE · Confirm you're happy linking Deliveroo's help article from the page.

## Lead paragraph

Many Deliveroo partners run their own delivery. When a partner's own driver
no-shows, which happens at around 30% of peak times, orders pile up and the
restaurant has no backup. The user is a manager mid-service, one hand on the
phone, orders going cold.

---

## Section 1 · Three weeks in real kitchens

I spent three weeks shadowing restaurant operations during the dinner rush, on
the line in real kitchens.

Partners had no backup when a driver fell through, and the tools assumed
someone sitting down thinking about logistics. No one was.

[IMAGE 1 · the tablet in situ, mid-service]
Caption: The Deliveroo partner tablet during dinner rush. Orders expected, no
rider assigned.

## Statement

"Your app assumes I'm at a desk. I'm running between a burning stove and an
angry customer." A restaurant manager in Birmingham.

## Section 2 · One tap

Early iterations failed because they read like a spacecraft manual. A manager
mid-rush will not read a settings screen.

What shipped was one tap: a single toggle, “Request riders on Deliveroo”, with prep-time
intelligence, rider matching, tracking and error handling underneath it.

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

NOTE · This is the strongest evidence in the file and none of it is in the
deck.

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
Card · EDGE CASE · Banner override order
Four conditions, one slot.
EXAMPLE · The tablet has one slot for system messages, and several conditions
can be true at once. I set an override order so the most urgent problem always
wins: no internet, low battery, server down, server up. Confirmations clear
after twenty seconds, so they never bury a real problem.
[IMAGE 6 · auto-off states, three frames in sequence]
Card · EDGE CASE · Auto-off
Past opening hours, past rider hours, severe weather.
EXAMPLE · Fleet switching shouldn't stay on when riders can't deliver, so it
turns itself off past opening hours, past rider hours and in severe weather.
Each case has its own message saying what changed and when it comes back, so a
manager mid-service isn't left guessing why the toggle moved.
[IMAGE 7 · blocked request state]
Card · EDGE CASE · Blocked request
Riders unavailable outside opening hours, with the fix in the message.
EXAMPLE · Requesting riders outside opening hours can't work, but the error
still has a job to do. The message tells the manager how to fix it rather than
that something broke, because on a busy line the next action matters more than
the reason.

NOTE · The EXAMPLE lines are Claude's drafts from this section's body, for you
to edit and paraphrase. Check each one is true to what shipped.

## Section 5 · Five markets, one copy system

Every string carried a localisation tag and a developer note. Copy changes were
tracked as from-and-to pairs against the reason for the change, so five markets
and their legal frameworks stayed in sync through rollout.

[IMAGE 8 · annotated flow with localisation tags and developer notes]
Card · LOCALISATION · Keys and developer notes
First-time use flow with localisation keys and engineering notes in place.
EXAMPLE · Five markets meant five languages and legal frameworks moving through
one rollout. Every string carried a localisation key and a developer note, and
each copy change was logged as a from-and-to pair with its reason. Translation,
legal and engineering all worked from the same source, so nothing drifted
between markets.

NOTE · This is the artefact that evidences the five-markets claim. Show it
annotated rather than cleaned up.

## Section 6 · Held across five markets

- Around 30% fewer cancelled orders, roughly £2.5M in recovered revenue.
- 25% better on-time delivery once a switch triggers.
- Rolled out across five European markets.

[IMAGE 10 · impact view]
Caption: Impact view (cancelled orders around −30%, roughly £2.5M recovered,
five European markets)

## Section 7 · Trade-offs and what I'd do differently

**Telling customers something they might not want to hear**

Fleet switching changes the customer's experience, because their food arrives
with a restaurant driver rather than a Deliveroo rider, which means they get an
ETA but lose live tracking.

We could have said nothing. The order still arrives, the ETA is still there,
and nobody is technically misled, so the case for silence was that disclosure
gives people a reason to hesitate at exactly the point we want them not to.

I argued for telling them anyway, and set the rules for when: only in the main
flow, never over a modal or mid-form or mid-edit, and in both directions, so the
message appears when the switch goes on and again when it comes off. Silence
would have meant a customer noticing the change themselves, at the door, after
paying, which costs more trust than a sentence before checkout ever could.

[IMAGE 9 · consumer disclosure, banner and modal]
Caption: Consumer disclosure. ETA given, rider tracking unavailable, stated
before checkout.

REDACTION · This artefact names a real partner brand. Either keep it, since it
is a design artefact rather than commercial data, or swap the brand for a
neutral one. My read is keep, but it's your call and your NDA.

Conversion held. I'd have argued the same either way, but it's worth saying
that the cautious version of this decision was wrong on its own terms, not just
on principle.

**What I left out of the first version**

Fleet switching was designed for the partner tablet, which is what a manager
has in front of them on the line, but plenty of partners run Hub on larger
tablets and desktop where the same switch needed to appear, and I parked that
for phase one.

It was the right call for shipping, since the tablet is where the problem
actually happens and building for three form factors would have delayed the
thing that recovers the orders. It still meant that for a stretch after launch,
a manager working from a bigger screen had a worse version of a feature we'd
told them was available, and the burden of knowing which device to use fell on
them rather than on us.

What I'd do differently is be explicit about it rather than quietly shipping
the narrow version. Phase one on the tablet, with the larger layouts named and
dated, would have cost nothing to say and would have stopped it reading as an
oversight to the partners who hit it.

---

# Deliveroo · Hub lifecycle

NOTE · Shorter second section. Roughly six to eight images, no more.

## What it was

The partner Hub treated every restaurant the same, whether they were on day one
or five hundred orders in, so I redesigned it around six partner milestones,
from onboarded through to customer champion, translated into four stages the
Hub could actually act on: set up, delivery master, operational wizard and
customer champion.

Partner archetypes ran from a single owner-operator to an enterprise brand HQ
with regional managers, franchises and site managers. The same Hub had to serve
both.

## What shipped

A progression state per partner, with the right tasks, guidance and metrics
surfaced for where they actually are.

[IMAGE 11 · the milestone ladder]
Caption: Six milestones, translated into four Hub stages.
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

## Close

PLACEHOLDER · This page covers Fleet Switching and the Hub lifecycle, two of the
projects I worked on at Deliveroo. [You edit: what else sits outside this page.]

## Credits

PLACEHOLDER · Senior Product Designer · Early Attoh
Engineering · [Name], [Name]
Product · [Name]
Localisation · [Name]
Legal · [Name]
Names are allowed here; the README makes credits the one exception.

---

## Open items

1. Scope sentence and credits.
2. Rationale for the four annotation cards in §4 and §5.
3. Numbers from the Figma not in work-history.md: the twenty-second banner
   timeout, five hundred orders, after ten orders, four org shapes.
4. Decision on the named partner brand in the consumer disclosure.
5. Redaction pass: segmentation board out, colleague name out.
6. Press check done 2026-09-28: no external source for the £2.5M found. The
   Help Centre article confirms the feature is live, not the figure.

## Rubric position

Passes 1, 2, 3, 4, 5, 6, 7, 8, 9. The floor counts frames, and the multi-frame
sequences take it over.
Check 1 closed by the Live at line and the Help Centre article.
Check 4 is the strongest on the whole site. Lead the section rather than
burying it.
