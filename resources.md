# Resources

Build materials, not inspiration. Inspiration and taste decisions live in
`craft-direction.md`.

Every entry says what it's for and when to reach for it. An entry without that
is a bookmark and gets deleted.

**None of this applies to the Framer build or the Revolut submission.** All of
it is for the self-hosted phase and for producing UI artefacts. Adding to this
file before Tuesday is procrastination.

---

## Part 1 · Skills

Agent-loadable. These get installed into Claude Code or Cursor and change how
an agent builds, rather than being read by me.

skills.sh is Vercel's registry. Each skill page carries security audit results,
worth glancing at before installing anything that runs in your environment.

### Craft and taste

**emil-design-eng** — Emil Kowalski's design engineering philosophy. The
premise is that taste is trained rather than innate, and that where everyone's
software works, taste is what separates it. Reach for it when building
interactive UI and you want the animation and interaction detail to feel
considered rather than default.
`npx skills add https://github.com/emilkowalski/skills --skill emil-design-eng`
294K installs. Passes three security audits.

Note: the two emilkowalski links you sent are the same thing. One is the repo,
one is the skill inside it.

**high-end-visual-design** (leonxlnx/taste-skill) — Reach for it when the
output is a visual artefact judged on looking right rather than working right.
Unverified, I haven't read the skill body.

### Interface quality

**jakubkrehel/skills** — Sixteen skills, the useful ones being better-ui
(26.4K installs), better-typography (23.5K), better-colors (22.1K),
better-layout (20.4K), better-interface (20.1K), better-accessibility (19.6K),
and interface-review (11.3K). Install the repo and pull the one that matches
the problem in front of you.
`npx skills add jakubkrehel/skills`

Reach for interface-review specifically when a screen is built and you want it
critiqued before you look at it for the twentieth time.

**Skip make-interfaces-feel-better.** You sent it separately, but it has 1
install against better-interface's 20.1K in the same repo. It reads as an
abandoned rename, not a different skill.

**interaction-design** (wshobson/agents) — An agent rather than a skill. Reach
for it when the question is how something should behave, not how it should
look. Unverified.

### Unverified

**libraries.dev/skill** and **transitions.dev/skill.html** — Skill-format URLs
outside the skills.sh registry, so no audit trail. Read the skill body before
installing either. Currently unknown what they cover.

---

## Part 2 · Visual references

Not installable. These get looked at while designing.

**Kargul Studio sales CRM** — https://sales-crm-kargulstudio.vercel.app/
Modern enterprise UI polish. Directly relevant to Vega: if the Vega screens
need lifting for the portfolio, or new views get built, this is the standard
for what a 2026 B2B workbench looks like. The closest reference in the whole
collection to work you are actually shipping.

**Atlar features page** — https://www.atlar.com/features#
Card design. Worth pulling apart specifically: spacing, border treatment,
how much information sits on a card before it stops reading as one.

**FeralUI** — https://feralui.dev/
Physics-driven React components. Verlet rope, claw machine, spring-loaded
page turns. Build material for the self-hosted site, not for case study pages.
Nothing here belongs anywhere near a page a hiring panel is reading.

**oil-motion** — https://github.com/oil-oil/oil-motion
Motion library. Same caveat: the portfolio's motion budget is near zero, since
the reference audit showed motion mostly interrupting reading. Use it on
prototypes and experiments, not on case study pages.

---

## Part 3 · Component libraries (candidates)

Added 2026-09-30. Copy-in React components, mostly Tailwind and Motion. In
Framer they get ported into code components rather than installed, so check
each one's licence before porting.

**spell.sh** — https://spell.sh/docs/components
Text and small-detail effects. Reach for it for the home intro: slide-up text,
blur reveal, words stagger, and the signature draw. Also has a Spotify card,
considered for the Playlists page.

**Magic UI** — https://magicui.design/
Large shadcn-style set of animated components and backgrounds. Reach for it
when you need a known pattern (marquee, number ticker, dock) done well rather
than invented.

**Cult UI** — https://www.cult-ui.com/docs
shadcn-style components with more character than the defaults. Reach for it
for one-off interactive pieces on personal pages, not case studies.

**useLayouts** — https://uselayouts.com/
Free animated React layout components. Reach for it when a section needs a
layout transition rather than a single element effect.

**Nexvyn UI** — https://ui.nexvyn.dev/
Component showcase. Unverified; browse before relying on it.

**Bencho** — https://bencho.dev/
Interactive UI blocks. Reach for it for prototype and experiment pages.

**AI SDK Agents** — https://www.aisdkagents.com/
Agent UI patterns and templates built on the Vercel AI SDK. Reach for it if
the site ever gets an "ask Claude about my work" feature. Not for Framer.

---

## Rule

A skill or library earns a place here once it has been used on something real.
Until then it's a candidate. This file is not a collection.
