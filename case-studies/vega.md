# Vega · Designing AltOS: Operations Workbench

Status: DRAFT. Narrative ported from the Chronicle deck, restructured to the
page pattern in craft-direction.md. Gaps flagged, not filled.

---

## Field column

Company · Vega
Date · Oct 2024 to present
Role · Lead Product Designer
Team · GAP. Name the engineering, product and compliance counterparts, and
their number. Ariana's field column exposes this and the deck never says it.
What I did · Product strategy, end-to-end design, regulatory discovery,
permissions and approval logic defined with engineering.

## Lead paragraph

Alternative assets are private funds, private equity and private credit. Before
capital can move, a subscription has to clear sign-off from six internal teams:
Tax, Treasury, Compliance, World Sky, Investor Services and Funds Counsel. That
sign-off step cost over $200,000 in external counsel per closing and took eight
to ten days, with the six teams linked only by email and a spreadsheet.

---

## Section 1 · One subscription, six teams, no shared view

The teams weren't slow. They were uncoordinated. No consolidated view of a
subscription's progress, each team needing a different view of the same data,
and maker-checker on sensitive actions happening informally, if at all.

Treasury's real pain wasn't approving things. It was finding their next task.

[IMAGE 1 · the six-teams-to-one-subscription diagram]
Caption: Six review teams, one subscription, linked only by email and Excel.

GAP · Rubric check 2 is strong here. Nothing to fix.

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

## Section 3 · The wrong model, then the one that fit

V1 was a Kanban board: In Review, Approved, Rejected. It failed, because one
board forced six different roles through a single view.

V2 split navigation in two. A Tasks view giving each department its own review
queue, and a Funds view for drilling from fund to closing to subscription. The
system rule underneath: the same subscription looks different to every team,
and the riskiest actions get a second pair of eyes by design.

[IMAGE 3 · annotation toggle. Kanban V1 under, dual-nav V2 over, toggle to
switch] Caption: V1 Kanban, one board for six roles. Failed. V2 dual
navigation, a queue for focus and a drill-down for context.

This is the slot the Nelson annotation toggle was chosen for. Build it here
first.

## Section 4 · Same data, a view per role, a built-in check

Role-based access: Tax sees only tax forms, Funds Counsel sees the whole
submission, Compliance and Treasury sit between.

Maker-checker on sensitive actions. A Treasury wire change is proposed, locks
as pending, requires a different person to approve, then applies and logs for
audit.

[IMAGE 4 · the permissions matrix]
Caption: Role-based access. Who can see what, by team and document type.
[IMAGE 5 · the maker-checker sequence]
Caption: Maker-checker. Sensitive actions lock until a second seat signs off.

## Section 5 · What shipped

[IMAGE 6 · Tasks view, a department's review queue]
Caption: Tasks view. A department's queue, sorted by what's actionable now.
[IMAGE 7 · Funds view, fund to closing to subscription]
Caption: Funds view. Fund to closing to subscription, with maker-checker state.

REDACTION · The Salesforce case dashboard slide from the deck is cut. It's
someone else's UI, carries real names, and is the weakest visual in the set.

## Section 5b · When it doesn't clear

Confirmed present in Figma. This section is what takes the page from a happy
path to a system, and it's the check most portfolios skip.

[IMAGE 8 · rejection flow]
Caption: Rejection. What the submitting team sees and what happens to the
subscription's state.
[IMAGE 9 · expired deadline]
Caption: Expired subscription deadline. The closing date passes mid-review.
[IMAGE 10 · missing documents]
Caption: Incomplete submission. Which team is blocked and on what.
[IMAGE 11 · insufficient permissions]
Caption: Permission denied. Tax attempting an action outside its role scope.

Caption text above uses my names for these states, not yours. Replace with the
Figma frame names so the page and the file agree.

Sequence these as a flow rather than a grid. They're the strongest argument on
the page that the whole system was designed, not just the screens that work.

## Section 6 · Built with engineering, tracked after launch

I defined the role-based permissions and the maker-checker logic jointly with
engineering, then instrumented how teams actually moved through their work.

- 60% less time finding and contextualising a review task, Treasury.
- 80% fewer cross-department handoff errors, tracked in one place.
- 95% adoption within two weeks, with teams not falling back to email.
- 70% cut in external counsel hours per closing.
- Contributed to a $20M Series A led by Apollo and Motive Partners.

Every figure states its scope. No bare percentages on this page.

## Section 7 · What I would do differently

**Test the model sooner.** The Kanban board failing was the most useful thing I
learned on this project. I'd pressure-test the underlying model in week one,
before building a polished version of the wrong thing.

**Bring compliance into iteration, not just sign-off.** The maker-checker rule
came from working with the review teams directly. The earlier they're in the
room, the fewer dead ends.

**Instrument the handoffs from day one.** I added handoff tracking after
launch. Building it in from the start would have made the coordination problem
provable rather than just felt.

---

## Open items

1. Team composition for the field column.
2. Figma frame names for the four edge-case screens, to replace my captions.
3. Screen count, currently 11 of 20 to 25.
4. Redaction pass on every Vega screen: investor names, fund entities, figures.
5. Scope for the manual-ops 70%, per work-history.md.
6. Confirm what can be said about Apollo as a named client beyond the Series A.

## Rubric position

Passes 2, 3, 4, 5, 6, 7, 8.
Check 9 open on volume: eleven slots identified against a floor of twenty to
twenty-five. The remaining ten or so come from expanding the Tasks and Funds
views into full sequences rather than single frames.
Check 1 needs the liveness sentence written: vega-alts.com is live, the product
is behind login, the work here is redacted.
