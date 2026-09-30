# Vega · Designing AltOS: Operations Workbench

Subtitle · Six teams reviewing one subscription, linked by email and a spreadsheet

Status: DRAFT. Narrative ported from the Chronicle deck, restructured to the
page pattern in craft-direction.md. Gaps flagged, not filled. Lines starting
NOTE · are for me, not the page.

---

## Field column

Company · Vega
Date · Oct 2024 to present
Role · Lead Product Designer
Team · I was the lead product designer, working with engineering, product and
compliance counterparts.
What I did · Product strategy, end-to-end design, regulatory discovery,
permissions and approval logic defined with engineering.
Live at · vega-alts.com. The product is behind login, and the screens shown
here are redacted.

## Lead paragraph

Alternative assets are private funds, private equity and private credit. Before
capital can move, a subscription has to clear sign-off from six internal teams:
Tax, Treasury, Compliance, World Sky, Investor Services and Funds Counsel. That
sign-off step cost over $200,000 in external counsel per closing and took eight
to ten days, with the six teams linked only by email and a spreadsheet.

---

## Section 1 · One subscription, six teams, no shared view

The teams weren't slow, they were uncoordinated: there was no consolidated view
of a subscription's progress, each team needed a different view of the same
data, and maker-checker on sensitive actions happened informally, if at all.

Treasury's real pain wasn't approving things so much as finding their next
task.

[IMAGE 1 · the six-teams-to-one-subscription diagram]
Caption: Six review teams, one subscription, linked only by email and Excel.

## Section 2 · I sat in on the actual approvals

I observed live approval sessions with Apollo's review teams across Tax,
Treasury, Compliance and Funds Counsel, plus Investor Services. I asked one
question: where does a subscription stall, and what does each team need to see
to clear it.

The answer broke the assumption the product was built on. We had modelled
approval as a linear pipeline. It runs in parallel.

[IMAGE 2 · linear pipeline vs parallel work]
Caption: The reframe. Approval runs in parallel, not in sequence.

REDACTION · The deck slide for this section carries a screen recording with a
named Apollo employee's face. Cut or replace before this page goes anywhere.
Naming Apollo as anchor client is fine and is already public via the Series A.
Naming individuals is not.

## Statement

Approval runs in parallel.

## Principles

1. **One subscription, a view per role.**
2. **Risky actions need a second seat.**
3. **A queue for focus, a drill-down for context.**

NOTE · Drafted from the system rules already in §3. Check the wording is
yours before it goes on the page.

## Section 3 · The wrong model, then the one that fit

V1 was a Kanban board: In Review, Approved, Rejected. It failed, because one
board forced six different roles through a single view.

V2 split navigation in two: a Tasks view giving each department its own review
queue, and a Funds view for drilling from fund to closing to subscription. A
queue for focus, a drill-down for context.

[IMAGE 3 · annotation toggle. Kanban V1 under, dual-nav V2 over, toggle to
switch] Caption: V1 Kanban, one board for six roles. Failed. V2 dual
navigation, a queue for focus and a drill-down for context.

NOTE · This is the slot the Nelson annotation toggle was chosen for.

## Section 4 · Same data, a view per role, a built-in check

One subscription, a view per role: Tax sees only tax forms, Funds Counsel sees
the whole submission, and Compliance and Treasury sit between.

Risky actions need a second seat. A Treasury wire change is proposed, locks as
pending, requires a different person to approve, then applies and logs for
audit.

[IMAGE 4 · the permissions matrix]
Card · NEW · Role-based access
Who can see what, by team and document type.
EXAMPLE · Each team only needed its slice of a subscription, and seeing
everything slowed them down and widened who could touch sensitive data. So
access follows the job: Tax sees tax forms, Funds Counsel sees the whole
submission. The matrix gave engineering and compliance one place to agree the
rules, instead of them living in people's heads.
[IMAGE 5 · the maker-checker sequence]
Card · NEW · Maker-checker
Sensitive actions lock until a second seat signs off.
EXAMPLE · A second pair of eyes on a sensitive change used to happen
informally, if at all. I made it structural: a wire change locks as pending
until a different person approves, then applies and logs for audit. It costs
Treasury one more step, and in exchange no single person can change payment
details alone.

