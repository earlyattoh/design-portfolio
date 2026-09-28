# Portfolio

Rebuild earlyattoh.com into a portfolio that passes a work-sample review at
senior and lead product design level, with case studies deep enough to stand
without me in the room.

Success looks like: a reviewer who has never met me can see the problem, the
constraint, what I decided and why, what I rejected, and what shipped, from the
page alone.

## Structure

```
work-history.md        Canonical roles, dates, metrics. Single source of truth.
voice.md               How things are written here.
rubric.md              The bar any case study has to clear.
craft-direction.md     Reference sites, and what specifically is taken from each.
case-studies/          One file per project. Raw source, then drafted narrative.
  vega.md
  deliveroo.md
  renmoney.md
assets/                Exported screens. Mirrors case-studies names exactly.
  vega/ deliveroo/ renmoney/
site/                  Build files.
```

## Read order

Before touching any case study: `work-history.md`, then `rubric.md`, then
`voice.md`. Then the case study file itself.

Before making anything visual: `craft-direction.md`.

## Rules

**Never invent a metric.** Every number in a case study traces to
`work-history.md`. If a number is needed and isn't there, flag the gap and stop.
Do not estimate, round up, or reconstruct one from context.

**Never invent a date, title or team size.** These get cross-referenced against
LinkedIn by people who are deciding whether to hire me. `work-history.md` is the
version of record and LinkedIn matches it.

**Flag gaps, don't fill them.** A missing screen, an unclear outcome, a
half-remembered constraint. Say so. A hole I know about is fine. A plausible
invention is not.

**First person.** I did, I decided, I got it wrong. Not "we" where it was me and
not "the team" where it was my call. Where it genuinely was the team, say so
plainly and name what my part was.

**Constraint before solution.** Every case leads with the problem in real terms,
cost, time or risk, before any screen appears.

**Confidentiality.** No client names attached to internal data, no real faces, no
real customer or employee names, no internal commercial or segmentation material.
Redact with realistic dummy data rather than removing the screen. The one
exception is the credits block at the end of a case study: colleagues are named
there by role, because crediting the team is how contribution gets resolved.

**No em dashes.**

## Bar

`rubric.md` holds the review standard. Anything produced here gets checked
against it before it's considered done, whether or not anyone asked.
