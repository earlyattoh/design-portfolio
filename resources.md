# Resources

Build materials, not inspiration. Inspiration and taste decisions live in
`craft-direction.md`.

Every entry says what it's for and when to reach for it. An entry without that
is a bookmark and gets deleted.

Everything here can be used on the Framer build as well as the self-hosted
phase (changed 2026-09-30). Components get ported into Framer code components
or overrides rather than installed.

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

**ui.sh** — https://ui.sh/
Checked 2026-09-30. Nine agent skills for interface builders: senior design
review, multi-direction concepts, brand identity, component refactors,
Tailwind cleanup, dark mode, adapting images for dark UI, responsive passes and
screenshot to markup. Reach for the dark mode and image skills next time a
dark-theme bug turns up, and the review skill before calling a page done.

### Unverified

**transitions.dev** — https://transitions.dev/library.html
Checked 2026-09-30. Forty-odd essential web app transitions in CSS and React:
card resize, number pop-in, text state swap with blur, origin-aware dropdown,
modal and panel reveal, icon swap, success check, card stack hover, error
shake, skeleton to content, tooltip and toast. Free core set plus a paid Pro
tier, and a skill (transitions.dev/skill.html) so an agent can pull the
implementations. Reach for it whenever a state change snaps and you want the
standard, tasteful version rather than inventing one. Still read the skill
body before installing, since it's outside the skills.sh registry.

**libraries.dev** — https://libraries.dev/introduction
Checked 2026-09-30. Seven npm-installed React effect libraries by Jakub
Antalik: border beam, thinking orbs, gooey, voice, bot avatars, metal and
image. Each wraps an existing element, runs on the GPU and pauses off screen,
with playgrounds to tune the props. Free with a Pro tier. Aimed at AI agent
interfaces. Reach for it if the site gets an "ask about my work" feature, or
for one metal or gooey moment; the skill URL (libraries.dev/skill) is outside
the registry, so read it before installing.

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
page turns. Reach for it for one playful moment on a personal page (About,
Things, the footer gift), not for anything a reader has to get past.

**oil-motion** — https://github.com/oil-oil/oil-motion
Motion library. Reach for it when a sequence needs choreography beyond single
hover or reveal effects. Motion rules are in craft-direction.md.

**Design Spells** — https://designspells.com/
A gallery of small moments from shipping products: Monzo's unlock, Instagram's
3D story turn, Chrome's Lighthouse fireworks, Copilot's hidden game. Reach for
it when a page works but has no moment in it, and you want to see what a
considered detail looks like in real software before inventing one.

**Inspora** — https://inspora.design/
Visual inspiration feed across web, branding, product, motion and 3D, updated
hourly. Reach for it for visual direction (colour, type, layout), not
interaction. Closer to a moodboard source than a build material.

**catalog.design** — https://catalog.design/?category=mockups
A regularly updated library of design resources by Studio Offgrid, filed by
type: apps, foundries, mockups, publications, skills, studios, tools. Reach
for the mockups section when a case study or Things entry needs a device or
print mockup that doesn't look like the usual stock one.

**recent.design** — https://recent.design/
Curated design inspiration across web, brand, product, type, motion, 3D and
print, with a job board. You flagged its sound design and multiplayer cursors:
reach for it as the reference when we design site sound, and if the site ever
shows other visitors' cursors live.

**Bencho** — https://bencho.dev/
Live, tweakable interaction studies, each credited to its designer ("finds"
such as Rauno's notification stack, a paper crumple, a tear-off stub, a card
flip, a spin button), plus a sounds library. Reach for it when you want a
specific interaction pattern to study and port, especially the tactile ones.
Check each find's licence page before copying code.

---

## Part 3 · Component libraries

Added 2026-09-30. Copy-in React components, mostly Tailwind and Motion. In
Framer they get ported into code components or overrides rather than
installed, so check each one's licence before porting. Entries marked USED
have shipped something on the site; the rest are still candidates.

**spell.sh** — https://spell.sh/docs/components
Text and small-detail effects. Reach for it for the home intro: slide-up text,
blur reveal, words stagger, and the signature draw. Also has a Spotify card,
considered for the Playlists page. USED: the signature draw on the home intro
and the Special Text scramble on the footer gift label.

**Magic UI** — https://magicui.design/
Large shadcn-style set of animated components and backgrounds. Reach for it
when you need a known pattern (marquee, number ticker, dock) done well rather
than invented. USED: Animated Theme Toggler (the circular reveal on the theme
switch), Scroll Progress and Number Ticker (case study reading line and
outcome count-up).

**Cult UI** — https://www.cult-ui.com/docs
MIT, about 6K stars. shadcn-style components with more character than the
defaults: dynamic island, family drawer, expandable card, direction-aware
tabs, texture and neumorph buttons, dither image, hero liquid metal, lightboard,
sortable list, popover form, text GIF. Reach for it for one-off interactive
pieces with a physical feel. The site rate-limits, so browse the GitHub repo
(nolly-studio/cult-ui) when it won't load.