NOTE · The EXAMPLE lines are Claude's drafts from the facts in this file, for
you to edit and paraphrase. Check each one is true to what happened.

## Section 5 · What shipped

[IMAGE 6 · Tasks view, a department's review queue]
Caption: Tasks view. A department's queue, sorted by what's actionable now.
[IMAGE 7 · Funds view, fund to closing to subscription]
Caption: Funds view. Fund to closing to subscription, with maker-checker state.

REDACTION · The Salesforce case dashboard slide from the deck is cut. It's
someone else's UI, carries real names, and is the weakest visual in the set.

## Section 5b · When it doesn't clear

[IMAGE 8 · rejection flow]
Card · EDGE CASE · Rejection
What the submitting team sees and what happens to the subscription's state.
EXAMPLE · A rejection used to mean another email thread. Here the submitting
team sees what was rejected, by whom and why, and the subscription returns to a
clear state instead of disappearing into a queue. The aim was that nobody has
to ask what happens next.
[IMAGE 9 · expired deadline]
Card · EDGE CASE · Expired deadline
The closing date passes mid-review.
EXAMPLE · Closings run to fixed dates, and review doesn't always finish before
them. When the date passes mid-review, the subscription says so plainly and
shows who still needs to act, rather than sitting silently in a queue.
[IMAGE 10 · missing documents]
Card · EDGE CASE · Incomplete submission
Which team is blocked and on what.
EXAMPLE · With six teams working in parallel, one missing document can block
one team while the others carry on. The state names the blocked team and the
missing item, so the right person chases it and the rest of the review keeps
moving.
[IMAGE 11 · insufficient permissions]
Card · EDGE CASE · Permission denied
Tax attempting an action outside its role scope.
EXAMPLE · Role-based access means some actions are out of scope for some
teams. Instead of hiding the control or failing silently, the state tells Tax
why they can't act and who can, so the rule reads as intentional rather than
broken.

NOTE · Card titles are the confirmed caption names. The EXAMPLE rationale is a
draft for you to edit. More edge-case states may be added later.

NOTE · Sequence these as a flow rather than a grid. They're the strongest
argument on the page that the whole system was designed, not just the screens
that work.

## Section 6 · Built with engineering, tracked after launch

I defined the role-based permissions and the maker-checker logic jointly with
engineering, then measured how teams actually moved through their work.

- 60% less time finding and contextualising a review task, Treasury.
- 80% fewer cross-department handoff errors, tracked in one place.
- 95% adoption within two weeks, with teams not falling back to email.
- 70% cut in external counsel hours per closing.
- Contributed to a $20M Series A led by Apollo and Motive Partners.

## Section 7 · What I would do differently

**Test the model sooner.** The Kanban board failing was the most useful thing I
learned on this project, so I'd pressure-test the underlying model in week one,
before building a polished version of the wrong thing.

**Bring compliance into iteration, not just sign-off.** The maker-checker rule
came from working with the review teams directly, and the earlier they're in
the room, the fewer dead ends.

**Track the handoffs from day one.** I added handoff tracking after launch,
whereas building it in from the start would have made the coordination problem
provable rather than just felt.

## Close

PLACEHOLDER · This page covers the Operations Workbench, one part of the AltOS
work I led at Vega. [You edit: what else sits outside this page.]

## Credits

PLACEHOLDER · Lead Product Designer · Early Attoh
Engineering · [Name], [Name]
Product · [Name]
Compliance · [Name]
Names are allowed here; the README makes credits the one exception.

---

## Open items

1. Scope sentence and credits (see Close and Credits).
2. Principles wording confirmed as mine.
3. Rationale for the six annotation cards in §4 and §5b.
4. Screen count: mostly single frames, so still under the floor even counting
   frames.
5. Redaction: cleared 2026-09-30. Investor names, fund entities and figures in the
   screens are made to look real but aren't.
6. Scope for the manual-ops 70%, per work-history.md.
7. Confirm what can be said about Apollo as a named client beyond the Series A.

## Rubric position

Passes 1, 2, 3, 4, 5, 6, 7, 8.
Check 1 closed by the Live at line.
Check 9 open on volume: the floor counts frames, and most Vega slots are single
frames. The remaining volume comes from expanding the Tasks and Funds views into
full sequences.