**useLayouts** — https://uselayouts.com/
Free animated React layout components. Reach for it when a section needs a
layout transition rather than a single element effect.

**Nexvyn UI** — https://ui.nexvyn.dev/
Component showcase. Unverified; browse before relying on it.

**React Bits** — https://reactbits.dev/get-started/index
Around 48K stars; MIT with Commons Clause, so use it freely in the site but
don't resell the components. Over 100 animated components across text
(split, blur, decrypted, scrambled, count up, scroll reveal, variable
proximity), animations (click spark, magnet, glare hover, sticker peel, pixel
transition, dither veil, halftone reveal), components (folder, stack, tilted
card, dock, masonry, lanyard, profile card) and backgrounds. Reach for it
first when you need a named effect; it's the widest free set.

**Aceternity UI** — https://ui.aceternity.com/components
Free copy-paste Tailwind and Motion components, with a paid all-access tier.
Big and loud by default: beams, spotlights, 3D cards, Macbook scroll. The
useful, quieter ones for this site are Link Preview, Timeline, Tracing Beam,
Direction Aware Hover, Focus Cards, Animated Tooltip and Compare (a
before-and-after slider). Reach for it for those; skip the backgrounds.

**Rare UI** — https://www.rareui.com/components
About 21 single-file components you add with the shadcn CLI: folder, gravity
letters, GitHub activity, step player, animated counter, voice note, scroll
progress, proximity sidebar, gooey nav, duration picker, emoji reaction,
notification bell. Reach for it for small, odd, memorable pieces. Behind a
bot check, so open it in a browser.

**ObsidianUI** — https://www.obsidianui.dev/components
A small set of animated React and Tailwind components: hover image, prism
effect, split showcase, art gallery, flip text, text reel, draggable marquee.
Reach for Hover Image or Art Gallery if Things ever needs a richer gallery.
Licence not stated on the site; check the repo before porting.

**EvilCharts** — https://evilcharts.com/docs
MIT, about 3K stars. Opinionated, animated chart components built with shadcn
on Recharts or ECharts, sharing one API. Reach for it if a case study or
Things entry ever needs a real chart (for example the Renmoney 60% to 87%
completion) rather than a sentence.

**Swift Pieces** — https://swiftpieces.com/components
SwiftUI, not web: 55 free native iOS components (MIT with Commons Clause) plus
a paid tier, including AI orbs, streaming replies, sheets and glass. Reach for
it when prototyping an iOS concept or a mobile case study artefact in Xcode.
Not usable in Framer.

**AI SDK Agents** — https://www.aisdkagents.com/
Agent UI patterns and templates built on the Vercel AI SDK. Reach for it if
the site ever gets an "ask Claude about my work" feature. Not for Framer.

---

## Part 4 · Sound

Added 2026-09-30, ahead of a sound design pass across the site. The first
sound on the site is the "another" flick on the footer gift, synthesised in
Web Audio so there's no file to load. Rules for the pass: sound only answers
something the visitor did, stays quiet, and one setting turns it all off.

**UI SFX** — https://uisfx.com/
936 interface sounds: 78 semantic cues (input, navigation, feedback, commerce,
rewards) each in 12 "feels" from Minimal to Zen. Code MIT, audio CC0. Install
from npm and synthesise live on the web, or download the tiny MP3 and Ogg
files. Reach for it first: one feel applied everywhere gives the site a
consistent voice.

**soundcn** — https://www.soundcn.xyz/
700+ curated UI sounds, MIT code with CC0 sounds, installed one at a time with
a shadcn-style command. Reach for it when you want to audition and pull a
single sound rather than adopt a whole palette.

**TypeUI sounds** — https://www.typeui.sh/ui-sounds
Sounds as copyable prompts (for example "Mechanical flick"), for an agent to
synthesise rather than files to download. Reach for it when a sound should be
generated to match the site, like the footer flick was. Behind a bot check, so
open it in a browser.

**use-sound** — https://github.com/joshwcomeau/use-sound
MIT, about 3K stars. Josh Comeau's React hook for playing short sounds with
sprites, volume and playback rate. Reach for it to wire file-based sounds into
the self-hosted site; in Framer, a small Web Audio helper does the same job.

**ZzFX** — https://github.com/KilledByAPixel/ZzFX
MIT. A tiny JavaScript sound generator: each sound is a short list of numbers,
with a designer to tune it. Reach for it for bespoke blips and chimes with no
audio files at all.

**Kenney UI Audio** — https://kenney.nl/assets/ui-audio
CC0 pack of clicks, switches and rollovers from a well-known game asset
maker. Reach for it when you need plain, dependable clicks.

---

## Rule

A skill or library earns a place here once it has been used on something real.
Until then it's a candidate. This file is not a collection.
