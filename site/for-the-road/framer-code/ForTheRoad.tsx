import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"
import { createPortal } from "react-dom"
import { addPropertyControls, ControlType, RenderTarget } from "framer"
// Framer's type checker can't resolve sibling code files, so the shape of the
// shared generator is declared here. It's the renderDitheredMark export in
// DitheredLogo.tsx.
// @ts-ignore
import * as Dithered from "./DitheredLogo.tsx"
type RenderMark = (o: { seed: number; dark: boolean; grid?: number }) => {
    canvas: HTMLCanvasElement
    grid: number
    ink: string
    paper: string | null
}
const renderDitheredMark: RenderMark = (Dithered as any).renderDitheredMark

// For the road. Nobody leaves a Nigerian house empty-handed, so every visit
// offers one small thing to take away: a visitor card, a wallpaper of the
// mark, a recipe, or a note. The pick is kept for the session; "another" moves
// to the next one.
//
// All four gifts are laid out in the same grid cell and only the chosen one is
// shown, so the card is always as tall as the tallest gift. Pressing "another"
// never changes its height, and the page never jumps under the cursor.

type Kind = "card" | "logo" | "recipe" | "note"
const KINDS: Kind[] = ["card", "logo", "recipe", "note"]
const KIND_LABEL: Record<Kind, string> = { card: "A visitor card", logo: "A wallpaper", recipe: "A recipe", note: "A note" }

// The label scrambles into the next one when "another" is pressed, settling
// left to right. Static on first render and under reduced motion.
const GLYPHS = "abcdefghijklmnopqrstuvwxyz"
function Scramble({ text }: { text: string }) {
    const [shown, setShown] = useState(text)
    const first = useRef(true)
    useEffect(() => {
        if (first.current) {
            first.current = false
            return
        }
        if (typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setShown(text)
            return
        }
        const start = performance.now()
        const DURATION = 420
        let raf = 0
        const step = (t: number) => {
            const p = Math.min(1, (t - start) / DURATION)
            const settled = Math.floor(p * text.length)
            let out = ""
            for (let i = 0; i < text.length; i++) {
                const ch = text[i]
                out += i < settled || ch === " " ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
            }
            setShown(out)
            if (p < 1) raf = requestAnimationFrame(step)
        }
        raf = requestAnimationFrame(step)
        return () => cancelAnimationFrame(raf)
    }, [text])
    return (
        <span aria-label={text} style={{ fontVariantNumeric: "tabular-nums" }}>
            <span aria-hidden="true">{shown}</span>
        </span>
    )
}


// One gift. Every panel stays in the layout so the tallest one sets the
// height; hidden ones are invisible and unreachable (inert). The shown one
// replays the swap-in animation each time it's picked.
function Stage({ children }: { children: (w: number, h: number) => ReactNode }) {
    const ref = useRef<HTMLDivElement>(null)
    const [box, setBox] = useState({ w: 380, h: 300 })
    useEffect(() => {
        const el = ref.current
        if (!el || typeof ResizeObserver === "undefined") return
        const measure = () => setBox((b) => (Math.abs(b.w - el.clientWidth) < 1 && Math.abs(b.h - el.clientHeight) < 1 ? b : { w: el.clientWidth, h: el.clientHeight }))
        measure()
        const ro = new ResizeObserver(measure)
        ro.observe(el)
        return () => ro.disconnect()
    }, [])
    return (
        <div ref={ref} className="ea-ftr-stage">
            {children(box.w, box.h)}
        </div>
    )
}

function Panel({ kind, active, seed, children }: { kind: Kind; active: Kind; seed: number; children: ReactNode }) {
    const on = kind === active
    return (
        <div
            className={on ? "ea-ftr-panel ea-ftr-swap" : "ea-ftr-panel"}
            key={on ? `${kind}-${seed}` : kind}
            data-active={on ? "true" : "false"}
            aria-hidden={on ? undefined : true}
            {...(on ? {} : { inert: "" as any })}
        >
            {children}
        </div>
    )
}

interface Recipe {
    title: string
    serves: string
    ingredients: string // one per line
    steps: string // one per line
}

interface Props {
    recipes: Recipe[]
    notes: string[]
    canvasPreview: Kind
    style?: CSSProperties
}

// Colour styles by stable token id (Background, Text, Text Secondary, Border, Surface).
const BG_TOKEN = "--token-a65aeb92-d759-4a39-b772-8775ba6f096c"
const C = {
    bg: `var(${BG_TOKEN}, rgb(255, 255, 255))`,
    text: "var(--token-dc11ae94-e5e0-46b4-a7bb-6a89927d0b69, rgb(10, 10, 10))",
    secondary: "var(--token-66a88aa6-8fc9-447d-b229-c1bafaea57af, rgb(89, 89, 89))",
    border: "var(--token-a5aa483f-4f79-4648-a71d-783f09603577, rgb(171, 171, 171))",
    surface: "var(--token-daafa54d-7b22-4a97-bd53-87b12775dffd, rgb(235, 235, 235))",
}

const KEY = "ea-for-the-road"
const SIZES = {
    desktop: { w: 2880, h: 1800, label: "Desktop" },
    phone: { w: 1290, h: 2796, label: "Phone" },
}
type SizeKey = keyof typeof SIZES

interface Pick {
    kind: Kind
    seed: number
    recipe: number
    note: number
}

function randomSeed() {
    return (Math.random() * 4294967295) >>> 0
}

function readPick(): Pick | null {
    try {
        const raw = sessionStorage.getItem(KEY)
        if (!raw) return null
        const p = JSON.parse(raw)
        if (p && KINDS.includes(p.kind)) return p as Pick
    } catch {}
    return null
}

function savePick(p: Pick) {
    try {
        sessionStorage.setItem(KEY, JSON.stringify(p))
    } catch {}
}

function lines(s: string) {
    return (s || "")
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)
}

function isDark(el: Element | null) {
    try {
        const v = getComputedStyle(el || document.documentElement).getPropertyValue(BG_TOKEN).trim()
        const m = v.match(/\d+(\.\d+)?/g)
        if (m && m.length >= 3) {
            const [r, g, b] = m.map(Number)
            return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 < 0.5
        }
        return window.matchMedia("(prefers-color-scheme: dark)").matches
    } catch {
        return false
    }
}

function download(canvas: HTMLCanvasElement, name: string, type = "image/png") {
    canvas.toBlob((blob) => {
        if (!blob) return
        const url = URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = name
        document.body.appendChild(a)
        a.click()
        a.remove()
        setTimeout(() => URL.revokeObjectURL(url), 2000)
    }, type, type === "image/jpeg" ? 0.92 : undefined)
}

function slug(s: string) {
    return (
        s
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "") || "recipe"
    )
}

// ── Wallpaper: Lagos and London, pinned ─────────────────────────────────────
// Enamel pins and die-cut decals, photographed (made with ChatGPT, one object
// per image, transparent), laid on a canvas fabric. Each visit picks a different
// set from the seed. The images sit on Framer's CDN and only the ones a visit
// uses are fetched, when the wallpaper panel needs them.
const WALL_CDN = "https://framerusercontent.com/images/"
const WALL_IMG: Record<string, string> = {
    "canvas": "axfJ00DZY91OpA8zI5hVcicEbg4.webp",
    "decal-brt": "KNHrPHNhiBD4jmkBIE3zOBEsIbg.webp",
    "decal-jollof": "XTWkceLvlGUODmZ28Hx6xWMelD8.webp",
    "decal-mindgap": "gahLfBIaTIOdCBT1MTy0sTLIyg.webp",
    "decal-oyster": "fTFPUrZcTeUW1raXwrtpzksyEo.webp",
    "decal-palm": "TKJeyABtcjHYVdzFur8s9al3Mc.webp",
    "decal-phonebox": "cs0F9IiieQt99LW45GIZiH3sJo.webp",
    "decal-pigeon": "7sN38iISdqdClVAhbsq4UaJolOA.webp",
    "decal-pint": "DNG6BH5G6dHXateRGc5tkDYFNw.webp",
    "decal-ticket": "vnOhNNDA9ioggmqxx20pjGLQpzA.webp",
    "decal-tubemap": "6a2K11HW3hCfL9okupGpnG3ucI.webp",
    "decal-umbrella": "Nn43OwoAeZURclEYpXbxhWk41cs.webp",
    "faith-bible": "MHEQ2lYXKyVqLDVgKfqqfsJ8E.webp",
    "faith-cross": "mIGoA7MTlIXhkXt7unhWJX5Vpw.webp",
    "lagos-agege": "Iv5OWQUaDVqDL6lQ8okOuctHnO4.webp",
    "lagos-blackberry": "dVNouqElC6JTigPkBUNl7odFTM.webp",
    "lagos-bridge": "TTLErKoJ8nrxMAqRYsH06VuW7Y.webp",
    "lagos-coins": "4nhDvbsAJ5uIddvpxCNYPhUc0.webp",
    "lagos-danfo": "sTcrbUqk2yLtLUPlNRcvmwLXKrg.webp",
    "lagos-generator": "Pqadr1XZqlIW2yEQnzCFNfj61vA.webp",
    "lagos-keke": "orj2DUVFJklJ7V6IM3fNQGkTfQ.webp",
    "lagos-nepa": "eAK4v76WI9wzvqWzqDtGMTbz5k.webp",
    "lagos-okada": "jbzUTaZkb6HvowntrfNGdymWHCI.webp",
    "lagos-palm": "KS1XEODp9lv8xA152oqbZ1zN4g.webp",
    "lagos-plane": "ZVqoo0unwS2zVuweqIAoQewB3Y.webp",
    "lagos-puffpuff": "LzrOU9GBfh6D5KiXfN93k5ADoIY.webp",
    "lagos-purewater": "Y12XqJ8H4id6SPSn1bEBlj638DI.webp",
    "lagos-suya": "JZi04se7K0Ot9UvI952dSGNHyE.webp",
    "london-bigben": "AtJzPjJHv0BSdZ2Dhk1OEpxVLLE.webp",
    "london-bike": "tEixVQRbR3Cg2hjLdclgM6MsCzA.webp",
    "london-bus": "A7gbCbwwT55ny889vJD1Wre8kc.webp",
    "london-cab": "lxAXXJdgnukAZ8MeHFTU9O1AlDA.webp",
    "london-fishchips": "4c2gL4IeZbHFcx1HhBdW5VgJYMU.webp",
    "london-pound": "HoAUezCgivfTMR9yDl1MVh43Sg.webp",
    "london-roundel": "yUjdPkGxXe1xJZiuyTjRWZ61CbU.webp",
    "london-sausageroll": "Uza0qBay17jdKvRbcCxA89foQ.webp",
    "london-tea": "YJwAkHwsiHhWtMx5nPdPmcNPZk.webp",
    "london-tower": "sPVjcCrBceH2CLRgt5WvUcn2wY.webp",
    "london-tube": "UyntTW4OfvUYAAwh4lV33dKGgY.webp",
    "note-clip": "FiOuufZCewBV5G0szny5cao0SE.webp",
    "note-graph": "UXl30gIkX9hRZuuTK41VmPKhGxM.webp",
    "note-lined": "t1Z7cY9rse1FsY7YpZKIKobVU.webp",
    "note-notebook": "m1Dub1f7PMz8nWSoqLEwbjIj5A.webp",
    "note-pin": "dunBrVCp0LBsYy3lmfVW2ibeYw.webp",
    "note-tag": "q2qQ2xqCjqDUFLyTpiJT4MVyy4.webp",
    "tape-masking": "oMSGSR9N1qKZgCgzQHdnixwpD8.webp",
    "tape-washi": "OfXOQZ42jtxyXSxxs7wePHjOwY.webp",
    "ticket-cream": "lINWz8bPNW3K9LOkTobK6onUQc.webp",
    "ticket-docket": "SCIO5IPdqbA6FfIpnASunlMeEc.webp",
    "ticket-mustard": "4H0bbQtPZEgcFPIoBixf3XKQNw.webp",
    "ticket-red": "ut7hs7iw2MFVN6FLO8MKG2BdIMk.webp",
}
const WALL_LAGOS = ["lagos-danfo", "lagos-bridge", "lagos-palm", "lagos-plane", "lagos-suya", "lagos-puffpuff", "lagos-okada", "lagos-purewater", "lagos-nepa", "lagos-generator", "lagos-keke", "lagos-blackberry", "lagos-agege", "lagos-coins"]
const WALL_LONDON = ["london-bus", "london-cab", "london-bigben", "london-tower", "london-tea", "london-fishchips", "london-sausageroll", "london-bike", "london-pound", "london-roundel", "london-tube"]
const WALL_DECALS = ["decal-phonebox", "decal-palm", "decal-umbrella", "decal-brt", "decal-jollof", "decal-oyster", "decal-mindgap", "decal-pigeon", "decal-pint", "decal-tubemap"]
const WALL_FAITH = ["faith-bible", "faith-cross"]
// Grounds are picked rather than random: each sits well with the reds, yellows,
// blues and greens of the pins. Black is in the dark set. [hue, saturation, lightness]
const WALL_GROUNDS = {
    light: [[40, 34, 78], [110, 16, 68], [210, 24, 70], [34, 38, 64], [30, 8, 72], [350, 22, 76]],
    dark: [[0, 0, 5], [0, 0, 5], [222, 40, 12], [150, 30, 11], [28, 16, 10], [275, 24, 13]],
}

const wallImgs: Record<string, HTMLImageElement> = {}
const wallLoading: Record<string, Promise<void>> = {}
function wallLoad(name: string): Promise<void> {
    if (wallImgs[name] || !WALL_IMG[name]) return Promise.resolve()
    if (!wallLoading[name]) {
        wallLoading[name] = new Promise((res) => {
            const im = new Image()
            im.crossOrigin = "anonymous"
            im.onload = () => {
                wallImgs[name] = im
                res()
            }
            im.onerror = () => {
                delete wallLoading[name]
                res()
            }
            im.src = WALL_CDN + WALL_IMG[name]
        })
    }
    return wallLoading[name]
}

function wallShuffle<T>(a: T[], rnd: () => number): T[] {
    return a.map((v) => [rnd(), v] as const).sort((p, q) => p[0] - q[0]).map((p) => p[1])
}

// Which objects a visit gets: two Lagos and two London pins (a token of faith
// takes one pin spot most visits), the ticket, one more decal, and two small decals.
function wallPlan(seed: number) {
    const rnd = rngFrom(seed ^ 0x51ed)
    const have = (l: string[]) => l.filter((n) => WALL_IMG[n])
    const lagos = wallShuffle(have(WALL_LAGOS), rnd)
    const london = wallShuffle(have(WALL_LONDON), rnd)
    const decals = wallShuffle(have(WALL_DECALS), rnd)
    const faith = wallShuffle(have(WALL_FAITH), rnd)
    const pins = wallShuffle([lagos[0], london[0], lagos[1], london[1]], rnd)
    if (faith.length && rnd() < 0.6) pins[3] = faith[0]
    const big = wallShuffle([pins[1], pins[2], pins[3], "decal-ticket", decals[0]], rnd)
    const smalls = [decals[1], decals[2]]
    return { hero: pins[0], big, smalls }
}
function wallNames(seed: number) {
    const p = wallPlan(seed)
    return ["canvas", p.hero, ...p.big, ...p.smalls].filter(Boolean) as string[]
}
function wallReady(seed: number): Promise<void> {
    const all = Promise.all(wallNames(seed).map(wallLoad)).then(() => undefined)
    return Promise.race([all, new Promise<void>((r) => setTimeout(r, 9000))])
}

// A contact shadow, then a soft one, then the object. Pieces are kept on the sheet.
function wallLay(ctx: CanvasRenderingContext2D, im: HTMLImageElement, x: number, y: number, rot: number, size: number, W: number, H: number, pinned: boolean) {
    const sc = Math.min((size / Math.sqrt(im.width * im.height)) * 0.8, 1.4)
    const w = im.width * sc
    const h = im.height * sc
    const r = (Math.hypot(w, h) / 2) * 0.8
    x = Math.min(Math.max(x, r + W * 0.015), W - r - W * 0.015)
    y = Math.min(Math.max(y, r + W * 0.015), H - r - W * 0.015)
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(rot)
    ctx.shadowColor = "rgba(0,0,0,.55)"
    ctx.shadowBlur = W * (pinned ? 0.004 : 0.003)
    ctx.shadowOffsetY = W * (pinned ? 0.003 : 0.0015)
    ctx.shadowOffsetX = W * 0.0012
    ctx.drawImage(im, -w / 2, -h / 2, w, h)
    ctx.shadowColor = "rgba(0,0,0,.32)"
    ctx.shadowBlur = W * (pinned ? 0.02 : 0.012)
    ctx.shadowOffsetY = W * (pinned ? 0.012 : 0.006)
    ctx.shadowOffsetX = W * (pinned ? 0.005 : 0.002)
    ctx.drawImage(im, -w / 2, -h / 2, w, h)
    ctx.restore()
}

function wallpaper(seed: number, dark: boolean, size: SizeKey, scale = 1) {
    const w = Math.round(SIZES[size].w * scale)
    const h = Math.round(SIZES[size].h * scale)
    const out = document.createElement("canvas")
    out.width = w
    out.height = h
    const ctx = out.getContext("2d")!
    wallGround(ctx, w, h, seed, dark)

    const u = Math.min(w, h)
    const desk = size === "desktop"
    const slots = desk
        ? [[0.5, 0.5, 0.52, -0.04], [0.24, 0.27, 0.34, -0.1], [0.79, 0.25, 0.34, 0.08], [0.2, 0.77, 0.34, 0.06], [0.8, 0.77, 0.34, -0.05], [0.88, 0.5, 0.22, 0.1]]
        : [[0.5, 0.46, 0.72, 0.04], [0.5, 0.13, 0.54, -0.06], [0.74, 0.71, 0.46, 0.1], [0.27, 0.72, 0.5, -0.05], [0.27, 0.89, 0.38, 0.04], [0.74, 0.89, 0.36, -0.06]]
    const smalls = desk ? [[0.07, 0.52, 0.26, -0.2], [0.58, 0.84, 0.24, 0.2]] : [[0.13, 0.3, 0.3, 0.2], [0.88, 0.5, 0.3, -0.2]]
    const plan = wallPlan(seed)
    const jit = rngFrom(seed ^ 0x77a1)
    const isPin = (n: string) => !n.startsWith("decal-")
    const placed: [string, number[]][] = [[plan.hero, slots[0]]]
    plan.big.forEach((n, i) => placed.push([n, slots[i + 1]]))
    plan.smalls.forEach((n, i) => n && placed.push([n, smalls[i]]))
    placed.forEach(([n, sl]) => {
        const im = wallImgs[n]
        if (im) wallLay(ctx, im, sl[0] * w, sl[1] * h, sl[3] + (jit() - 0.5) * 0.06, u * sl[2], w, h, isPin(n))
    })
    return out
}

// ── Note: written on paper, pinned to canvas ────────────────────────────────
// A blank paper (made with ChatGPT, transparent) with the note set on it in
// ballpoint blue, held down by tape, a clip or a pin, on the same canvas as the
// wallpaper. Each paper is levelled in code (base) so the writing sits on its
// printed rules. Measurements are fractions of the paper's width.
const NOTE_PAPERS: Record<string, { base: number; box: number[]; width: number; top: number; half: number; pin?: number; rules?: { first: number; pitch: number; count: number }; hold: string[] }> = {
    "note-lined": { base: 0.105, box: [0, 0.06, 0.8, 0.36], width: 0.92, top: -0.3, half: 0.45, rules: { first: -0.193, pitch: 0.055, count: 9 }, hold: ["tape-masking", "tape-masking"] },
    "note-notebook": { base: 0.075, box: [0.07, 0.02, 0.62, 0.66], width: 0.86, top: -0.42, half: 0.42, rules: { first: -0.244, pitch: 0.0745, count: 8 }, hold: ["tape-washi"] },
    "note-graph": { base: 0.08, box: [0, 0.02, 0.7, 0.64], width: 0.84, top: -0.46, half: 0.43, hold: ["note-clip"] },
    "note-tag": { base: -0.25, box: [-0.01, 0.17, 0.35, 0.5], width: 0.66, top: -0.5, half: 0.3, pin: -0.33, hold: ["note-pin"] },
}
const NOTE_ORDER = Object.keys(NOTE_PAPERS)
const noteKey = (seed: number) => NOTE_ORDER[(seed >>> 3) % NOTE_ORDER.length]
function noteNames(seed: number) {
    const k = noteKey(seed)
    return ["canvas", k, ...NOTE_PAPERS[k].hold]
}
function noteReady(seed: number): Promise<void> {
    const all = Promise.all(noteNames(seed).map(wallLoad)).then(() => undefined)
    return Promise.race([all, new Promise<void>((r) => setTimeout(r, 9000))])
}

function noteShadowed(ctx: CanvasRenderingContext2D, im: HTMLImageElement, x: number, y: number, w: number, h: number, rot: number, soft: number, W: number) {
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(rot)
    ctx.shadowColor = "rgba(0,0,0,.5)"
    ctx.shadowBlur = W * 0.004
    ctx.shadowOffsetY = W * 0.003
    ctx.drawImage(im, -w / 2, -h / 2, w, h)
    ctx.shadowColor = "rgba(0,0,0,.3)"
    ctx.shadowBlur = W * soft
    ctx.shadowOffsetY = W * soft * 0.7
    ctx.shadowOffsetX = W * soft * 0.3
    ctx.drawImage(im, -w / 2, -h / 2, w, h)
    ctx.restore()
}

function noteImage(seed: number, dark: boolean, text: string, scale = 1) {
    const W = Math.round(1280 * scale)
    const H = Math.round(1600 * scale)
    const out = document.createElement("canvas")
    out.width = W
    out.height = H
    const ctx = out.getContext("2d")!
    wallGround(ctx, W, H, seed, dark)
    const rnd = rngFrom(seed ^ 0x6e07)
    const key = noteKey(seed)
    const P = NOTE_PAPERS[key]
    const paper = wallImgs[key]
    if (!paper) return out
    const pw = W * P.width
    const ph = pw * (paper.height / paper.width)
    const rot = (rnd() - 0.5) * 0.07
    const cx = W / 2
    const cy = H * 0.47
    noteShadowed(ctx, paper, cx, cy, pw, ph, rot + P.base, 0.018, W)

    // The writing and what holds the paper down are drawn in the levelled frame.
    ctx.save()
    ctx.translate(cx, cy)
    ctx.rotate(rot)
    const bx = (P.box[0] - P.box[2] / 2) * pw
    const by = (P.box[1] - P.box[3] / 2) * pw
    const bw = P.box[2] * pw
    const bh = P.box[3] * pw
    let fs = pw * 0.075
    let lines: string[] = []
    let base: number[] = []
    let sign = by + bh
    ctx.fillStyle = "hsl(224 72% 30%)"
    ctx.globalAlpha = 0.92
    ctx.textBaseline = "alphabetic"
    ctx.textAlign = "left"
    if (P.rules) {
        const R = P.rules
        const y = (k: number) => (R.first + k * R.pitch) * pw
        for (let m = 0.8; m > 0.45; m -= 0.05) {
            fs = R.pitch * pw * m
            ctx.font = `500 ${fs}px Inter, system-ui, sans-serif`
            lines = wrapText(ctx, text, bw)
            if (2 + lines.length <= R.count - 1) {
                base = lines.map((_, i) => y(2 + i) - fs * 0.14)
                break
            }
        }
        if (!base.length) base = lines.map((_, i) => y(2 + i) - fs * 0.14)
        sign = y(R.count - 1) - fs * 0.14
    } else {
        for (fs = pw * 0.075; fs > pw * 0.03; fs -= 2) {
            ctx.font = `500 ${fs}px Inter, system-ui, sans-serif`
            lines = wrapText(ctx, text, bw)
            if (lines.length * fs * 1.32 + fs * 1.6 < bh) break
        }
        base = lines.map((_, i) => by + fs + i * fs * 1.32)
    }
    lines.forEach((ln, i) => {
        ctx.save()
        ctx.translate(bx, base[i])
        ctx.rotate((rnd() - 0.5) * 0.01)
        ctx.fillText(ln, 0, 0)
        ctx.restore()
    })
    ctx.font = `500 ${fs * 0.7}px Inter, system-ui, sans-serif`
    ctx.textAlign = "right"
    ctx.fillText("Early Attoh", bx + bw, sign)
    ctx.globalAlpha = 1
    P.hold.forEach((n, i) => {
        const im = wallImgs[n]
        if (!im) return
        if (n.startsWith("tape")) {
            const w = pw * 0.26
            const h = w * (im.height / im.width)
            const two = P.hold.length > 1
            const sx = two ? (i === 0 ? -1 : 1) : 0
            ctx.save()
            ctx.translate(sx * P.half * pw * 0.8, P.top * pw + h * 0.1)
            ctx.rotate(two ? sx * -0.6 : -0.08)
            ctx.globalCompositeOperation = "multiply"
            ctx.globalAlpha = 0.78
            ctx.shadowColor = "rgba(0,0,0,.25)"
            ctx.shadowBlur = W * 0.004
            ctx.shadowOffsetY = W * 0.002
            ctx.drawImage(im, -w / 2, -h / 2, w, h)
            ctx.restore()
        } else if (n === "note-clip") {
            const w = pw * 0.2
            noteShadowed(ctx, im, P.half * pw * 0.72, P.top * pw + w * (im.height / im.width) * 0.55, w, w * (im.height / im.width), 0.9, 0.01, W)
        } else if (n === "note-pin") {
            const w = pw * 0.15
            noteShadowed(ctx, im, 0, (P.pin ?? -0.3) * pw, w, w * (im.height / im.width), 0, 0.012, W)
        }
    })
    ctx.restore()
    return out
}

// The ground the wallpaper and the note share: a picked colour with the canvas weave over it.
function wallGround(ctx: CanvasRenderingContext2D, w: number, h: number, seed: number, dark: boolean) {
    const set = dark ? WALL_GROUNDS.dark : WALL_GROUNDS.light
    const g = set[(seed >>> 5) % set.length]
    ctx.fillStyle = `hsl(${g[0]} ${g[1]}% ${g[2]}%)`
    ctx.fillRect(0, 0, w, h)
    const weave = wallImgs["canvas"]
    if (weave) {
        ctx.save()
        ctx.globalCompositeOperation = dark ? "soft-light" : "multiply"
        ctx.globalAlpha = dark ? 0.7 : 0.5
        const k = w / 1100
        const pt = ctx.createPattern(weave, "repeat")
        if (pt) {
            ctx.scale(k, k)
            ctx.fillStyle = pt
            ctx.fillRect(0, 0, w / k, h / k)
        }
        ctx.restore()
    }
    const vg = ctx.createRadialGradient(w / 2, h * 0.45, w * 0.1, w / 2, h / 2, Math.max(w, h) * 0.75)
    vg.addColorStop(0, dark ? "rgba(255,255,255,.05)" : "rgba(255,255,255,.16)")
    vg.addColorStop(1, dark ? "rgba(0,0,0,.42)" : "rgba(0,0,0,.22)")
    ctx.fillStyle = vg
    ctx.fillRect(0, 0, w, h)
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, max: number) {
    const words = text.split(/\s+/)
    const out: string[] = []
    let line = ""
    for (const word of words) {
        const test = line ? line + " " + word : word
        if (ctx.measureText(test).width > max && line) {
            out.push(line)
            line = word
        } else line = test
    }
    if (line) out.push(line)
    return out
}

// Recipe card as a small PNG, always light so it prints and reads anywhere.
// ── Recipe: printed on a ticket ─────────────────────────────────────────────
// A blank embossed ticket (made with ChatGPT, transparent) with the recipe set
// on its body and the keepsake line on the tear-off stub, on the same canvas as
// the wallpaper and the note. The text is sized to fit, so a longer recipe gets
// smaller type, never a clipped one. Measurements are fractions of the ticket.
const TICKETS: Record<string, { width: number; body: number[]; stub: number[]; ink: string; hold: string; emboss: boolean }> = {
    "ticket-cream": { width: 0.76, body: [0.13, 0.17, 0.74, 0.52], stub: [0.13, 0.82, 0.74, 0.12], ink: "#2b1f14", hold: "tape-masking", emboss: true },
    "ticket-red": { width: 0.76, body: [0.13, 0.17, 0.74, 0.52], stub: [0.13, 0.82, 0.74, 0.12], ink: "#fff1d6", hold: "tape-masking", emboss: true },
    "ticket-mustard": { width: 0.76, body: [0.13, 0.17, 0.74, 0.52], stub: [0.13, 0.82, 0.74, 0.12], ink: "#2a1a05", hold: "note-pin", emboss: true },
    "ticket-docket": { width: 0.68, body: [0.12, 0.1, 0.76, 0.65], stub: [0.12, 0.86, 0.76, 0.1], ink: "#2a2a2a", hold: "note-clip", emboss: false },
}
const TICKET_ORDER = Object.keys(TICKETS)
const ticketKey = (seed: number) => TICKET_ORDER[(seed >>> 3) % TICKET_ORDER.length]
function ticketReady(seed: number): Promise<void> {
    const all = Promise.all(["canvas", ticketKey(seed), TICKETS[ticketKey(seed)].hold].map(wallLoad)).then(() => undefined)
    return Promise.race([all, new Promise<void>((r) => setTimeout(r, 9000))])
}
const letterSpace = (ctx: CanvasRenderingContext2D, px: number) => {
    ;(ctx as any).letterSpacing = `${px}px`
}

type TicketRow = { t: string; size: number; weight: number; gap: number; align: CanvasTextAlign; ls: number }
function ticketRows(ctx: CanvasRenderingContext2D, r: Recipe, u: number, bw: number, m: number) {
    const rows: TicketRow[] = []
    const add = (text: string, size: number, weight: number, gap: number, align: CanvasTextAlign, ls = 0) => {
        ctx.font = `${weight} ${size * u * m}px Inter, system-ui, sans-serif`
        letterSpace(ctx, ls * u * m)
        wrapText(ctx, text, bw).forEach((t, i) => rows.push({ t, size: size * u * m, weight, gap: i === 0 ? gap * u * m : 0, align, ls: ls * u * m }))
    }
    add("FOR THE ROAD", 19, 600, 0, "center", 4)
    add(r.title, 54, 700, 14, "center")
    if (r.serves) add(r.serves, 24, 400, 8, "center")
    add("YOU NEED", 19, 700, 44, "left", 3)
    lines(r.ingredients).forEach((l, i) => add(l, 26, 400, i === 0 ? 12 : 5, "left"))
    add("THEN", 19, 700, 38, "left", 3)
    lines(r.steps).forEach((l, i) => add(`${i + 1}.  ${l}`, 26, 400, i === 0 ? 12 : 11, "left"))
    let h = 0
    rows.forEach((row) => (h += row.gap + row.size * 1.38))
    return { rows, h }
}

// Pressed into the card: a light edge below the ink.
function ticketInk(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, color: string, emboss: boolean, dark: boolean) {
    if (emboss) {
        ctx.fillStyle = dark ? "rgba(0,0,0,.25)" : "rgba(255,255,255,.55)"
        ctx.fillText(text, x, y + 1.4)
    }
    ctx.fillStyle = color
    ctx.fillText(text, x, y)
}

function recipeTicket(seed: number, dark: boolean, r: Recipe, scale = 1) {
    const W = Math.round(1280 * scale)
    const H = Math.round(2000 * scale)
    const out = document.createElement("canvas")
    out.width = W
    out.height = H
    const ctx = out.getContext("2d")!
    wallGround(ctx, W, H, seed, dark)
    const rnd = rngFrom(seed ^ 0x7ec1)
    const key = ticketKey(seed)
    const T = TICKETS[key]
    const im = wallImgs[key]
    if (!im) return out
    const pw = W * T.width
    const ph = pw * (im.height / im.width)
    const rot = (rnd() - 0.5) * 0.05
    const cx = W / 2
    const cy = H * 0.5
    noteShadowed(ctx, im, cx, cy, pw, ph, rot, 0.02, W)

    ctx.save()
    ctx.translate(cx, cy)
    ctx.rotate(rot)
    ctx.translate(-pw / 2, -ph / 2)
    const u = pw / 1000
    const bx = T.body[0] * pw
    const by = T.body[1] * ph
    const bw = T.body[2] * pw
    const bh = T.body[3] * ph
    ctx.textBaseline = "alphabetic"
    ctx.globalAlpha = 0.95
    let m = 1.15
    let lay = ticketRows(ctx, r, u, bw, m)
    for (; m > 0.4; m -= 0.03) {
        lay = ticketRows(ctx, r, u, bw, m)
        if (lay.h <= bh) break
    }
    lay = ticketRows(ctx, r, u, bw, m)
    let y = by + Math.max(0, (bh - lay.h) * 0.12)
    lay.rows.forEach((row) => {
        y += row.gap
        ctx.font = `${row.weight} ${row.size}px Inter, system-ui, sans-serif`
        letterSpace(ctx, row.ls)
        ctx.textAlign = row.align
        ticketInk(ctx, row.t, row.align === "center" ? bx + bw / 2 : bx, y + row.size * 0.98, T.ink, T.emboss, dark)
        y += row.size * 1.38
    })
    // The stub, to be torn off.
    const sx = T.stub[0] * pw
    const sy = T.stub[1] * ph
    const sw = T.stub[2] * pw
    const sh = T.stub[3] * ph
    ctx.textAlign = "center"
    letterSpace(ctx, 3 * u)
    ctx.font = `700 ${22 * u}px Inter, system-ui, sans-serif`
    ticketInk(ctx, "EARLY ATTOH", sx + sw / 2, sy + sh * 0.46, T.ink, T.emboss, dark)
    letterSpace(ctx, 0)
    ctx.font = `500 ${19 * u}px Inter, system-ui, sans-serif`
    ticketInk(ctx, "earlyattoh.com", sx + sw / 2, sy + sh * 0.46 + 30 * u, T.ink, T.emboss, dark)
    ctx.restore()

    // What holds it down.
    const hd = wallImgs[T.hold]
    if (hd) {
        ctx.save()
        ctx.translate(cx, cy)
        ctx.rotate(rot)
        if (T.hold === "tape-masking") {
            const w = pw * 0.3
            const h = w * (hd.height / hd.width)
            ctx.translate(-pw * 0.34, -ph / 2 + h * 0.35)
            ctx.rotate(-0.62)
            ctx.globalCompositeOperation = "multiply"
            ctx.globalAlpha = 0.78
            ctx.shadowColor = "rgba(0,0,0,.25)"
            ctx.shadowBlur = W * 0.004
            ctx.shadowOffsetY = W * 0.002
            ctx.drawImage(hd, -w / 2, -h / 2, w, h)
        } else if (T.hold === "note-pin") {
            const w = pw * 0.12
            noteShadowed(ctx, hd, pw * 0.3, -ph / 2 + w * 0.6, w, w * (hd.height / hd.width), 0.1, 0.012, W)
        } else {
            const w = pw * 0.16
            noteShadowed(ctx, hd, pw * 0.3, -ph / 2 + w * 0.5, w, w * (hd.height / hd.width), 0.9, 0.01, W)
        }
        ctx.restore()
    }
    return out
}

function esc(s: string) {
    return s.replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch] as string)
}

function printRecipe(r: Recipe) {
    const w = window.open("", "_blank")
    if (!w) return
    const ing = lines(r.ingredients).map((l) => `<li>${esc(l)}</li>`).join("")
    const steps = lines(r.steps).map((l) => `<li>${esc(l)}</li>`).join("")
    w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${esc(r.title)}</title>
<style>body{font:16px/1.6 Inter,system-ui,sans-serif;color:#0a0a0a;max-width:34em;margin:48px auto;padding:0 24px}
h1{font-size:28px;margin:0 0 4px}p{color:#595959;margin:0 0 24px}h2{font-size:16px;margin:24px 0 8px}
ul,ol{padding-left:1.2em;margin:0}li{margin:4px 0}footer{margin-top:40px;color:#7e7e7e;font-size:13px}
@media print{body{margin:0 auto}}</style></head><body>
<p>For the road</p><h1>${esc(r.title)}</h1>${r.serves ? `<p>${esc(r.serves)}</p>` : ""}
<h2>You need</h2><ul>${ing}</ul><h2>Then</h2><ol>${steps}</ol><footer>earlyattoh.com</footer>
<script>window.onload=function(){window.print()}<\/script></body></html>`)
    w.document.close()
}


// ── Visitor card ─────────────────────────────────────────────────────────────
// After the Arc member card. Every visitor gets a card with this visit's mark
// as the art, their name if they add one, a title earned from where they've
// been, a stamp for each part of the site they've visited, and the date they
// first came. The accent colour is the mark's own ink, so no two match.

const VISITS_KEY = "ea-visits"
const NAME_KEY = "ea-visitor-name"
const SECTIONS = [
    { key: "career", label: "Career", letter: "C", test: /^\/work/ },
    { key: "notes", label: "Notes", letter: "N", test: /^\/notes/ },
    { key: "playlists", label: "Playlists", letter: "P", test: /^\/playlists/ },
    { key: "things", label: "Things", letter: "T", test: /^\/things/ },
    { key: "about", label: "About", letter: "A", test: /^\/about/ },
] as const
type SectionKey = (typeof SECTIONS)[number]["key"]
interface Visits {
    first: string
    seen: Partial<Record<SectionKey, number>>
}

function readVisits(): Visits {
    try {
        const v = JSON.parse(localStorage.getItem(VISITS_KEY) || "null")
        if (v && v.first && v.seen) return v
    } catch {}
    return { first: new Date().toISOString(), seen: {} }
}

// Which section is on screen. The address is the obvious place to look, but
// Framer's editor preview doesn't always put the page path there, so this also
// checks the whole URL, the nav link Framer marks as current, and the page
// title, in that order.
function currentSection() {
    const byPath = (p: string) => SECTIONS.find((s) => s.test.test(p))
    const hit = byPath(window.location.pathname)
    if (hit) return hit
    const url = window.location.href
    const inUrl = SECTIONS.find((s) => new RegExp(`[/=#]${s.test.source.slice(3)}(\\b|/|$)`).test(url))
    if (inUrl) return inUrl
    const current = document.querySelectorAll("a[data-framer-page-link-current]")
    for (const a of Array.from(current)) {
        try {
            const p = new URL(a.getAttribute("href") || "", window.location.href).pathname
            const h = byPath(p)
            if (h) return h
        } catch {}
    }
    const title = document.title.toLowerCase()
    return SECTIONS.find((s) => new RegExp(`\\b${s.label.toLowerCase()}\\b`).test(title) || (s.key === "career" && /\bcase stud/.test(title)))
}

// A fingerprint of the current page, so the watcher knows when it changed.
function pageKey() {
    const cur = Array.from(document.querySelectorAll("a[data-framer-page-link-current]"))
        .map((a) => a.getAttribute("href"))
        .join(",")
    return `${window.location.href}|${cur}|${document.title}`
}

// Stamp the section of the current page. Runs on every page, since this card
// lives in the shared footer.
function recordVisit(): Visits {
    const v = readVisits()
    const hit = currentSection()
    if (hit) v.seen[hit.key] = Date.now()
    try {
        localStorage.setItem(VISITS_KEY, JSON.stringify(v))
    } catch {}
    return v
}

// Titles, earned from where the visitor has been. First match wins.
function titleFor(v: Visits) {
    const s = v.seen
    const n = Object.keys(s).length
    if (n >= SECTIONS.length) return "Stayed a While"
    if (s.career && s.notes) return "Deep Reader"
    if (s.playlists) return "Crate Digger"
    if (s.things) return "Curious Wanderer"
    if (s.career) return "Here for the Work"
    if (s.notes) return "Close Reader"
    if (s.about) return "Friendly Stranger"
    return "Was Here"
}

function parseColour(c: string): [number, number, number] {
    const hex = c.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)
    if (hex) {
        const h = hex[1].length === 3 ? hex[1].split("").map((x) => x + x).join("") : hex[1]
        return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number]
    }
    const m = c.match(/\d+(\.\d+)?/g)
    return m && m.length >= 3 ? [Number(m[0]), Number(m[1]), Number(m[2])] : [10, 10, 10]
}

// The mark's more colourful half (its ink or its paper), so a teal mark gives
// a teal card rather than a black one.
function vivid(ink: string, paper: string | null) {
    const sat = (c: string) => {
        const [r, g, b] = parseColour(c)
        return Math.max(r, g, b) - Math.min(r, g, b)
    }
    return paper && sat(paper) > sat(ink) ? paper : ink
}

// The accent, darkened until it reads on the cream card.
function accentFor(ink: string) {
    let [r, g, b] = parseColour(ink)
    const lum = () => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
    while (lum() > 0.36) {
        r *= 0.9
        g *= 0.9
        b *= 0.9
    }
    return { solid: `rgb(${r | 0}, ${g | 0}, ${b | 0})`, alpha: (a: number) => `rgba(${r | 0}, ${g | 0}, ${b | 0}, ${a})` }
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
    ctx.beginPath()
    ctx.moveTo(x + r, y)
    ctx.arcTo(x + w, y, x + w, y + h, r)
    ctx.arcTo(x + w, y + h, x, y + h, r)
    ctx.arcTo(x, y + h, x, y, r)
    ctx.arcTo(x, y, x + w, y, r)
    ctx.closePath()
}

function ringText(ctx: CanvasRenderingContext2D, text: string, cx: number, cy: number, r: number) {
    const chars = text.split("")
    const step = (Math.PI * 2) / chars.length
    chars.forEach((ch, i) => {
        const a = -Math.PI / 2 + i * step
        ctx.save()
        ctx.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r)
        ctx.rotate(a + Math.PI / 2)
        ctx.fillText(ch, 0, 0)
        ctx.restore()
    })
}


// ── Card art: a mesh gradient ────────────────────────────────────────────────
// Soft blobs of colour on a base, with fine grain, after Paper's mesh and grain
// gradients. Drawn on the same canvas as the rest of the card so the saved
// image matches the screen. Colours are relatives of this visit's mark (its
// hue, and neighbours either side), placed by the visit's seed, so every card
// gets its own colourway.

function toHsl([r, g, b]: [number, number, number]): [number, number, number] {
    r /= 255; g /= 255; b /= 255
    const max = Math.max(r, g, b), min = Math.min(r, g, b)
    const l = (max + min) / 2
    if (max === min) return [0, 0, l]
    const d = max - min
    const s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4
    return [h * 60, s, l]
}
const hsla = (h: number, s: number, l: number, a = 1) =>
    `hsla(${((h % 360) + 360) % 360}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%, ${a})`

function meshGradient(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, radius: number, seed: number, colour: string, dark = false) {
    let rs = (seed ^ 0x9e3779b9) >>> 0 || 1
    const rnd = () => ((rs = (rs * 1664525 + 1013904223) >>> 0) / 4294967296)
    const [hue, sat0] = toHsl(parseColour(colour))
    const sat = Math.max(0.65, sat0)
    const drift = (rnd() < 0.5 ? -1 : 1) * (22 + rnd() * 18)
    const dl = dark ? -0.3 : 0
    const stops = [
        hsla(hue, sat, 0.55 + dl),
        hsla(hue + drift, sat, 0.6 + dl),
        hsla(hue - drift * 0.8, Math.min(1, sat + 0.1), 0.5 + dl),
        hsla(hue + drift * 1.8, sat, 0.66 + dl),
        hsla(hue, Math.min(1, sat + 0.15), 0.38 + dl * 0.6),
    ]
    ctx.save()
    roundRect(ctx, x, y, w, h, radius)
    ctx.clip()
    ctx.fillStyle = hsla(hue + drift * 0.4, sat * 0.9, dark ? 0.2 : 0.7)
    ctx.fillRect(x, y, w, h)
    for (let k = 0; k < stops.length; k++) {
        const cx = x + w * (0.1 + rnd() * 0.8)
        const cy = y + h * (0.1 + rnd() * 0.8)
        const r = Math.max(w, h) * (0.45 + rnd() * 0.45)
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r)
        g.addColorStop(0, stops[k])
        g.addColorStop(1, stops[k].replace(/, 1\)$/, ", 0)"))
        ctx.fillStyle = g
        ctx.fillRect(x, y, w, h)
    }
    // Grain, so it reads as printed rather than rendered.
    const n = document.createElement("canvas")
    n.width = n.height = 96
    const nc = n.getContext("2d")!
    const img = nc.createImageData(96, 96)
    for (let i = 0; i < img.data.length; i += 4) {
        const v = rnd() * 255
        img.data[i] = img.data[i + 1] = img.data[i + 2] = v
        img.data[i + 3] = 22
    }
    nc.putImageData(img, 0, 0)
    const pat = ctx.createPattern(n, "repeat")
    if (pat) {
        ctx.globalCompositeOperation = "overlay"
        ctx.fillStyle = pat
        ctx.fillRect(x, y, w, h)
    }
    ctx.restore()
}

// ── Watermark ────────────────────────────────────────────────────────────────
// Faint secure-paper linework behind the card: guilloché bands or topographic
// contours, chosen per card. Kept very low contrast so it never competes with
// the name, title, stamps, date or seal.

const rngFrom = (seed: number) => {
    let rs = seed >>> 0 || 1
    return () => ((rs = (rs * 1664525 + 1013904223) >>> 0) / 4294967296)
}

function guilloche(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, seed: number, stroke: string, lw: number) {
    const rnd = rngFrom(seed ^ 0x51ed)
    const lines = 30
    const f1 = (2 + rnd() * 2) / w
    const f2 = (5 + rnd() * 3) / w
    const a1 = h * 0.035
    const a2 = h * 0.012
    ctx.save()
    ctx.strokeStyle = stroke
    ctx.lineWidth = lw
    for (let set = 0; set < 2; set++) {
        const ph = rnd() * Math.PI * 2
        for (let k = 0; k <= lines; k++) {
            const by = y + (h * k) / lines
            ctx.beginPath()
            for (let px = 0; px <= w; px += w / 120) {
                const yy = by + a1 * Math.sin((px * f1 + k * 0.38) * Math.PI * 2 + ph + set * Math.PI) + a2 * Math.sin((px * f2 - k * 0.21) * Math.PI * 2)
                px === 0 ? ctx.moveTo(x + px, yy) : ctx.lineTo(x + px, yy)
            }
            ctx.stroke()
        }
    }
    ctx.restore()
}

function contours(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, seed: number, stroke: string, lw: number, rings = 11) {
    const rnd = rngFrom(seed ^ 0x70f0)
    ctx.save()
    ctx.strokeStyle = stroke
    ctx.lineWidth = lw
    const centres = 3
    const step = Math.max(w, h) * 0.055
    for (let c = 0; c < centres; c++) {
        const cx = x + w * (0.1 + rnd() * 0.8)
        const cy = y + h * (0.1 + rnd() * 0.8)
        const waves = [1 + Math.floor(rnd() * 2), 3 + Math.floor(rnd() * 2), 5]
        const phases = waves.map(() => rnd() * Math.PI * 2)
        for (let i = 1; i <= rings; i++) {
            const r0 = i * step
            ctx.beginPath()
            for (let a = 0; a <= 96; a++) {
                const t = (a / 96) * Math.PI * 2
                let rr = r0
                waves.forEach((n, j) => (rr += r0 * (0.12 / (j + 1)) * Math.sin(n * t + phases[j] + i * 0.15)))
                const px = cx + Math.cos(t) * rr
                const py = cy + Math.sin(t) * rr * 0.86
                a === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)
            }
            ctx.closePath()
            ctx.stroke()
        }
    }
    ctx.restore()
}

// ── Seal ─────────────────────────────────────────────────────────────────────
// Eight treatments: the four seals from the card concepts (guilloché,
// topographic, monogram field, stamp inventory) and the four seal explorations
// (OVI rosette, contour mark, archive seal, visitor treasury). One is chosen
// per card from its seed and stays with that card for preview, copy and the
// saved image. Each is printed in a two or three colour "optically variable"
// ink, which shifts a little as the card tilts.

const SEAL_TEXT = "FOR THE ROAD • EARLY ATTOH • VISITOR COPY • "
// Lagos and London, as airport codes, on two of the seals.
const SEAL_TEXT_BY: Record<string, string> = {
    contour: "VISITOR COPY • LOS • LON • FOR THE ROAD • ",
    treasury: "EARLY ATTOH • LOS • LON • FOR THE ROAD • ",
}
const SEALS = [
    { key: "guilloche", ink: ["#C2185B", "#E0552B", "#B98512"] },
    { key: "topographic", ink: ["#7A2FD0", "#2F62D6", "#C93A8C"] },
    { key: "monogram", ink: ["#A87A0C", "#2B7A4E"] },
    { key: "inventory", ink: ["#6F7687", "#7D68B8", "#3361C9"] },
    { key: "rosette", ink: ["#B8176F", "#9C42C2", "#B56B2E"] },
    { key: "contour", ink: ["#14848E", "#4E5ED6", "#8340C9"] },
    { key: "archive", ink: ["#2E8A55", "#8F6A26", "#7A4E22"] },
    { key: "treasury", ink: ["#C93A62", "#D25E3E", "#C18320"] },
] as const

// Rarity. Three tiers from the seed, worked out here and never shown as odds.
// The tier picks which seals a card can carry; "treasury" is held back for a
// card that has its owner's portrait (added in a later stage).
export type Tier = "standard" | "foil" | "holo" | "portrait"
export const tierFor = (seed: number): "standard" | "foil" | "holo" => {
    let a = ((seed ^ 0x9e3779b9) >>> 0) || 1
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    const r = ((t ^ (t >>> 14)) >>> 0) / 4294967296
    return r < 0.62 ? "standard" : r < 0.9 ? "foil" : "holo"
}
const SEAL_BY_TIER: Record<Tier, readonly string[]> = {
    standard: ["guilloche", "topographic"],
    foil: ["monogram", "inventory"],
    holo: ["rosette", "contour", "archive"],
    portrait: ["treasury"],
}
const sealFor = (seed: number, portrait = false) => {
    const keys = SEAL_BY_TIER[portrait ? "portrait" : tierFor(seed)]
    const key = keys[(seed >>> 3) % keys.length]
    return SEALS.find((s) => s.key === key) ?? SEALS[0]
}

function crossMark(ctx: CanvasRenderingContext2D, cx: number, cy: number, s: number) {
    // The double cross from the mark: one stem, two bars.
    ctx.save()
    ctx.lineWidth = s * 0.16
    ctx.lineCap = "round"
    ctx.beginPath()
    ctx.moveTo(cx, cy - s * 0.55)
    ctx.lineTo(cx, cy + s * 0.55)
    ctx.moveTo(cx - s * 0.32, cy - s * 0.2)
    ctx.lineTo(cx + s * 0.32, cy - s * 0.2)
    ctx.moveTo(cx - s * 0.22, cy + s * 0.12)
    ctx.lineTo(cx + s * 0.22, cy + s * 0.12)
    ctx.stroke()
    ctx.restore()
}

function star4(ctx: CanvasRenderingContext2D, cx: number, cy: number, s: number) {
    ctx.beginPath()
    ctx.moveTo(cx, cy - s)
    ctx.quadraticCurveTo(cx, cy, cx + s, cy)
    ctx.quadraticCurveTo(cx, cy, cx, cy + s)
    ctx.quadraticCurveTo(cx, cy, cx - s, cy)
    ctx.quadraticCurveTo(cx, cy, cx, cy - s)
    ctx.fill()
}

// Draws the seal centred at (cx, cy), radius r, on its own transparent canvas.
function drawSeal(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, seed: number, portrait = false) {
    const v = sealFor(seed, portrait)
    const rnd = rngFrom(seed ^ 0x5ea1)
    const sans = "Inter, system-ui, sans-serif"
    const g = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r)
    v.ink.forEach((c, i) => g.addColorStop(i / (v.ink.length - 1), c))
    ctx.save()
    ctx.translate(cx, cy)
    ctx.rotate(-0.18 + rnd() * 0.12)
    ctx.translate(-cx, -cy)
    ctx.strokeStyle = g
    ctx.fillStyle = g
    const thin = Math.max(0.6, r * 0.018)
    const ring = (rad: number, w = thin) => {
        ctx.lineWidth = w
        ctx.beginPath()
        ctx.arc(cx, cy, rad, 0, Math.PI * 2)
        ctx.stroke()
    }
    // Clip helper for patterns inside the centre disc.
    const inDisc = (rad: number, fn: () => void) => {
        ctx.save()
        ctx.beginPath()
        ctx.arc(cx, cy, rad, 0, Math.PI * 2)
        ctx.clip()
        fn()
        ctx.restore()
    }
    const disc = r * 0.58

    switch (v.key) {
        case "guilloche":
            ring(r, thin * 2.2)
            ring(r * 0.93)
            ring(disc, thin * 1.4)
            inDisc(disc, () => {
                ctx.globalAlpha = 0.45
                ctx.lineWidth = thin * 0.6
                for (let k = 0; k < 16; k++) {
                    ctx.beginPath()
                    for (let a = 0; a <= 180; a++) {
                        const t = (a / 180) * Math.PI * 2
                        const rr = disc * (0.62 + 0.3 * Math.sin(7 * t + k * 0.39))
                        const px = cx + Math.cos(t) * rr
                        const py = cy + Math.sin(t) * rr
                        a === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)
                    }
                    ctx.stroke()
                }
                ctx.globalAlpha = 1
            })
            break
        case "topographic":
            ring(r, thin * 2.2)
            ring(r * 0.93)
            ring(disc, thin * 1.4)
            inDisc(disc, () => {
                // Nested contour loops around an off-centre summit.
                ctx.globalAlpha = 0.5
                ctx.lineWidth = thin * 0.6
                const sx = cx + (rnd() - 0.5) * disc * 0.4
                const sy = cy + (rnd() - 0.5) * disc * 0.4
                const ph = rnd() * 6
                for (let i = 1; i <= 9; i++) {
                    const r0 = disc * 0.13 * i
                    ctx.beginPath()
                    for (let a = 0; a <= 96; a++) {
                        const t = (a / 96) * Math.PI * 2
                        const rr = r0 * (1 + 0.14 * Math.sin(3 * t + ph + i * 0.2) + 0.06 * Math.sin(5 * t - i * 0.3))
                        const px = sx + Math.cos(t) * rr
                        const py = sy + Math.sin(t) * rr
                        a === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)
                    }
                    ctx.closePath()
                    ctx.stroke()
                }
                ctx.globalAlpha = 1
            })
            break
        case "monogram":
            ring(r, thin * 2.2)
            ring(r * 0.95)
            ring(disc, thin * 1.4)
            inDisc(disc, () => {
                ctx.globalAlpha = 0.4
                const gap = disc * 0.26
                for (let yy = cy - disc; yy <= cy + disc; yy += gap)
                    for (let xx = cx - disc + ((Math.round((yy - cy) / gap) & 1) * gap) / 2; xx <= cx + disc; xx += gap) crossMark(ctx, xx, yy, gap * 0.28)
                ctx.globalAlpha = 1
            })
            break
        case "inventory":
            ring(r, thin * 2.2)
            ring(r * 0.93)
            ring(disc, thin * 1.4)
            inDisc(disc, () => {
                ctx.globalAlpha = 0.35
                ctx.lineWidth = thin * 0.5
                const gap = disc * 0.16
                for (let p = -disc; p <= disc; p += gap) {
                    ctx.beginPath()
                    ctx.moveTo(cx + p, cy - disc)
                    ctx.lineTo(cx + p, cy + disc)
                    ctx.moveTo(cx - disc, cy + p)
                    ctx.lineTo(cx + disc, cy + p)
                    ctx.stroke()
                }
                ctx.globalAlpha = 1
            })
            for (let k = 0; k < 4; k++) star4(ctx, cx + Math.cos(k * Math.PI / 2) * r * 0.965, cy + Math.sin(k * Math.PI / 2) * r * 0.965, r * 0.035)
            break
        case "rosette": {
            // A lace of ellipses around the outside, like a banknote rosette.
            ctx.globalAlpha = 0.5
            ctx.lineWidth = thin * 0.45
            for (let k = 0; k < 72; k++) {
                ctx.save()
                ctx.translate(cx, cy)
                ctx.rotate((k / 72) * Math.PI * 2)
                ctx.beginPath()
                ctx.ellipse(r * 0.9, 0, r * 0.15, r * 0.055, 0.5, 0, Math.PI * 2)
                ctx.stroke()
                ctx.restore()
            }
            ctx.globalAlpha = 1
            ring(r * 0.86, thin * 2)
            ring(disc, thin * 1.4)
            inDisc(disc, () => {
                ctx.globalAlpha = 0.35
                for (let k = 0; k < 160; k++) {
                    const a = rnd() * Math.PI * 2
                    const d = Math.sqrt(rnd()) * disc
                    ctx.beginPath()
                    ctx.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, thin * 0.7, 0, Math.PI * 2)
                    ctx.fill()
                }
                ctx.globalAlpha = 1
            })
            break
        }
        case "contour": {
            ctx.lineWidth = thin * 0.6
            for (let i = 0; i < 7; i++) {
                const r0 = r * (0.9 + i * 0.03)
                ctx.globalAlpha = 0.75 - i * 0.08
                ctx.beginPath()
                for (let a = 0; a <= 120; a++) {
                    const t = (a / 120) * Math.PI * 2
                    const rr = r0 + r * 0.025 * Math.sin(9 * t + i * 0.7) + r * 0.012 * Math.sin(17 * t)
                    const px = cx + Math.cos(t) * rr
                    const py = cy + Math.sin(t) * rr
                    a === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)
                }
                ctx.closePath()
                ctx.stroke()
            }
            ctx.globalAlpha = 1
            ring(r * 0.86, thin * 1.6)
            ring(disc, thin * 1.4)
            star4(ctx, cx - r * 0.72, cy, r * 0.05)
            star4(ctx, cx + r * 0.72, cy, r * 0.05)
            break
        }
        case "archive": {
            // Dotted outer ring and radiating engraved lines.
            for (let k = 0; k < 72; k++) {
                const a = (k / 72) * Math.PI * 2
                ctx.beginPath()
                ctx.arc(cx + Math.cos(a) * r * 0.97, cy + Math.sin(a) * r * 0.97, thin * 0.9, 0, Math.PI * 2)
                ctx.fill()
            }
            ring(r * 0.9, thin * 1.6)
            ring(disc, thin * 1.2)
            inDisc(disc, () => {
                ctx.globalAlpha = 0.5
                ctx.lineWidth = thin * 0.5
                for (let k = 0; k < 64; k++) {
                    const a = (k / 64) * Math.PI * 2
                    ctx.beginPath()
                    ctx.moveTo(cx + Math.cos(a) * disc * 0.62, cy + Math.sin(a) * disc * 0.62)
                    ctx.lineTo(cx + Math.cos(a) * disc, cy + Math.sin(a) * disc)
                    ctx.stroke()
                }
                ctx.globalAlpha = 1
            })
            star4(ctx, cx - r * 0.74, cy, r * 0.045)
            star4(ctx, cx + r * 0.74, cy, r * 0.045)
            break
        }
        case "treasury": {
            // Beaded outer ring and a trellis of overlapping circles.
            for (let k = 0; k < 60; k++) {
                const a = (k / 60) * Math.PI * 2
                ctx.beginPath()
                ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, thin * 1.1, 0, Math.PI * 2)
                ctx.fill()
            }
            ring(r * 0.92, thin * 1.4)
            ring(disc, thin * 1.4)
            inDisc(disc, () => {
                ctx.globalAlpha = 0.45
                ctx.lineWidth = thin * 0.55
                for (let k = 0; k < 14; k++) {
                    const a = (k / 14) * Math.PI * 2
                    ctx.beginPath()
                    ctx.arc(cx + Math.cos(a) * disc * 0.42, cy + Math.sin(a) * disc * 0.42, disc * 0.55, 0, Math.PI * 2)
                    ctx.stroke()
                }
                ctx.globalAlpha = 1
            })
            break
        }
    }

    // Lettering, the same on every treatment.
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.font = `700 ${r * 0.1}px ${sans}`
    ringText(ctx, SEAL_TEXT_BY[v.key] ?? SEAL_TEXT, cx, cy, (disc + r * (v.key === "rosette" || v.key === "contour" ? 0.86 : 0.93)) / 2)
    // A soft knock-back behind the centre lettering so it reads over patterns.
    ctx.save()
    ctx.globalCompositeOperation = "destination-out"
    ctx.beginPath()
    ctx.ellipse(cx, cy + r * 0.02, disc * 0.62, disc * 0.4, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
    crossMark(ctx, cx, cy - disc * 0.48, disc * 0.28)
    ctx.font = `800 ${disc * 0.62}px ${sans}`
    ctx.fillText("ea", cx, cy + disc * 0.02)
    ctx.font = `700 ${disc * 0.15}px ${sans}`
    ctx.fillText("WAS HERE", cx, cy + disc * 0.5)
    ctx.restore()

    // Uneven ink: knock small specks out, the way a real impression lands.
    ctx.save()
    ctx.globalCompositeOperation = "destination-out"
    for (let k = 0; k < 120; k++) {
        const ang = rnd() * Math.PI * 2
        const rad = Math.sqrt(rnd()) * r * 1.02
        ctx.globalAlpha = 0.3 + rnd() * 0.5
        ctx.beginPath()
        ctx.arc(cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad, r * (0.006 + rnd() * 0.018), 0, Math.PI * 2)
        ctx.fill()
    }
    ctx.restore()
}

// Where the seal sits on a card of width W: always the bottom-right corner.
function sealGeometry(W: number) {
    const u = W / 100
    const H = Math.round(W * CARD_RATIO)
    const pad = 6.5 * u
    const r = 10 * u
    return { cx: W - pad - r + 1.5 * u, cy: H - pad - r + 2 * u, r }
}

// The seal on its own transparent canvas the size of the card, so the preview
// can shift its ink on tilt and the export can lay it over the card.
function drawSealLayer(canvas: HTMLCanvasElement, o: { seed: number; W: number; portrait?: boolean }) {
    const H = Math.round(o.W * CARD_RATIO)
    canvas.width = o.W
    canvas.height = H
    const ctx = canvas.getContext("2d")!
    ctx.clearRect(0, 0, o.W, H)
    const { cx, cy, r } = sealGeometry(o.W)
    drawSeal(ctx, cx, cy, r, o.seed, o.portrait)
    return canvas
}

const CARD_RATIO = 1.38
const CREAM = "#FFFDF5"

// Draws the card at width W. `backdrop` adds a soft field of the accent around
// it, used for the saved image.
// ── The optional portrait ────────────────────────────────────────────────────
// A visitor can add a photo of themselves. It is cropped to the art window,
// turned to grey, levelled, and kept only as a small tone map in memory for
// this visit. The original frame never leaves photoToTone. Nothing is uploaded,
// and nothing is written to storage. The card dithers the tone map in the
// visitor's ink.

const PHOTO_W = 120
const PHOTO_H = 96 // the art window is 5 : 4

function photoToTone(src: CanvasImageSource, sw: number, sh: number, mirror: boolean): Float32Array {
    const ta = PHOTO_W / PHOTO_H
    const sa = sw / sh
    let cw = sw
    let ch = sh
    if (sa < ta) ch = sw / ta
    else cw = sh * ta
    const sx = (sw - cw) / 2
    const sy = (sh - ch) * 0.42
    const cv = document.createElement("canvas")
    cv.width = PHOTO_W
    cv.height = PHOTO_H
    const c = cv.getContext("2d", { willReadFrequently: true })!
    c.imageSmoothingQuality = "high"
    if (mirror) {
        c.translate(PHOTO_W, 0)
        c.scale(-1, 1)
    }
    c.drawImage(src, sx, sy, cw, ch, 0, 0, PHOTO_W, PHOTO_H)
    const d = c.getImageData(0, 0, PHOTO_W, PHOTO_H).data
    const lum = new Float32Array(PHOTO_W * PHOTO_H)
    for (let i = 0; i < lum.length; i++) lum[i] = (0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2]) / 255
    const sorted = Float32Array.from(lum).sort()
    const lo = sorted[Math.floor(sorted.length * 0.02)]
    const hi = sorted[Math.floor(sorted.length * 0.98)]
    const span = Math.max(0.1, hi - lo)
    const blur = boxBlurLum(lum, PHOTO_W, PHOTO_H, 7)
    const tone = new Float32Array(lum.length)
    const k = (v: number) => Math.min(1, Math.max(0, v))
    for (let i = 0; i < lum.length; i++) {
        let v = k((lum[i] - lo) / span)
        v = k(v + (v - blur[i]) * 0.55)
        tone[i] = 1 - Math.pow(v, 0.92)
    }
    return tone
}

// Atkinson dithering: soft, a little airy, and it keeps faces readable at low
// resolution.
function atkinson(tone: Float32Array, w: number, h: number) {
    const out = new Uint8Array(w * h)
    const e = Float32Array.from(tone)
    const put = (x: number, y: number, v: number) => {
        if (x >= 0 && x < w && y < h) e[y * w + x] += v
    }
    for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) {
            const i = y * w + x
            const old = e[i]
            const nw = old > 0.5 ? 1 : 0
            out[i] = nw
            const er = (old - nw) / 8
            put(x + 1, y, er)
            put(x + 2, y, er)
            put(x - 1, y + 1, er)
            put(x, y + 1, er)
            put(x + 1, y + 1, er)
            put(x, y + 2, er)
        }
    return out
}

function drawPortrait(
    ctx: CanvasRenderingContext2D,
    tone: Float32Array,
    x: number,
    y: number,
    w: number,
    h: number,
    u: number,
    accent: { solid: string; alpha: (a: number) => string }
) {
    const bits = atkinson(tone, PHOTO_W, PHOTO_H)
    ctx.save()
    roundRect(ctx, x, y, w, h, 2 * u)
    ctx.clip()
    ctx.fillStyle = accent.alpha(0.09)
    ctx.fillRect(x, y, w, h)
    ctx.fillStyle = accent.alpha(0.95)
    const cw = w / PHOTO_W
    const ch = h / PHOTO_H
    for (let py = 0, i = 0; py < PHOTO_H; py++) for (let px = 0; px < PHOTO_W; px++, i++) if (bits[i]) ctx.fillRect(x + px * cw, y + py * ch, cw * 0.94, ch * 0.94)
    ctx.restore()
    ctx.strokeStyle = accent.alpha(0.55)
    ctx.lineWidth = 0.4 * u
    roundRect(ctx, x, y, w, h, 2 * u)
    ctx.stroke()
    ctx.strokeStyle = accent.alpha(0.35)
    ctx.lineWidth = 0.3 * u
    roundRect(ctx, x - 1.3 * u, y - 1.3 * u, w + 2.6 * u, h + 2.6 * u, 3 * u)
    ctx.stroke()
}

// ── The acrylic case ─────────────────────────────────────────────────────────
// Optional. The card sits in a clear case with a label strip, drawn on the same
// canvas so the saved image matches what the visitor sees. The bars on the label
// are decoration and carry no digits under them, so they can't read as scannable.

const CASE_TEX = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAASABIAAD/4QBMRXhpZgAATU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAABAKADAAQAAAABAAABgAAAAAD/wAARCAGAAQADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9sAQwADAwMDAwMEAwMEBgQEBAYIBgYGBggKCAgICAgKDQoKCgoKCg0NDQ0NDQ0NDw8PDw8PEhISEhIUFBQUFBQUFBQU/9sAQwEDAwMFBQUJBQUJFQ4MDhUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUV/90ABAAQ/9oADAMBAAIRAxEAPwD8qqKKKACivpT4Ffs36z8ZLlZbvVIvDumS71tppkMkt08YyywR5XcF7sSADxyc49muv2JvKsYry38R3UjSMymJ7ONHXYxUk5n24z6E00m9gPgWiv0I1L9gvXbWw+22WvG5O3OxooU7dM+ef5V4rqP7L/jTTnKtGZBnGVlt/wD45T5GB8w0V9CN+z34tXP+iSn6SW//AMdqg/wK8UxnDWNz+DQf/HKfJLsK6PCqK93j+A/iyQEiwuAB6tB/8cqNvgX4rQ/NYXOPXMH/AMco9nLsFzwyiva3+C/iCM7Xs7of9+P/AI5TD8HNcAz9juz/AN+f/jlHs5dgujxeival+C/iJwCtheHP/XD/AOOVei+A/iyXO3TL7P0g/wDjlHJLsO54PRXvT/AfxTGQJNMvxn2g/wDjtWf+FB+IRjNhqH4Lbn/2tS5JdgufPlFfQY+BGsAfPYaqD7RW5/8Aa1RyfAzWE/5cdU/GO3H/ALWo5X2A8Aor3c/BLWRj/QtRGemUg/8Aj1L/AMKM8QMMpZXpx6iD/wCO0ckuwXPB6K98j+Aniqb/AFVhdn6m3H85aWT4AeMFOF0+5J/3rf8ApLT9nLsK6PAqK98H7P8A4zOP+Jfcc/7UH/xygfADxlnB0y7P08g/+1KPZy7BdHgdFe+r+z/4zJw2l3i/XyP/AI7U6fs8eM5CALCcZ/vNbj/2rR7OXYLo+e6K+orP9lvxrdui+UY9xx80tv8A/HK9i0f9g3xHeWTXupaybNFXdhFhmYj2CzCk4NBc/PuivvwfsV6fHErXfi65hlacW4iWyjdyW6H5bgjHrk8V4Z8b/wBnrWPhDctcWeop4i0VJPIlu4IzG1vNjIjnjJbbuBBVs4P1pOLGfO1FFFID/9D8qq+lP2c/gU3xc1e91TVrhLXw5oC+dd7nCPOwG7ykJ5AwMuw5A6cmvmuvoX4U+LNV8JaLY6jpczxOuu4YIcblMKhl/EVUVdgfojdfEK28MaUsnhTTLSx1jT7WPTbaNIdq28OdyIkZyxlkHO0j5E+dxnAr1zU9Z0Lx1pUVxrXh27tZBCrEtcyQRuzIGZdoYbctnG4Z4r5cTxJoehy6n4o12xF1e6BaWqWaE4DTXjsZpGB4LFsFm6kcHI4rT0P4u65qvh7U9d1LXZ4Jkuo7C1sdPjwJSSW3KMrnncASwJALE9ALejHY3/HOm+AdYjZ5NDvbebGfn1/YvHHC+dj8K+Sdd+HmnXt1JPYXb2UJPCf2rDJg/Vpq9n1pvHGuoxFt4klhl5z9jLAg/wDb3XmF58LL++cyXGha859f7OJ/9vKpCseby/C++zmHXAN3TdqNsP8A2tVf/hVersePEEA9M6jbf/Hq7pvg0zZ3eH9f9P8AkHf/AHZVd/gqjDH9ieIBj003/wC66BWOPj+FPiF+F1uFsf8AUUtRn85qmHwi8VMMjWIjn01W1P8AKaujb4JK2MaT4lBHppg/rd0q/BdEzu0jxMc/9Q4f/JVAzDj+C/i2Xg6xACectqtqP/atWIvgl4plbauqwP8ATV7Xr/38Na6/Bq2wd+ieJmI6Y0//AO6alj+D+ndDoHifJ/6cB/8AJNICvF8AvGz8pqNvgf8AUYt/6E1cg/Z++IikONVtcf8AYUgP82ob4P6amCdB8TnJ72X+FxV+D4SeH2H77w94r4P8Npx/6Po1A1dN+AHxQlGW1XT3I6f8TGz69uqtXb6f+z58W0Ab7dpv1+12Lc/jCa5G3+E3gwEeZ4X8YH1xbgf+1zW5b/DX4eoQsnhbxwuO6xgf+1ah3LVjsv8AhQfxqlUbdU09V7/6RYgfpb1SuvgH8YyNratpZ9R9qs8/+k9Vh4A+GCIFPhzx5z7Dj8pKpP8ADb4cHJi8LeOGY+qDP/o2pVy9O5m3vwO+K+WElzZMw7rc2OP/AEQK5mX4DfFOXKy3NiVfrsu7RW/AhBg1tXnw28GFQtr4V8Zg998ef/awrAl+FehHlfDPizjput//ALorRXM2Y0n7PfxBh+9dPz026rB1/wC+qr/8KF8bcvNdSpjqTqtuP/Z62pPhFpEp+TQPFKcf8+ef/bkVA3we0nvoPik/9uY/+SaZJhXHwN8ZIARqpXP97VbYcfjIKqL8GvGg/wCYuCP+wzaf/Hq3x8HNMkJA0PxQhPA/0IH/ANuRTx8ErENuGkeJznjB05T/AO3dMVjKT4I+Kn6a2hz1xrFocf8AkWnD4IeJlJJ1eJh76zaD/wBq1pj4H2gBLaP4m5/6hq//ACXTY/g1Yqf+QR4l44/5By//ACXQOxc0f4Q39pcxzak1vewKfmQ+ILaPP4pKSK+p/APhvwtbTRWlz4ZtYk4BlPirzcD1CeZj8K+X7T4VW9u+6LTfE6j207H/ALeivQtHtNc0BR9ht/EcZHAMlk3H/k9SdwSR9va9420z4faXdXOi+F7zW7dIctcWsguI4yBtQBC5d8E87QBjvXnc3xL+F/jvwbcWeswW8niTXLI28tugAW7EY6xiTG7jPyn51I2nkAnhbz466n4JTw9d3F7LqcCztYavp86lMBuSCpeQpLHgch2Bzj1FeKfEuy0bRPitPa+EERopANWiEy5NvIirOSi9FJBwT3pIbPmH47/Ba6+E+s21zaSNc6BrI82yeRSksWRuMMqnoyg9RkEfjXgde/8AxU8d+JPHvh231TxHdvdzDUmRCx6KsQAAHYCvAKiS10Ef/9H8qq99+F1gb7TtBhFstyJ/EyRsjZ+YeVH8p2kHBz25rwKvtz9lXRRq1z4Tkdd0cHjBWYfS3jb+lVDcDqP2hLW5sPG9/p9sDFaXtxAuwcD90gbH4E1J8ObGFo/DceN8c+sae0ityMtJOOR+FexftT+HwPHPhS8UbI9RvrpT7+XGi15t8OYkay8LzoMD+2NNH/kW4rS4WP1LgiijhjVUAAUDAA9Kk2If4R+VJH/qk/3R/KniqKGGKP8Auj8qaIox/CPyqWigCMRxj+EflTWij/uj8qlzSHmkBB5Uf90flR5Uf90flUh6e9ANMCLyY852j8qXyY8fdH5VIaTNAEZjj/uj8qb5Uf8AdH5VITSCgYzyYv7o/KgRRjoo/KpKbzQAwxRf3B+VHkxf3F/Kn0uaAI/Ijx90flQIUHRR+VOJNKD60CImhj/ug/hTfLj4+QflU5pKAIzHGf4R+VJ5MQ/hH5VJQKAIvKj/ALo/Km+TExwUBB9qkY0i/eFAH5N/F2AnxV4ujHO3xFeMPbEgA/nWt4XsZdf+OeqiX/SSmnXkIB5AxYYH8qt/Fq22654ulxyfEV5k/WYV6t+zp4cOo/F/xdqqIGj0+YxMx/6bW5TH6VPUk/PLxZpTWfw9NxIu2RPEUtuR3AFuDivF6+zP2j9ATw/o2t2cQ2ovja8CjGBt+zjFfGdZz3A//9L8qq/Tz9gvR7fU9Hmu5vvad4iWVPq1qBX5h1+nH7AurJYadq0EzARNqIlbPbbHGuf/AB6mtwPc/wBrOJW8U/DFUwA2oXo/9AzXgfwvUf8ACP8Ahlm/6DOn4+omuK9V/aV1qO71D4b3G8Hbq2oYb2Ygj+VeS/CyTOkeF4W6x6xYH65luK0Qz9Roh+6TP90VIKbF/qk/3RTqsYUhpQKMUANptOxSEUDEPIppwOlONJ2oAbTTT6Y1ACUhNApDzQAooHNFLQA3FLn1pD1pKBAeaUUlLQMXikNGaAaAEpCeKTNJmgBtCn5hTTTk+8KAPzW+MUQM3jEjG4eIrg+5Hm19F/srIg1/4oScZ/tG1GenWNv8a+bfi3M0upeM4M4MWv3LD3/ef/Xr1L9njxMunL8R752ETz6vYjPbCttb9KzaJ6Hkf7dVja6bp1vFbKM3fiG4uZCO7NBt/pX5r1+h37busxaqlukJBSPV5WB9cq4z+lfnjUy31Ef/0/yqr7C/Zz8Ut4X8L61OpwZJJwPXISEg/pXx7XsHgvUZNP8ACtxsPEtxOD/37iqogfWPxM186pY+BvPk3SW2qyEdyBIp/wAK1vhPG8uneHnALNHqumkKByd0tyK8Z1S8e6/4R2WVsBNRtyB6bll/wr2X4Z61b2Xgy1b7Pa6rJc3cdsbZnaKeFlLtFMkispwrN0BB961A/U6GKTyoxtP3RUwt5PQ1+V3i/wAUeL/Dtw4jhnu4cnay3t9H+jXNebSfGPxRCStxp16F9V1S8H87g0ajufs39nk9KabeTsK/Gg/HWSC3KSaLqbSkff8A7ZucZ/3fM/rWTL8eNUHzLZXqZ7f2tdNj/wAjUguftd5EmOlJ5EvcV+Jcfx81iPmS2unz2OpXX/x+p/8AhoC4yDNYXpb/AGdVuR/7VNMLn7VG3lH8JpDDJ/dNfiwvx8l/isdS5/6i84/nJS/8L9ljO1NO1Aj/AGtYuT/KWgLn7TCCT0NIbeT0Nfi+n7QN2Of7KuyM8Z1i7/8Ajwrcsv2itpxPoty//cZuv63FK7C5+wRt5D2oNvJ6Gvyksv2kbBWBk8OXMgz0Os3A/wDbmuzsv2n9IQLnwUzY6k69KP5zmlzDR+k/kP6dab9nk/umvz2/4ak0sRnb4KbOP+g83/x2sqf9p7RLjctz4UmgGeseuyMff/luKXOOx+jvkSd1NKbeT0r8uNR/aJ8LzcR6Hqo+mtuP5XFcld/H/Ri2YdF1Q5/va7MP5TGqUhM/XMwyf3TR5En901+PLftADrHol9ntu12c/wDtWqzftB3gz/xJrgZ/6jVyf5T07iufsd5Mn901G0UmcYNfjh/w0DOeX0i9/wCA63cj/wBrUqfH5eS+j6ic9hrdwOf+/lFwufsa0Enoab5EmM7TX4+r8fo1BY6NqeSP+g7Of/alQr8dpif3ekalnGcHWbhv5SigLn7DGF/Q0scb7gCp5r8fovjPrVwR5WkXp9jq13/S4rv/AA98RPE11Ii/2dLCzngvqV4//tyKYcxf+LsSp4j8WowxnWbs/U+aK5P4f688XhzxnGr7C+qNJkf7Dx9/xrf8XeIrHxFbR2E8NtZajDcTAQW+XLBiGeSaZmYsSw+VcngnJ6CvG/DUtzbyeMtHKlGWW9mx7KUYfoKQjH+Petvrnh3Sb12yZJ1f6krLzXytXsnjXUkv/BelqGy0E8aN7fu5D/WvG6znuJH/1Pyqr1LwzC0nhQAdGvp1HufKiry2vob4R6K2uweHtMxlb7xC0B/4FHD/AI1UNwOu1SzkjGi78jGo2qqP+AzV2nw40KS6tIxaxre3iM100UjvHDHDG20bjGrOzyNkKqjgAkmtv4haBJp93pZI8tBriQjj/nmsw/rWPotjqtn8P73WtJne3cwpbOV/ijma4DD/AMdrV7gjtvEGv3OtodQNvolrbhdpAlndsjg8MM5ryZY/7X1GHT4b7TY5LqVYk3LLtyxwMsVwBzya+d5/GOr6VaNoEEduLVSJcPEGYs6jJJbJ5/KuaOv3hbf5cAPtEo/pUc4H2Zq/wnvJ0vo7M2uoDSpfIu5LZ1aON+OQ6nlTnjcFbsRxXnEnwp1CSRgsYwOmHX/Gq/hT466DZeE9b0LxZ4eub/UtYMIbULG6Nq+23JMe9QPmIycnI3DGelcfc+PfCUnFvZatGB/evGb/ANmquZAdonwh1aQkiA4H+0D/ACp5+Duq8E20gz7H/CvNH8ZeHmPyw6kB/wBdz/8AFUw+MPD5PMep/wDf/wD+yovED1SP4K6k4ybec9uEc/8Asta9r8AtTlH/AB63Bb02P/8AE14ynjPw8Bho9UIH/TwR/wCzVYTxx4aTnytWz7XTf/F0XiB7lF+zjrU2CLS5GR02P/8AEV0Fp+y1rE3W2uB+D/8Axs186Dx54Y7x6z+F03/xdW4/iH4TTrBrR/7e2/8Ai6nmQH1HafsiatOwCxzc+pdf5xV3GlfsWySkfa47hQPS6Vf5wV8a2/xN8FxHL2ett9L5x/7PXQ2nxi+H8GPM03xA+PTUXH/s9S5dilY+67b9iPwx5WJp70MR2uUPP/fiub1j9iaxiJOnm4kB6FrhD+OBBXy3B8dfheiBZNG8Qt6/8TWUfyeqd58bfhnOpEWkeIUY9D/akp/m9Rdl6HuGpfsfXdqxAWbAH8LFv5RVyV7+yvqMA/dwXJx6ox/9pivEbn4r+CpciGz15frfuf8A2esiT4k+FXz+61wZ/wCn1/8A45WikjN2PaB+zbrS5LWV0Av/AEzbn/x2qMv7PWqKf+PW5z6eW/8ARa8ab4g+GG/h1z/wMY/+z1C/j3w0TlBrY/7ez/8AFVSaEett+z/rW4/6FdLj1jf/AOJqJvgTqynJtZwPeN//AImvJf8AhPPD2c/8To/9vX/2VO/4T7w7jG3Wf/Ao/wDxVF4iPU1+CesKxYW0uF9Y5D/Ja6/Svg7dWcdvJrMsOnPqGFsVucQrMxkEZLSS7QqKeuAzHoFNeCx/ELwumA9vrDjv/pjD+TV2Hiz48aDqHhfR9G8L+Hrm01PTIpIft+oXbXeElYtIYo2GFZs4zk4GcdabkgOhSzNjfy2z3VgTA5RgBIRkHHBC17L4J8M6xrcjvaXGkWhhjaTzLmWaNNqjJOfKI4Ffnv8A27d7t3lQZzn/AFS/4V0Fr4z12e3fSYWjt4Z0ZZTCmxmQDJBI7ccjvU840j6n1yHfrdneKiRTT5Z2hLGJgH8skB0RlOcHBBBBBB7Vl6JayN4z8Y28Z3FtOvnx/wBuytWtbabqT+FtP169kd/Lke2Xcc/LG0OAPoCK6fwNojXXxE8UhFy0ltfQAe7wooqwPjPU0J8HiQn7t/GmP+2TmuBr13xNp7WHgu7gkG2SHXViYehWGSvIqyluB//V/Kqvsn9mG2F1qfgoY5Txiv5eTCf6V8bV9qfsryrHqXgwfxP4yTH/AIDx/wCNOO40fUP7SWjQ6ZdeGI7ddhm8QTu3v8jEfzri/A2nx33wSvw+CYiHz6BftRFemftV3cUl/wCDBGw3f25cI31CYryf4U3Ul34Gn0IXNtDBewyJKbp/KRXZmWD5yQMM0jK3ORkYq3djR+e/jZETX5BGMAwWx/OFK5Kva/jr4GvvA/iy1gvGgZdQsYbiEQSidVjUGEAyLwxzGTkdq8UrMkKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACus8FwR3GurHL90W9yx/4DA5rk698/Z5+Hs/xB8ZXFtFcQwQ6fZSz3HnyeUphfELfPghceZuJPYGgEfY+vWUFv8E7d0Ta0erXIU/7Ja2ruf2e9Bi1X4heNLmUArZ3EY57+aq5H6VxvxOv7ay8JzeFrOW1vLSzuFlhntJPMRmZo1myQWHDoAMHsfrXqX7M11GvjD4gySnav2y0Ue+Vwa0V0Uz4G+OulrpqeLY0Xai+NLiNQOgCxyEfzr5cr7D/AGkpUlfxaU6DxvdD/wAgtXx5Uy3JP//W/KqvqL4Da6uhXXg29fhLbxZ5zfRYYa+Xa9Y8KXjWfh7S5lO0xa1K2fT9zFV09xM+5vjxrf8AamqeGLj7ynXWmA9BKm6vJ4fKHwb8Sk/f+xx49sXK1f8AideNO/hQA9bixkz6+ZbE5rHJKfBjxJtOT9kiz9DcrWjW4zzD9oC8S5sfhvGpyYfCtojH3EklfONeyfFyfzofBozny9BgX8nevG6yluAUUUVIBRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABX0x+zfqQ05/iDk48/wpqEf/AH0Fr5nr274Lz+T/AMJiB1k8P3aj8hVR3A9f8LzFvhjZKCOsmfXiSM1798HvEP8AZl346v42yTqlrkj0QZ/pXzX4QlH/AArazU8nfPn8GiNeieAdU+yaR45UnDz3bMD/ALimtUtgvoeKfF3VRrGk+I74NuNz4vmm/B4XNfN9eo63dtc+CbtnOWfXFkJ+sD15dWU9xI//1/yqr0LTpCng60Hb+1Zjn/tjHXntd9Zc+DbRfXVZv/RMdVHcD6b8f3G4+EAeqjSCPcG1NNuWP/CmfEmBhvs8H5faRVbxzH8/g9j0EejgH/t3NSXUn/FmPEJ/i8mAfh9prYR8/wDxMfenhj0GkRD/AMeavLa9M+I/K+HSOn9lx/8AoTV5nWM9wQUUUVIwooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAr174Stt/4SrnBbRLkD8q8hr1X4XnaPExzj/iUT/yqo7gepeE5seANPUDgvPn674q6XwRORp3jEvzmS6I/BTXOeD0Q/D2zlb/AJ6TD8nhrV8IyGP/AIS6JfmXF62PoK2Qj57uXLeBpQf+grGf/IL1wtdtKf8AihpP+wpH/wCiXriaxluM/9D8qq7/AExd/hS0H/UUl/8ARMdcBXq3haz+1+HtLjxnzdakTH/bGKqhuB7r4yke4TwqzDaIpdLi+uyKRf6Us7Y+DXiMAZzFBz6f6TVzxravHHom8YWPU7RB/wABWSmSDf8ABfxOBwEgg/8ASqtmhHzt8RceV4dI/wCgan8zXmdek/ENdsXh7nI/s5P5mvNqxnuCCiiipGFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFepfDMZTxL7aVN/KvLa9R+Gn+r8Sn/AKhc38jVR3A9X8Gjb8OYXbn97Lx/wKGtnwmQuoeMIhx+41FgO/C1meE/l+GUDDJzI5/8fjrT8KKf+Eg8WKPvSQakuPqorZCPnSVceBpPX+1Iv/RL1xNd3dIV8DS54/4msY/8gyVwlYSGf//R/Kqvpf4IaR/bNz4NsMZ+0+KzEc+hihr5or7W/ZVs1uNV8Fytz5XjD/23iP8ASqjuB3HxU0o2a2D/AHNuvbNp/wCmRlFcYwz8FfFPPWCFv/JsV9FftG6J/ZsPhlWG17rX7tzx23yYr5/SNm+CXi44G1LWDn/t8FbN6hbQ+Z/iMMQ+HR/1Dk/nXmVeo/EhSLfw4T309a8urGW4BRRRUgFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFeq/DFcxeJj6aVN/I15VXq3wz/AOPfxN/2DZP5GqjuB694XA/4VjYqG5Yzkj6SRf411Xgey8/xPr7sMb5b2IH6qn+Ncn4WyPhhC+Pu+bj8ZIa9y+CuiNrHi7VoXHyf2g+T/wBdNgrVAfFmvWjW3gy7Vhgx64I/yhkry6voX4rad/ZWneJ9PxgWni6WIf8AAY5RXz1WUtwP/9L8qq+8/wBj2ATX3hkn/ln4sLfj9lSvgyvun9kW7+zaj4Ujz/rvFu387ZKcdxo+u/2ugguPBoRcA6rOPx2nP86+T7SMN8APFpBy32OIn8L5a+l/2q78XMnhBozkx6/dRH8CR/Svl3T7gj4D+MAejWcK/T/Tlq0B84fE5dtp4Z9TYD+leS16v8TpPMg8OHpiwH9K8oqZbiCiiipAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAK9d+FiBoPFBPUaZJj9a8ir174VcQeKG9NMk4px3A9h8NwBPhRp8jnCsZ+P8AtrBX11+ytpCahrniy7cf8eupQkD/AHuf6V8maNco/wAJtKgTkxpOzfjNBivrP9lHWVg1bxduIVLnUoNvuOn9a0Gj49/aJtkgm8ZbeCfG0/8A6KkNfJFfW/7Rc3mXXjVM5I8bTn/yFIP6V8kVEtxH/9P8qq+vf2a9Xj0jUfBtxMwVF8W7mJ7AQRA18hV7P4I1F9O0HRriM4aHXpJB/wB+Yv8ACrhuDPtr45a0NTg0S4LcReJ7kxjvtleQg/pXjNoCPgf4rQtn/Q4Tj/t+FbvxMumk/sJZX+9d2FwB7zRzMa52IOPgp4rkL/ftIBjHb7aP8K0a1YLY+eviPn7P4dz1Fgv9K8ur0r4gyGS18Pn0sgP5V5rWUtwCiiipAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAK9S+G0hjtvExB5OmyD9DXlten/DnH2bxLn/AKBsn8jVR3A9f8M5b4ZWvIx+9H/kWGvYPgd4gfRLq/uS20HUFfP/AFzIJ/SvFfC0xPw2iiK8KZTn/trFXTfD6bK6sA2Eie6lP/AEB/pWqA4D4v6ousW/inUVOVuvF0soz/tRymvnSvUfEF4154T1GUnPma8r/nDJXl1ZS3A//9T8qq9K0VzD4SsZwfuaxKR9RBHXmtehWD48E2o9NWmP/kCOqjuB9IeOZTO3hmZ26jSP1hkpdzD4LeJ1IyGtIFH4XuazfGchJ8KIPumHRs/9+Xq4GB+DPijB+7bQY/G9rZiPnnx8MW2gD/pyX+QrzivR/H2DbaAR/wA+S/yFecVhLcYUUUUgCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACvSvh7n7P4jwemnScevBFea16P4AO238RN/1D3H5047gex+GFx8LrVhjJkuAf++4K0PArFLLxEBw6rqP5CEn+lY3hV/+LZxqx6PMR/33BWp4FkJg8TqV/wCWOoEH38hq3QHgVy+fBc6+uqxt/wCQXrh67Wf/AJEqU+uqR/8Aol64qsJAf//V/Kqu6szjwbbnP/MUl4/7Yx1wtdxZqT4RtgOSdTl/9Ex1UQPoDxl/rPCpztPlaR+kT1pJn/hTfiodc2kH/pbVHxkuJvDJ/jT+y1/KNxVuNwfg94pGPm+yQ/8ApZWwHz145Ym20EHtZj+lee16D45J+z6Fn/nzX+lefVjLcAoooqQCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACvRPAn/Hr4hH/AE4NXndei+AiBb+IAe9g/wDI1UdwPXfCxA+GtucdXuF/8ft60vArDzfEqE4zFqPy/wDbJqy/DKkfDS2xyTLcH6fPb1o+BIib/XGJyzpqQA/7Z/8A162QHgM+f+ENk/7Cacf9sXrjK7e6GPBkmev9qJ/6JeuIrCQH/9b8qq9J8P25ufD+mRDpLrEifnFH/jXm1fQXwk0f+2P+ETsiNyXXipYGH+9HD/jVQ3A9W8faesbaNKvAjvdOiz64Wb/Csy3Bb4P+Ku221iz9DeA16T8UNHe0jsA3EI1yKJT/ANcftGa85t8j4P8Aihj937JGPr/pi1s9xI+evHWfI0QHtaKP0FeeV6b8QV22ug+ps0/9BWvMqxluMKKKKkAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAr0XwF/wAe3iEeunvXnVelfD2MyQeIcdRp8h/Q047get+Fs/8ACsrc9t82f++4K6H4d2TvqOqHHWTUU5941rF8NoE+Flq38Mkk36PDXtHwk8PnUdY1a3A/dRanPFu/66bFrZMD4w1WAxeDrkEYKawiH/vy9edV7t8RtMbStG8Q2LLs+y+Kngx/uRSj+leE1lPcD//X/Kqvrv8AZqg8/WPA/GQvjOPI+sUR/pXyJX2N+zC+zVfBf+14zi/SGL/Gmho+pP2h9Hj0yz8OxRDi48RXLn8DL/jXzhbWw/4Ur4qlJzizj4/7fRX0/wDtJ6jDd2nhZYiCyeIrpW/76lFfL1rcsPgp4rjx1tEH/k6tadwZ87/EU/6JoA7izX+S15dXpvxAYNYeHz/06D+QrzKoluIKKKKkAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAr1T4ZjMXiMd/wCzpP5GvK69P+HDlIvEPvp7/wAjVR3A9q0mLy/hNphTpI0xP1EsI/rX1r+zNp8d7qXjES4Kwa1CR9S4/wAK+TNLlWT4U6TDnGwTH85oa+rP2cdSjsNQ8WwhwpudfhUf8BcGrGj5I/aGtxb3fjNAMY8aT4+nlS18n19Y/tETrNeeNAvOPGs/P/bKQV8nVnLcR//Q/Kqvp74E61Holz4PvpSNlv4sWVvoIoa+Ya9U8KXZs9C0q4Bx5Otu4+oij/wqo7gfZ3xZ1U6hLorSyEl9bWcL6LMZm/pXkFs5/wCFQ+J1zwbaPj2+2CtfxhfSNeeHGlOWuH02Zc/7STZ/nXN28gPwp8SkAlvs0YB9vtYzWz6gtjxX4ggC00Hb0+xr/wCgivM69L+IC7bPw+v/AE5Kf0FeaVjLcAoooqQCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACvR/ABIt/EGP+fB/615xXpHw//wBT4gH/AFD5P5GnHcD2DQ5Gb4bWCdlWQfnLHXrXgHXZNGvNfuomw6a1cS/9+ow1eN+Hn3fDq3OM7WZf/IkZrsNCuR9q8VBiP3M2pzAf7sArZAeTfEbV21jR/EF/I2ZL3xS9wf8AgcUh/rXhVeh6tObnwjczE8vq6N+cL155WUtwP//R/Kqu+05tnhK0bPTVpD/5BSuBru7U48FQEdf7Vl/9Ex1UdwPojxfL5mseCyPufZ9KP4+W9Q2yKfg/4lcdVgj/APStRS+Lx5d54Lx1MGlH/wAhvSWKqfg14qy3zCCLA/7e1zWrEjw34gEtaaA3Y2S4/IV5pXpvxCG218PD/pxQ/mBXmVZS3GFFFFSAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAV6N8P87NeA76fL/I15zXpXw7GU8Q+2mS/wAqcdwPV/Dv/JNrfsN7D85E/wAK1dHJk1bxYingQ6rIfp5K1kaCQPhrbZ6hicfWRRWp4bJ/t3xkjcD7Fqv6xAVsgPALl93g6Re39pRn/wAgvXF12c4x4Lkx/wBBOP8A9EvXGVjID//S/Kqu5tD/AMUbAP8AqKSf+iUrhq9E0qIz+ELWIDltXkH5wx1UdwPefFjlr/wlkYCRaWM/9snqbTUB+D3ignk/Zo//AErWrfjm1lS98NoBtZF0tenfypP8Kk0e2LfB7xVkcrbL+OLpK1YI8G+JkBhsvDTH/lpp8bfpXk1fQXxl0x7XRvBtw3/LfR4ZAPQEkf0r59rKe4BRRRUgFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFes/CuHzv+EnH93R52/KvJq96+BmnHUG8ZqvWHw9dyj/AIAAaqG4HUaMCPhvajgZP/tUVt+F4t3iPxlHjn7Dqp/8hL/jVfSrdl+HFidmTsDE+n74Cuo8J2jHxT4x4yz2mpRgd/miQVqB8sXP/IksP+omn/olq4mu7vUKeC5Qe2qRgj/ti9cJWMgP/9P8qq9p8CWhu9C0hAu/d4gKbfXMUdeLV9S/AXSW1VvC8AGfM8WRx/nHFVQ3A9h+JMENnqOmngmO50tee21J8iuv+EL6Brfw9ufBOr6VFeTzNcX5kaQW6tDbYl8qSUkcO6hQByck8Yqn8Y9Hkt5oriRSgfWhECfSHzwMV5/odlInw/uruGTZLG8YU+26ckfpW0lqCZ5Z+0b4z0TxPr9ha6FpselW2k2cdobeCRpIQwJfMZYA7RuwPpXzTXT+LbhbjWZHU5HlxZ+vlrn9a5isGwCiiikAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAV9A/s6ePNI8DeLtRbWtNTVbXWdMn09oZHKR/PhjvIBO0hSpxg89a+fq6HwsUXW4DIdq7ZefT921NbgfenjV9D0/we+haFpcdkLIxySOHLqfMZZSIm3NuRWbZycjGD61meA1fV/HOvXJUR+f9p+QDg+YkNQajYH/hWEN7K+WuHmQdjhZIT/7NXoXwW0R9U8W6tcxrlLa4twR7SeXx+lbLcGfDXifT3svC2oow2mLXRER6FYZK8nr6m+OukjS7bxQgXbs8YzxYHTCxSV8s1lPcSP/U/Kqvvj9kHRf7Vj0Ob5dtp4uikOSAeLdDx+VfA9foN+x4LlNDju4JYo0s/E8M0gkwMqIBwCSMZx1qobgfRP7VNhZW3h/SLi0YbI9Tu5Hx13ZI5+hJr548P2z3Xwv1NUPliPa+T3Ctc/417h8e7pNd8H6/5cnnHS7iCcFRhQbucZAPeuS+El5H4b0i4u/EGmGS0hmWLLuURHy3Eo2tj7x+8MYOeorQZ+ed14L8R6qs2sWFkZ7NdqvKpXarBR8rEng+3Wucbw7q6OI2gAZjgDenP61+iHjDxp8LtKi/sq20W2EKlmkW1uYHVnY8sf8ARyM/hXjtv8QfhRp2pwXn/COPL9nlWUK0lsyNtOcEfY+lTyCZyvhP9mi/1HwpeeL/ABn4gtvC1jaLG7JJG1xKI5jiGR0jO5VkbIXg5wTwMVgTfCX4fxMQPiZYsB3+xXQ/9lr0jxj8eNA1H+049F0GOG31BwrW8paVCi/MrM8hLM4YnHGAOABXiVx49t5DxoNkP+AmiyA12+GXw8QfN8SLQ/7tjcH+lV2+Hfw7XGfiLB+FhcVhnxrbdtDsv++TTv8AhNbbqdDsv++TTtEDbX4e/DVuG+I0S/XT7irCfDj4YMcN8SoV/wC4fcf41hL46scDd4fsjj2P+FX1+ImnDgeGtPz7oD/7LSsgNZPhl8LW+98UIF/7h1x/jWgnwo+ErY3fFe2Gf+odP/8AFVz6/EiyX/mWdLP/AGxX/wCJq5F8UbCPp4V0knP8Vuh/mlFkB0sHwc+D0v3/AIvWqfXT5v8A4quhs/gR8D5yPN+NFoPXFjKP5tXEwfFPSUO4+EtHz72sTfzSuu0v4zaDG6/aPCGhKo7/ANnwt/7JUtDVjt7b9nL9nl1zL8abcn2gx/PNV9S/Z8/Z1tYyYfjRBv8A+vZn/wDQcV2GjfHb4WQRD7f4W0MuPTSYz/LFUPEXx3+GUyMdP8JaEz9v+JVGv8way5nextyRtc8iu/gv8FoSfI+MVq4/7B83/wAVWI/wl+FCZx8V7Ugf9Q+b+jVtXvxn0J2YxeDtDPXBFlEP08usCb4u6c5OPCWjAH0tYh/7JWqSMXYgT4W/C1iwPxStRjp/oE/P60jfC/4VA4HxTtv/AAX3H+NUZPifYsxdfC2kqc5wIEH8lqI/E6zbJPhfSufSFP8A4mrshF2T4ZfC9cbPihbNn/qH3Api/DD4bsRj4m2uPX7BcVlSfEWwc5PhnTx9EA/9lp5+JNkc7fDViPwH/wATRZAdDD8JfhlK4U/FK1Gep/s+4/xrW8Zfs3y6R4b0nxN4M8TWvimDVlmeKFImtpmjtyRLIqynlUI+bp6jODjjIfiZBECU8P2Cse+wH+a16n4d+Omlfa9DPiHR43tdIbCJbsYWCFtzBXQBhk9eCD3BpcqA+W20DVUlMRhG9Tgjen+NdboXgfxEjjVp7XyrKNXBmZl2lihwgwSSzHgAcmvoq5+IPwavL6W4i8PTo1w7Ofntgo3HOAPsfAFeueDPHfwoubWTRE0ddk3KrcTwCLd/CSv2YDKnkUcgHP6wHi+Fuk2c4Il82Z/osjW5HH4V9Ifss2UDHxdfZD7ruxAJ5xtwP5ivHfiv4l0/U3sdJ0+38+7ndZZ3jmEyAPtIjTaqgABVAAHHOSSa2fg9q194T8M2eoRRyRwa3cedJKfuAQ3KJknp3qkrjZ43+1hp0VlpuuSx4zP43uyffFuf8a+EK+7P2r7G6stIu5bqZJRqfiq4vYGRldWikhYK4Kk8HFfCdZz3Ef/V/Kqvuv8AZW8L6R4r8Ha0ura9/Y1ro2qpd3GJvK3o8O1Q2DkglT0HavhSu28A+Pdb+HfiCLXdGZXGPLubWX5obmFvvxSr3BH4g8jmqi7MD9v/AAT4CtfElnrela3ZeTZxuttLJIolhvLYZeCeF+h+U4I6qRzXz/4s+GPjyCTUfBfhSaPUvDk5VkvROqSmAHIimXBLNF0DYztxmu0+GfxPn+MFjp+h+B55dN0JYUmDwyf6TplzBtLwThiRLG3OzPDKcduPVPFN5b6ZcTnwpC080u+Oaa+kmWDeQAdpQbcds5AzxWm7Hc+FL/8AZc16RZJlSeYHOGRJXH/jqGvL9R/Z+vLBj9ruktmBwRMJEx+BQV+muo2/xFv9KW2sdQ0bTXRBkW884YsB0BUAn86+Y/Ffh74oy3TyjxnpFs/IZLm4kL5+joxqrCPlKT4K26xjOr2BIGTmUr/MVkt8IbNSQ2taeT2AlJ/XpX0HeeD/AIibP33jnQ3ZuW/ejH/ouuf/AOEb+IO7bH410ElemXX+sYp8vkFzxL/hUdvyW1ewX/trTV+E9ju2trNie3+sYf8Aste6jSfiKrDd410DcOnzL/SOrSaD8R2YBvG+gKO+ZR/8RRyeQrnh8fwg0dxufX9PQf8AXVv/AImrQ+DGhsRs8QWD/SUj+Yr3+Dwt8QnAdfHPhyTHYyKP/ZKtR6N8RLcgJ418MxnOR86sT9fkpco7nz+vwT0wj5NYsn/7bH/Ctqx+AenTff1C1JPQCc/4V9C21r8ZECi28W+FZlHPIjP/ALIK6CxvfjfaMpfxF4Qdf9qKNv8A2Sk4Amjwi1/Zfluyps0iuwx6JdMp/wDRZrttN/Y91acqG0CeRT1K3wH48w17vpfin43F8R614ObH923A/kgr07Rtb/aGnAxf+FZR/sRzD/0HFZyTLVj52tv2LYvKBudCn3d8ago/9pVmav8AsaxW8ReHRblfpeB8f+QhX23aXHx6ePdPN4bz/spcf41k6vqP7QlshNsfDjKOpMVz/iays7l3XY/OnUf2X47QtujMW08hnZiPrhRXE3P7P9lFjfdwQkk/fkkH/stfeuqeMvj2khR9V8IW7dxKjfyYZrkLzxJ8c7zIl8Q+CUwP7gz/AOg1sk+pm7HxBP8AArTg2IdZsjjqPNb+q1A3wPsU4bV7IZ6fvj/hX1tOnxhnZjP4q8IMD/c44/Ba5i70n4mdG8ZeGowTn5Tn8soatREfMrfBK0BI/tiz4/2zQvwRscKX12xTP96Qj+lfQh0r4m4P/FceH0HU4kH9YjWRLYfEdWO/x1oYLek2P5RU+UVzxuT4HaVFjPibTOfWaiL4KaY5OzxFpkgHAxcKP5kV7APDfxNuOU8eaJz0zOx/9p0HwV8VEZS3jvQgF6Eyg/8AtOjl8hXPObf4AQzjdDrNhIRwFSYkn8ga9E0v9lnxBJCtzZxXE7Y3ZibauPqy11mgeG/ihFdxyf8ACeeHrjDYMe88/lGK+v8AwnpPxasNOE8uo6HdDbyvn3GMDnJAGB+VJqwz5u8D/BTxFZX9kni7T/7H0hdxvdQmuUeT7OoyUjAAKl+hbrjgV9LfEfwFBHo+l6P4dihsPDs4it8Qr5ccEGRJJNO7HAwFwqqMknrVmyv/AA74pnSLxxaPDdwyG3intZGNoC4yAXPAJzjnvivJPGnxJi/Z90O90nxZLLrthcxyOy3Uhaa8nmyEgiB4RFUDeRkAY71LTGfHn7UvgXwl4F8IaJH4V1j+04NZ1OS4VWbLoIothGCcgAt+or4artfH3jvWviH4huNf1grHvJW3tohthtoc/LFEvZR+ZPJ5riqzk7sR/9b8qqKKKAOz8EfELxn8OdTbV/BesT6RdyJ5cjREFZEP8LowKsPqK9Ouv2o/jle2/wBkufFUklvgAxmC32kDkDHl18/UU7ge1SftC/FiVdra2uPa1tx/KOuO1D4jeLNVna51C7jnlflmaCLJ/wDHa4aijmYHSt4s1l/vPCf+2EX/AMTUf/CT6qTnMP8A35i/+JrnqKOZgb//AAkuqZzmH/vzF/8AE0//AISnVvWH/vxF/wDE1ztFHMwOi/4SjVvWH/vxF/8AE0DxRqw7wf8AfiL/AOJrnaKOZgdSvjHW1+60A/7d4f8A4ipP+E31/wDvwH628P8A8RXJUUXYHaReP/EkPMUtuv8A27Qf/EVt23xh8fWmDbahFFj+7a24/wDadeYUUm77jTaPcYP2j/jHaqFt/EjxAcfLBAP/AGSo739ov4xajGYr3xLLMjdVaKHB/wDHK8SoqeVdh88u53lx8SfFt0xe4uoZGJySbeDP/oFZ7eNtfY5MkGT/ANO8P/xFcnRV3Fc6n/hMdb/vwf8AgPD/APEU0+L9ZIwTbn/t3h/+IrmKKOZiOjPirVz1MH/gPD/8TQPFOrD/AJ4f+A8P/wATXOUUczA6MeKtXHRoR/2wi/8AiakXxfra8h4Pxt4j/wCy1zFFHMwO0g8f+JbVg8E0CMOhFtB/8RXaWX7QfxZ06EwWeveVGVKlRb2+CCMEcx14vRT5mB7tbftKfGO0tDYW3iBY7YtvMS2ttsLepHlYzxXnnjb4heM/iNqaav401ifV7qJPLjaUgLGg/hRFAVR9BXGUUrsAooopAf/Z"
let caseImg: HTMLImageElement | null = null
let caseLoading: Promise<void> | null = null
function loadCaseTex(): Promise<void> {
    if (caseImg) return Promise.resolve()
    if (!caseLoading)
        caseLoading = new Promise((res) => {
            const im = new Image()
            im.onload = () => {
                caseImg = im
                res()
            }
            im.onerror = () => res()
            im.src = CASE_TEX
        })
    return caseLoading
}

function caseGeom(W: number) {
    const pad = 0.07 * W
    const lab = 0.175 * W
    const gap = 0.03 * W
    const cw = W - 2 * pad
    const ch = cw * CARD_RATIO
    return { pad, lab, gap, cw, ch, H: Math.round(pad + lab + gap + ch + pad) }
}
const caseRatio = () => caseGeom(1000).H / 1000
// Where the card face sits inside the case, as percentages of the case.
const caseBox = () => {
    const g = caseGeom(1000)
    return { l: (g.pad / 1000) * 100, r: (g.pad / 1000) * 100, t: ((g.pad + g.lab + g.gap) / g.H) * 100, b: (g.pad / g.H) * 100 }
}

function drawCaseShell(
    ctx: CanvasRenderingContext2D,
    W: number,
    g: ReturnType<typeof caseGeom>,
    accent: { solid: string },
    name: string,
    seen: number,
    seed: number
) {
    const { pad, lab, H } = g
    const R = 0.05 * W
    const sans = "Inter, system-ui, sans-serif"
    const mono = 'ui-monospace, "SF Mono", Menlo, monospace'
    ctx.save()
    roundRect(ctx, 0, 0, W, H, R)
    const gr = ctx.createLinearGradient(0, 0, W, H)
    gr.addColorStop(0, "rgba(255,255,255,.62)")
    gr.addColorStop(0.5, "rgba(226,234,244,.38)")
    gr.addColorStop(1, "rgba(255,255,255,.55)")
    ctx.fillStyle = gr
    ctx.fill()
    ctx.strokeStyle = "rgba(255,255,255,.95)"
    ctx.lineWidth = Math.max(1.5, W * 0.004)
    ctx.stroke()
    ctx.strokeStyle = "rgba(0,0,0,.16)"
    ctx.lineWidth = 1
    roundRect(ctx, W * 0.012, W * 0.012, W - W * 0.024, H - W * 0.024, R * 0.8)
    ctx.stroke()
    roundRect(ctx, pad, pad, W - 2 * pad, lab, W * 0.012)
    ctx.fillStyle = "#fff"
    ctx.fill()
    ctx.strokeStyle = "rgba(0,0,0,.12)"
    ctx.stroke()
    ctx.fillStyle = accent.solid
    ctx.fillRect(pad, pad, W * 0.012, lab)
    const lx = pad + W * 0.035
    const rx = W - pad - W * 0.03
    ctx.textBaseline = "alphabetic"
    ctx.textAlign = "left"
    ctx.font = `800 ${W * 0.036}px ${sans}`
    ctx.fillText("FOR THE ROAD", lx, pad + W * 0.058)
    ctx.font = `500 ${W * 0.023}px ${mono}`
    ctx.fillStyle = "#444"
    ctx.fillText("VISITOR COPY", lx, pad + W * 0.1)
    ctx.font = `700 ${W * 0.027}px ${sans}`
    ctx.fillStyle = "#111"
    ctx.fillText(name.slice(0, 24), lx, pad + W * 0.142)
    ctx.textAlign = "right"
    ctx.font = `800 ${W * 0.036}px ${sans}`
    ctx.fillStyle = accent.solid
    ctx.fillText(`SEEN ${seen}/5`, rx, pad + W * 0.058)
    ctx.font = `500 ${W * 0.023}px ${mono}`
    ctx.fillStyle = "#444"
    ctx.fillText(`EA ${100000 + (seed % 900000)}`, rx, pad + W * 0.1)
    // Decorative bars. No digits under them, and not a real code.
    const rnd = rngFrom(seed ^ 0xba5e)
    let bx = rx - W * 0.25
    ctx.fillStyle = "#111"
    while (bx < rx) {
        const bw = W * (0.003 + rnd() * 0.006)
        ctx.fillRect(bx, pad + W * 0.112, bw, W * 0.038)
        bx += bw + W * (0.003 + rnd() * 0.005)
    }
    ctx.restore()
}

function drawCaseGlass(ctx: CanvasRenderingContext2D, W: number, g: ReturnType<typeof caseGeom>) {
    const { pad, lab, gap, cw, ch, H } = g
    ctx.save()
    if (caseImg) {
        // The render lights the frame only, never the label or the card.
        const off = document.createElement("canvas")
        off.width = Math.round(W)
        off.height = H
        const o = off.getContext("2d")!
        o.drawImage(caseImg, 0, 0, off.width, H)
        o.globalCompositeOperation = "destination-out"
        o.fillStyle = "#000"
        roundRect(o, pad, pad, W - 2 * pad, lab, W * 0.012)
        o.fill()
        roundRect(o, pad, pad + lab + gap, cw, ch, 0.042 * cw)
        o.fill()
        ctx.globalCompositeOperation = "screen"
        ctx.globalAlpha = 0.85
        ctx.drawImage(off, 0, 0)
        ctx.globalAlpha = 1
        ctx.globalCompositeOperation = "source-over"
    }
    roundRect(ctx, 0, 0, W, H, 0.05 * W)
    ctx.clip()
    const sh = ctx.createLinearGradient(0, 0, W, H * 0.7)
    sh.addColorStop(0, "rgba(255,255,255,0)")
    sh.addColorStop(0.32, "rgba(255,255,255,0)")
    sh.addColorStop(0.42, "rgba(255,255,255,.2)")
    sh.addColorStop(0.5, "rgba(255,255,255,0)")
    sh.addColorStop(1, "rgba(255,255,255,0)")
    ctx.fillStyle = sh
    ctx.fillRect(0, 0, W, H)
    const e = ctx.createLinearGradient(0, 0, 0, H)
    e.addColorStop(0, "rgba(255,255,255,.22)")
    e.addColorStop(0.06, "rgba(255,255,255,0)")
    ctx.fillStyle = e
    ctx.fillRect(0, 0, W, H)
    ctx.restore()
}

type CardOpts = { seed: number; name: string; visits: Visits; W: number; backdrop?: boolean; seal?: boolean; photo?: Float32Array | null; caseOn?: boolean; foil?: Tier }

// The live card shows its rarity with layers over the canvas. A saved image has
// no layers, so the same foil band, frame and stars are painted into it.
function bakeFoil(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, tier: Tier) {
    const fx = TIER_FX[tier]
    if (!fx.foil) return
    ctx.save()
    roundRect(ctx, x, y, w, h, w * 0.035)
    ctx.clip()
    const band = ctx.createLinearGradient(x, y, x + w, y + h * 0.8)
    band.addColorStop(0.3, "hsla(300,92%,70%,0)")
    band.addColorStop(0.38, "hsla(300,92%,70%,.85)")
    band.addColorStop(0.46, "hsla(42,98%,62%,.9)")
    band.addColorStop(0.54, "hsla(160,85%,55%,.85)")
    band.addColorStop(0.62, "hsla(222,92%,68%,.85)")
    band.addColorStop(0.72, "hsla(222,92%,68%,0)")
    ctx.globalCompositeOperation = "overlay"
    ctx.globalAlpha = Math.min(1, fx.foil * 1.3)
    ctx.fillStyle = band
    ctx.fillRect(x, y, w, h)
    ctx.restore()
    ctx.save()
    const lw = Math.max(2, w * 0.016)
    const fr = ctx.createLinearGradient(x, y, x + w, y + h)
    ;[330, 48, 160, 215, 285, 330].forEach((hu, i) => fr.addColorStop(i / 5, `hsl(${hu},90%,66%)`))
    ctx.globalAlpha = fx.frame
    ctx.strokeStyle = fr
    ctx.lineWidth = lw
    roundRect(ctx, x + lw / 2, y + lw / 2, w - lw, h - lw, w * 0.035)
    ctx.stroke()
    ctx.restore()
    ctx.save()
    roundRect(ctx, x, y, w, h, w * 0.035)
    ctx.clip()
    ctx.globalCompositeOperation = "screen"
    STAR_AT.slice(0, fx.stars).forEach(([px, py], i) => {
        ctx.fillStyle = `hsl(${STAR_HUE[i]},95%,68%)`
        star4(ctx, x + (px / 100) * w, y + (py / 100) * h, w * (0.04 + (i % 3) * 0.012))
    })
    ctx.restore()
}

function drawVisitorCard(canvas: HTMLCanvasElement, o: CardOpts) {
    if (!o.caseOn) {
        const out = drawVisitorCardPlain(canvas, o)
        if (o.foil && o.foil !== "standard") {
            const m = o.backdrop ? Math.round(o.W * 0.16) : 0
            bakeFoil(canvas.getContext("2d")!, m, m, o.W, Math.round(o.W * CARD_RATIO), o.foil)
        }
        return out
    }
    const W = o.W
    const g = caseGeom(W)
    const margin = o.backdrop ? Math.round(W * 0.16) : 0
    canvas.width = W + margin * 2
    canvas.height = g.H + margin * 2
    const ctx = canvas.getContext("2d")!
    const m = renderDitheredMark({ seed: o.seed, dark: false, grid: 128 })
    const accent = accentFor(vivid(m.ink, m.paper))
    if (o.backdrop) {
        const bg = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, W * 0.2, canvas.width / 2, canvas.height / 2, canvas.width * 0.75)
        bg.addColorStop(0, accent.alpha(0.55))
        bg.addColorStop(1, accent.alpha(0.3))
        ctx.fillStyle = "#FFFFFF"
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.fillStyle = bg
        ctx.fillRect(0, 0, canvas.width, canvas.height)
    }
    ctx.save()
    ctx.translate(margin, margin)
    const seen = SECTIONS.filter((s) => o.visits.seen[s.key]).length
    drawCaseShell(ctx, W, g, accent, (o.name || "").trim() || "visitor", seen, o.seed)
    const face = document.createElement("canvas")
    drawVisitorCardPlain(face, { ...o, W: Math.round(g.cw), backdrop: false })
    ctx.drawImage(face, g.pad, g.pad + g.lab + g.gap, g.cw, g.ch)
    if (o.foil && o.foil !== "standard") bakeFoil(ctx, g.pad, g.pad + g.lab + g.gap, g.cw, g.ch, o.foil)
    drawCaseGlass(ctx, W, g)
    ctx.restore()
    return canvas
}

function drawVisitorCardPlain(
    canvas: HTMLCanvasElement,
    o: { seed: number; name: string; visits: Visits; W: number; backdrop?: boolean; seal?: boolean; photo?: Float32Array | null }
) {
    const { seed, visits, W } = o
    const H = Math.round(W * CARD_RATIO)
    const margin = o.backdrop ? Math.round(W * 0.16) : 0
    canvas.width = W + margin * 2
    canvas.height = H + margin * 2
    const ctx = canvas.getContext("2d")!
    const m = renderDitheredMark({ seed, dark: false, grid: 128 })
    const accent = accentFor(vivid(m.ink, m.paper))
    const u = W / 100 // one unit is 1% of the card width
    const sans = "Inter, system-ui, sans-serif"
    const mono = 'ui-monospace, "SF Mono", Menlo, monospace'
    const serif = 'Georgia, "Times New Roman", serif'

    if (o.backdrop) {
        const g = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, W * 0.2, canvas.width / 2, canvas.height / 2, canvas.width * 0.75)
        g.addColorStop(0, accent.alpha(0.55))
        g.addColorStop(1, accent.alpha(0.3))
        ctx.fillStyle = "#FFFFFF"
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.fillStyle = g
        ctx.fillRect(0, 0, canvas.width, canvas.height)
    }
    ctx.save()
    ctx.translate(margin, margin)

    // Card
    roundRect(ctx, 0, 0, W, H, 3.5 * u)
    ctx.fillStyle = CREAM
    ctx.fill()

    // Watermark: guilloché or topographic, chosen per card, very faint.
    ctx.save()
    roundRect(ctx, 0, 0, W, H, 3.5 * u)
    ctx.clip()
    if ((seed >>> 1) & 1) guilloche(ctx, 0, 0, W, H, seed, accent.alpha(0.07), Math.max(0.5, 0.14 * u))
    else contours(ctx, 0, 0, W, H, seed, accent.alpha(0.08), Math.max(0.5, 0.14 * u))
    ctx.restore()

    // Art: the mark on a tinted panel
    const pad = 6.5 * u
    const art = W - pad * 2
    if (o.photo) {
        // The visitor's own portrait, dithered in their ink.
        drawPortrait(ctx, o.photo, pad, pad, art, art * 0.8, u, accent)
    } else {
        meshGradient(ctx, pad, pad, art, art * 0.8, 2 * u, seed, vivid(m.ink, m.paper))
        const markSize = art * 0.62
        const dot = markSize / m.grid
        ctx.imageSmoothingEnabled = false
        ctx.drawImage(m.canvas, pad + (art - markSize) / 2, pad + (art * 0.8 - markSize) / 2, dot * m.grid, dot * m.grid)
    }

    // Name and title
    let y = pad + art * 0.8 + 11 * u
    ctx.fillStyle = accent.solid
    ctx.textBaseline = "alphabetic"
    ctx.font = `700 ${10 * u}px ${sans}`
    const name = (o.name || "").trim() || "visitor"
    let nameSize = 10 * u
    while (ctx.measureText(name).width > art && nameSize > 5 * u) {
        nameSize -= 0.5 * u
        ctx.font = `700 ${nameSize}px ${sans}`
    }
    ctx.fillText(name, pad, y)
    y += 7 * u
    ctx.font = `500 ${4.6 * u}px ${mono}`
    ctx.fillText(titleFor(visits), pad, y)

    // Stamps: a little perforated postage stamp for each part of the site.
    // Collected ones are printed in the accent, the latest boldest; the rest
    // wait as dashed outlines.
    const sw = 8.4 * u
    const sh = 10.4 * u
    const sy = H - pad - 8 * u - 3.4 * u - sh
    const order = SECTIONS.map((s) => ({ ...s, at: visits.seen[s.key] || 0 }))
    const latest = Math.max(0, ...order.map((s) => s.at))
    order.forEach((st, i) => {
        const sx = pad + i * (sw + 2.2 * u)
        ctx.save()
        if (!st.at) {
            ctx.setLineDash([0.9 * u, 0.9 * u])
            ctx.lineWidth = Math.max(1, 0.35 * u)
            ctx.strokeStyle = accent.alpha(0.25)
            roundRect(ctx, sx, sy, sw, sh, 0.6 * u)
            ctx.stroke()
        } else {
            const a = st.at === latest ? 1 : 0.55
            // Paper with perforated edges: bites taken out along every side.
            ctx.fillStyle = "#FFFFFF"
            ctx.shadowColor = "rgba(0,0,0,.12)"
            ctx.shadowBlur = 0.8 * u
            ctx.fillRect(sx, sy, sw, sh)
            ctx.shadowBlur = 0
            ctx.fillStyle = CREAM
            const p = 0.55 * u
            for (let x = sx + p * 1.6; x < sx + sw - p; x += p * 2.6) {
                ctx.beginPath(); ctx.arc(x, sy, p, 0, Math.PI * 2); ctx.fill()
                ctx.beginPath(); ctx.arc(x, sy + sh, p, 0, Math.PI * 2); ctx.fill()
            }
            for (let y = sy + p * 1.6; y < sy + sh - p; y += p * 2.6) {
                ctx.beginPath(); ctx.arc(sx, y, p, 0, Math.PI * 2); ctx.fill()
                ctx.beginPath(); ctx.arc(sx + sw, y, p, 0, Math.PI * 2); ctx.fill()
            }
            const ins = 1.3 * u
            ctx.fillStyle = accent.alpha(0.24 * a + 0.06)
            ctx.fillRect(sx + ins, sy + ins, sw - ins * 2, sh - ins * 2)
            ctx.fillStyle = accent.alpha(a)
            ctx.textAlign = "center"
            ctx.textBaseline = "middle"
            ctx.font = `700 ${4.6 * u}px ${sans}`
            ctx.fillText(st.letter, sx + sw / 2, sy + sh * 0.46)
            if (W >= 500) {
                ctx.font = `600 ${1.2 * u}px ${sans}`
                ctx.fillText(st.label.toUpperCase(), sx + sw / 2, sy + sh - ins - 1.1 * u)
            }
        }
        ctx.restore()
    })

    // Pill: VISITOR | hatch | first visit date
    const pillH = 8 * u
    const py = H - pad - pillH
    const date = new Date(visits.first).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
    ctx.font = `700 ${3.6 * u}px ${sans}`
    const wA = ctx.measureText("VISITOR").width + 5 * u
    const wHatch = 5 * u
    const wB = ctx.measureText(date).width + 5 * u
    ctx.strokeStyle = accent.solid
    ctx.lineWidth = Math.max(1, 0.45 * u)
    roundRect(ctx, pad, py, wA + wHatch + wB, pillH, 1 * u)
    ctx.stroke()
    ctx.save()
    ctx.beginPath()
    ctx.rect(pad + wA, py, wHatch, pillH)
    ctx.clip()
    ctx.lineWidth = Math.max(0.5, 0.25 * u)
    for (let k = -pillH; k < wHatch + pillH; k += 1.1 * u) {
        ctx.beginPath()
        ctx.moveTo(pad + wA + k, py + pillH)
        ctx.lineTo(pad + wA + k + pillH, py)
        ctx.stroke()
    }
    ctx.restore()
    ctx.beginPath()
    ctx.moveTo(pad + wA, py)
    ctx.lineTo(pad + wA, py + pillH)
    ctx.moveTo(pad + wA + wHatch, py)
    ctx.lineTo(pad + wA + wHatch, py + pillH)
    ctx.stroke()
    ctx.fillStyle = accent.solid
    ctx.textBaseline = "middle"
    ctx.textAlign = "center"
    ctx.fillText("VISITOR", pad + wA / 2, py + pillH / 2 + 0.2 * u)
    ctx.fillText(date, pad + wA + wHatch + wB / 2, py + pillH / 2 + 0.2 * u)

    // Seal: drawn on its own layer and laid over the card, unless the preview
    // is showing it as a separate, tilt-shifting layer.
    if (o.seal !== false) ctx.drawImage(drawSealLayer(document.createElement("canvas"), { seed, W, portrait: !!o.photo }), 0, 0)
    ctx.restore()
    return canvas
}

// Holographic foil that shifts with the tilt, over a soft glare.
// A soft glare that follows the tilt. The colour shift lives in the seal's ink,
// so the card itself stays paper, not a rainbow foil.
// What each rarity adds on top of the paper: a foil band, a rainbow frame and
// star sparkles. Standard stays plain paper.
const TIER_FX = {
    standard: { foil: 0, frame: 0, stars: 0 },
    foil: { foil: 0.26, frame: 0.55, stars: 4 },
    holo: { foil: 0.4, frame: 0.9, stars: 8 },
    portrait: { foil: 0.48, frame: 1, stars: 8 },
} as const
const STAR_AT = [
    [18, 22], [78, 16], [64, 44], [30, 58], [86, 66], [12, 80], [52, 12], [70, 84],
] as const
const STAR_HUE = [330, 48, 190, 280, 150, 20, 220, 90]
const STAR_CLIP = "polygon(50% 0, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0 50%, 39% 39%)"

function Sheen({ gx, gy, on, tier = "standard", box }: { gx: number; gy: number; on: boolean; tier?: Tier; box?: { l: number; r: number; t: number; b: number } }) {
    const fx = TIER_FX[tier]
    const still = reducedMotion()
    return (
        <>
            {fx.foil > 0 && (
                <div aria-hidden style={{ position: "absolute", left: `${box?.l ?? 0}%`, right: `${box?.r ?? 0}%`, top: `${box?.t ?? 0}%`, bottom: `${box?.b ?? 0}%`, borderRadius: box ? 6 : "inherit", pointerEvents: "none" }}>
                    <style>{`@keyframes ea-twinkle{0%,100%{transform:scale(.2) rotate(0deg);opacity:0}45%{transform:scale(1) rotate(45deg);opacity:1}70%{transform:scale(.5) rotate(90deg);opacity:.3}}`}</style>
                    <div
                        aria-hidden
                        style={{
                            position: "absolute",
                            inset: 0,
                            borderRadius: "inherit",
                            pointerEvents: "none",
                            overflow: "hidden",
                            background: "linear-gradient(115deg, transparent 30%, hsl(300 92% 70% / .85) 38%, hsl(42 98% 62% / .9) 46%, hsl(160 85% 55% / .85) 54%, hsl(222 92% 68% / .85) 62%, transparent 72%)",
                            backgroundSize: "300% 300%",
                            backgroundPosition: `${gx}% ${gy}%`,
                            mixBlendMode: "overlay",
                            opacity: fx.foil * (on ? 1 : 0.7),
                            transition: "opacity 300ms ease",
                        }}
                    />
                    <div
                        aria-hidden
                        style={{
                            position: "absolute",
                            inset: 0,
                            borderRadius: "inherit",
                            pointerEvents: "none",
                            padding: 2,
                            background: `conic-gradient(from ${Math.round(gx * 3.6)}deg, hsl(330 90% 68%), hsl(48 95% 62%), hsl(160 80% 52%), hsl(215 90% 66%), hsl(285 85% 68%), hsl(330 90% 68%))`,
                            WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                            WebkitMaskComposite: "xor",
                            mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
                            opacity: fx.frame * (on ? 1 : 0.75),
                            transition: "opacity 300ms ease",
                        }}
                    />
                    {!still &&
                        STAR_AT.slice(0, fx.stars).map(([x, y], i) => (
                            <span
                                key={i}
                                aria-hidden
                                style={{
                                    position: "absolute",
                                    left: `${x}%`,
                                    top: `${y}%`,
                                    width: 9 + (i % 3) * 3,
                                    height: 9 + (i % 3) * 3,
                                    marginLeft: -5,
                                    marginTop: -5,
                                    pointerEvents: "none",
                                    background: `hsl(${STAR_HUE[i]} 95% 68%)`,
                                    clipPath: STAR_CLIP,
                                    mixBlendMode: "screen",
                                    animation: `ea-twinkle ${2.4 + (i % 4) * 0.5}s ${i * 0.37}s infinite ease-in-out`,
                                    opacity: on ? 1 : 0.55,
                                }}
                            />
                        ))}
                </div>
            )}
            <div
                aria-hidden
                style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "inherit",
                    pointerEvents: "none",
                    background: `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,.7), rgba(255,255,255,0) 52%)`,
                    mixBlendMode: "soft-light",
                    opacity: on ? 1 : 0,
                    transition: "opacity 300ms ease",
                }}
            />
        </>
    )
}

// The seal's optically variable ink: a small hue shift tied to the tilt, so it
// moves between its own colours like security ink rather than a rainbow.
const oviFilter = (gx: number, gy: number) =>
    `hue-rotate(${((gx - 50) * 0.5 + (gy - 50) * 0.2).toFixed(1)}deg) saturate(1.12) brightness(${(1 + Math.abs(gx - 50) / 500).toFixed(3)})`

const reducedMotion = () =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
const finePointer = () => typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches

// The card tilts toward the pointer with a foil sheen, like holding it up to
// the light. On a phone, tapping it opens it large, and tilting the phone tilts
// the card (dragging a finger works too, if motion access is refused).
function TiltCard({
    children,
    label,
    draw,
    drawSeal,
    actions,
    tier = "standard",
    caseOn = false,
}: {
    tier?: Tier
    caseOn?: boolean
    children: ReactNode
    label: string
    draw: (c: HTMLCanvasElement, W: number) => void
    drawSeal: (c: HTMLCanvasElement, W: number) => void
    actions: ReactNode
}) {
    const ref = useRef<HTMLDivElement>(null)
    const [t, setT] = useState({ rx: 0, ry: 0, gx: 50, gy: 30, on: false })
    const [open, setOpen] = useState(false)
    const [fine, setFine] = useState(true)
    useEffect(() => setFine(finePointer()), [])
    // A slow sway while nobody is touching it, so the foil moves and the card
    // reads as an object. It pauses off screen, in a hidden panel, and under
    // reduced motion.
    const hover = useRef(false)
    useEffect(() => {
        if (reducedMotion()) return
        let raf = 0
        let last = 0
        const tick = (n: number) => {
            raf = requestAnimationFrame(tick)
            if (n - last < 45) return
            last = n
            const el = ref.current
            if (!el || hover.current || document.hidden) return
            const r = el.getBoundingClientRect()
            if (r.width === 0 || r.bottom < 0 || r.top > window.innerHeight) return
            if (getComputedStyle(el).visibility === "hidden") return
            const sec = n / 1000
            const mx = 0.5 + 0.2 * Math.sin(sec * 1.1)
            const my = 0.5 + 0.16 * Math.cos(sec * 0.8)
            setT({ rx: (0.5 - my) * 16, ry: (mx - 0.5) * 20, gx: mx * 100, gy: my * 100, on: false })
        }
        raf = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(raf)
    }, [])
    return (
        <div style={{ perspective: 650, flex: "none" }}>
            <div
                ref={ref}
                role="button"
                tabIndex={fine ? -1 : 0}
                aria-label={label}
                onPointerMove={(e) => {
                    if (e.pointerType !== "mouse" || reducedMotion() || !ref.current) return
                    const b = ref.current.getBoundingClientRect()
                    const x = (e.clientX - b.left) / b.width
                    const y = (e.clientY - b.top) / b.height
                    hover.current = true
                    setT({ rx: (0.5 - y) * 30, ry: (x - 0.5) * 36, gx: x * 100, gy: y * 100, on: true })
                }}
                onPointerLeave={() => {
                    hover.current = false
                    setT({ rx: 0, ry: 0, gx: 50, gy: 30, on: false })
                }}
                onClick={() => {
                    if (fine) return
                    // iOS asks for motion access, and only inside a tap.
                    const D = (window as any).DeviceOrientationEvent
                    if (D && typeof D.requestPermission === "function" && !reducedMotion()) D.requestPermission().catch(() => {})
                    setOpen(true)
                }}
                style={{
                    position: "relative",
                    borderRadius: 6,
                    ["--ea-ovi" as any]: oviFilter(t.gx, t.gy),
                    cursor: fine ? "default" : "zoom-in",
                    transform: `rotateX(${t.rx}deg) rotateY(${t.ry}deg)`,
                    transition: t.on ? "transform 60ms linear" : "transform 600ms cubic-bezier(.2,.65,.3,1)",
                    boxShadow: t.on ? "0 14px 28px rgba(0,0,0,.18)" : "0 4px 12px rgba(0,0,0,.12)",
                    willChange: "transform",
                }}
            >
                {children}
                <Sheen gx={t.gx} gy={t.gy} on={t.on} tier={tier} box={caseOn ? caseBox() : undefined} />
            </div>
            {open && typeof document !== "undefined" &&
                createPortal(<Expanded draw={draw} drawSeal={drawSeal} label={label} actions={actions} tier={tier} caseOn={caseOn} onClose={() => setOpen(false)} />, document.body)}
        </div>
    )
}

function Expanded({
    draw,
    drawSeal,
    label,
    actions,
    tier = "standard",
    caseOn = false,
    onClose,
}: {
    tier?: Tier
    caseOn?: boolean
    draw: (c: HTMLCanvasElement, W: number) => void
    drawSeal: (c: HTMLCanvasElement, W: number) => void
    label: string
    actions: ReactNode
    onClose: () => void
}) {
    const cardRef = useRef<HTMLDivElement>(null)
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const sealRef = useRef<HTMLCanvasElement>(null)
    const [shown, setShown] = useState(false)
    const [g, setG] = useState({ gx: 50, gy: 30, on: false })
    const width = typeof window !== "undefined" ? Math.min(340, window.innerWidth - 64) : 300

    useEffect(() => {
        if (canvasRef.current) draw(canvasRef.current, Math.round(width * 2))
        if (sealRef.current) drawSeal(sealRef.current, Math.round(width * 2 * (caseOn ? 0.86 : 1)))
        const id = requestAnimationFrame(() => setShown(true))
        const prev = document.body.style.overflow
        document.body.style.overflow = "hidden"
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
        window.addEventListener("keydown", onKey)
        return () => {
            cancelAnimationFrame(id)
            document.body.style.overflow = prev
            window.removeEventListener("keydown", onKey)
        }
    }, [])

    // Device motion drives the tilt, eased every frame so it glides.
    useEffect(() => {
        if (reducedMotion()) return
        let target = { rx: 0, ry: 0 }
        let cur = { rx: 0, ry: 0 }
        let base: { b: number; g: number } | null = null
        let raf = 0
        const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v))
        const onOrient = (e: DeviceOrientationEvent) => {
            if (e.beta == null || e.gamma == null) return
            if (!base) base = { b: e.beta, g: e.gamma }
            target = { rx: clamp(-(e.beta - base.b) * 0.7, 18), ry: clamp((e.gamma - base.g) * 0.8, 20) }
        }
        const tick = () => {
            cur.rx += (target.rx - cur.rx) * 0.12
            cur.ry += (target.ry - cur.ry) * 0.12
            if (cardRef.current) cardRef.current.style.transform = `rotateX(${cur.rx}deg) rotateY(${cur.ry}deg)`
            const gx = 50 + cur.ry * 2.2
            const gy = 40 - cur.rx * 2.2
            setG((p) => (Math.abs(p.gx - gx) + Math.abs(p.gy - gy) > 1.5 ? { gx, gy, on: true } : p))
            raf = requestAnimationFrame(tick)
        }
        window.addEventListener("deviceorientation", onOrient)
        raf = requestAnimationFrame(tick)
        // A finger drag tilts it too.
        const el = cardRef.current
        const onTouch = (e: TouchEvent) => {
            if (!el) return
            const b = el.getBoundingClientRect()
            const x = (e.touches[0].clientX - b.left) / b.width
            const y = (e.touches[0].clientY - b.top) / b.height
            target = { rx: clamp((0.5 - y) * 30, 18), ry: clamp((x - 0.5) * 34, 20) }
        }
        const onEnd = () => (target = { rx: 0, ry: 0 })
        el?.addEventListener("touchmove", onTouch, { passive: true })
        el?.addEventListener("touchend", onEnd)
        return () => {
            window.removeEventListener("deviceorientation", onOrient)
            cancelAnimationFrame(raf)
            el?.removeEventListener("touchmove", onTouch)
            el?.removeEventListener("touchend", onEnd)
        }
    }, [])

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={label}
            onClick={onClose}
            style={{
                position: "fixed",
                inset: 0,
                zIndex: 2500,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 24,
                background: "rgba(10,10,10,.72)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                opacity: shown ? 1 : 0,
                transition: "opacity 240ms ease",
                perspective: 900,
                fontFamily: "Inter, system-ui, sans-serif",
            }}
        >
            <div
                ref={cardRef}
                onClick={(e) => e.stopPropagation()}
                style={{
                    position: "relative",
                    borderRadius: 12,
                    boxShadow: "0 30px 60px rgba(0,0,0,.45)",
                    transform: "rotateX(0deg) rotateY(0deg)",
                    scale: shown ? "1" : "0.9",
                    transition: "scale 360ms cubic-bezier(.2,.65,.3,1)",
                    willChange: "transform",
                }}
            >
                <canvas ref={canvasRef} style={{ width, height: Math.round(width * (caseOn ? caseRatio() : CARD_RATIO)), display: "block", borderRadius: 12 }} />
                <canvas
                    ref={sealRef}
                    aria-hidden
                    style={{ position: "absolute", ...(caseOn ? { left: "7%", top: `${caseBox().t}%`, width: "86%", height: `${100 - caseBox().t - caseBox().b}%` } : { inset: 0, width, height: Math.round(width * CARD_RATIO) }), filter: oviFilter(g.gx, g.gy), transition: "filter 120ms linear" }}
                />
                <Sheen gx={g.gx} gy={g.gy} on={g.on} tier={tier} box={caseOn ? caseBox() : undefined} />
            </div>
            <div className="ea-ftr ea-ftr-dark" onClick={(e) => e.stopPropagation()} style={{ display: "flex", gap: 8 }}>
                {actions}
                <button className="ea-ftr-ghost" onClick={onClose}>
                    Close
                </button>
            </div>
        </div>
    )
}

// ── Sound ────────────────────────────────────────────────────────────────────
// A tiny card-flick for "another", made in Web Audio so there's no file to
// load: a breath of filtered noise and a soft tick. Quiet, and off entirely if
// the visitor turns site sounds off (localStorage "ea-sound" = "off").
let audio: AudioContext | null = null
function playFlick() {
    try {
        if (localStorage.getItem("ea-sound") === "off") return
        const AC = (window as any).AudioContext || (window as any).webkitAudioContext
        if (!AC) return
        audio = audio || new AC()
        const ctx = audio!
        if (ctx.state === "suspended") ctx.resume()
        const now = ctx.currentTime
        const len = Math.floor(ctx.sampleRate * 0.05)
        const buf = ctx.createBuffer(1, len, ctx.sampleRate)
        const data = buf.getChannelData(0)
        for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3)
        const noise = ctx.createBufferSource()
        noise.buffer = buf
        const band = ctx.createBiquadFilter()
        band.type = "bandpass"
        band.frequency.value = 3200
        band.Q.value = 0.8
        const ng = ctx.createGain()
        ng.gain.value = 0.09
        noise.connect(band).connect(ng).connect(ctx.destination)
        noise.start(now)
        const osc = ctx.createOscillator()
        osc.type = "sine"
        osc.frequency.setValueAtTime(1250, now + 0.025)
        osc.frequency.exponentialRampToValueAtTime(760, now + 0.09)
        const og = ctx.createGain()
        og.gain.setValueAtTime(0.0001, now + 0.025)
        og.gain.exponentialRampToValueAtTime(0.05, now + 0.035)
        og.gain.exponentialRampToValueAtTime(0.0001, now + 0.11)
        osc.connect(og).connect(ctx.destination)
        osc.start(now + 0.025)
        osc.stop(now + 0.12)
    } catch {}
}

// A die that tumbles a half turn each time "another" is pressed.
function Die({ turns }: { turns: number }) {
    return (
        <svg
            viewBox="0 0 16 16"
            width="14"
            height="14"
            aria-hidden="true"
            style={{ rotate: `${turns * 180}deg`, transition: "rotate 420ms cubic-bezier(.3,1.4,.5,1)", flex: "none" }}
        >
            <rect x="1.5" y="1.5" width="13" height="13" rx="3.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
            <circle cx="5.2" cy="5.2" r="1.15" fill="currentColor" />
            <circle cx="8" cy="8" r="1.15" fill="currentColor" />
            <circle cx="10.8" cy="10.8" r="1.15" fill="currentColor" />
        </svg>
    )
}

// ── The sealed pack ──────────────────────────────────────────────────────────
// The card starts sealed in a holographic mylar pack. Tear across the top, or
// hold, or press Open. The strip peels off, light spills out, the card slides
// up, the pack drops away and the card settles.

const PACK_TEX = "data:image/jpeg;base64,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"
const PK_W = 132
const PK_H = 182
const CARD_SCALE = 1.45 // the card and its pack are drawn at 132 x 182 and shown this much larger on the stage
const PK_TOP = 14 // height of the crimp strip
const MW = 128
const MH = 184

const packHue2rgb = (p: number, q: number, t: number) => {
    if (t < 0) t += 1
    if (t > 1) t -= 1
    if (t < 1 / 6) return p + (q - p) * 6 * t
    if (t < 1 / 2) return q
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6
    return p
}

function boxBlurLum(src: Float32Array, w: number, h: number, r: number) {
    const tmp = new Float32Array(src.length)
    const out = new Float32Array(src.length)
    for (let y = 0; y < h; y++) {
        let acc = 0
        for (let x = -r; x <= r; x++) acc += src[y * w + Math.min(w - 1, Math.max(0, x))]
        for (let x = 0; x < w; x++) {
            tmp[y * w + x] = acc / (2 * r + 1)
            acc += src[y * w + Math.min(w - 1, x + r + 1)] - src[y * w + Math.max(0, x - r)]
        }
    }
    for (let x = 0; x < w; x++) {
        let acc = 0
        for (let y = -r; y <= r; y++) acc += tmp[Math.min(h - 1, Math.max(0, y)) * w + x]
        for (let y = 0; y < h; y++) {
            out[y * w + x] = acc / (2 * r + 1)
            acc += tmp[Math.min(h - 1, y + r + 1) * w + x] - tmp[Math.max(0, y - r) * w + x]
        }
    }
    return out
}

const PACK_CSS = `
@keyframes ea-strip{0%{transform:rotate(var(--ea-tear-rot,0deg));opacity:1}35%{opacity:1}100%{transform:translate(-30px,-96px) rotate(-34deg);opacity:0}}
@keyframes ea-spill{0%{opacity:0;transform:scaleX(.5)}18%{opacity:1}100%{opacity:0;transform:scaleX(1.15) translateY(-6px)}}
@keyframes ea-packlife{0%{transform:none;opacity:1}6%{transform:scale(1.035,.965)}14%{transform:scale(.99,1.012)}22%,54%{transform:none;opacity:1}100%{transform:translateY(130px) rotate(6deg) scale(.94);opacity:0}}
@media (prefers-reduced-motion: reduce){.ea-pack *{animation-duration:.01s !important;animation-delay:0s !important}}
`

function PackGate({
    seed,
    sealed,
    openSignal,
    onOpen,
    children,
}: {
    seed: number
    sealed: boolean
    openSignal: number
    onOpen: () => void
    children: ReactNode
}) {
    const [phase, setPhase] = useState<"sealed" | "opening" | "open">(sealed ? "sealed" : "open")
    const [tp, setTp] = useState(0)
    const [hold, setHold] = useState(0)
    const [lifted, setLifted] = useState(false)
    const packRef = useRef<HTMLButtonElement>(null)
    const cardRef = useRef<HTMLDivElement>(null)
    const mylarRef = useRef<HTMLCanvasElement>(null)
    const tone = useRef<{ l: Float32Array; d: Float32Array } | null>(null)
    const mouse = useRef({ x: 0.5, y: 0.5 })
    const raf = useRef(0)
    const mode = useRef<"none" | "tear" | "hold">("none")
    const holdStart = useRef(0)
    const phaseRef = useRef(phase)
    phaseRef.current = phase
    const hue = (seed * 137) % 360

    // The foil: colour comes from the creases of a foil photograph and shifts
    // with the pointer.
    const paint = () => {
        const cv = mylarRef.current
        const t = tone.current
        if (!cv || !t) return
        const cx = cv.getContext("2d")
        if (!cx) return
        const out = cx.createImageData(MW, MH)
        const o = out.data
        const phase0 = mouse.current.x * 0.7 + mouse.current.y * 0.35
        for (let i = 0, y = 0; y < MH; y++)
            for (let x = 0; x < MW; x++, i++) {
                const l = t.l[i]
                const dt = t.d[i]
                const h = (((dt * 8 + l * 1.4 + (x / MW) * 0.55 + (y / MH) * 0.2 + phase0) % 1) + 1) % 1
                const sat = Math.min(0.6, Math.max(0.08, 0.08 + Math.abs(dt) * 9))
                const lig = Math.min(0.97, Math.max(0.32, 0.5 + (l - 0.5) * 1.15 + 0.12))
                const q = lig < 0.5 ? lig * (1 + sat) : lig + sat - lig * sat
                const p = 2 * lig - q
                const k = i * 4
                o[k] = packHue2rgb(p, q, h + 1 / 3) * 255
                o[k + 1] = packHue2rgb(p, q, h) * 255
                o[k + 2] = packHue2rgb(p, q, h - 1 / 3) * 255
                o[k + 3] = 255
            }
        cx.putImageData(out, 0, 0)
    }
    const schedule = (x: number, y: number) => {
        mouse.current = { x, y }
        if (raf.current || !tone.current) return
        raf.current = requestAnimationFrame(() => {
            raf.current = 0
            paint()
        })
    }

    useEffect(() => {
        if (phase === "open") return
        let dead = false
        const img = new Image()
        img.onload = () => {
            if (dead) return
            try {
                const c = document.createElement("canvas")
                c.width = MW
                c.height = MH
                const cx = c.getContext("2d", { willReadFrequently: true })
                if (!cx) return
                cx.drawImage(img, 0, 0, MW, MH)
                const d = cx.getImageData(0, 0, MW, MH).data
                const l = new Float32Array(MW * MH)
                for (let i = 0; i < l.length; i++) l[i] = (0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2]) / 255
                const bl = boxBlurLum(l, MW, MH, 5)
                const dd = new Float32Array(l.length)
                for (let i = 0; i < l.length; i++) dd[i] = l[i] - bl[i]
                tone.current = { l, d: dd }
                paint()
            } catch {}
        }
        img.src = PACK_TEX
        return () => {
            dead = true
        }
    }, [phase === "open"])

    // Slow drift while it waits.
    useEffect(() => {
        if (phase !== "sealed" || reducedMotion()) return
        const id = window.setInterval(() => {
            const n = performance.now()
            schedule(0.5 + 0.3 * Math.sin(n / 2600), 0.5 + 0.2 * Math.cos(n / 3300))
        }, 110)
        return () => window.clearInterval(id)
    }, [phase])

    const beginOpen = () => {
        if (phaseRef.current !== "sealed") return
        mode.current = "none"
        setHold(0)
        if (reducedMotion()) {
            setPhase("open")
            onOpen()
            return
        }
        setPhase("opening")
        const el = cardRef.current
        const rise = 32
        const anim = el?.animate(
            [
                { transform: "translate(0px, 6px) scale(.9)", offset: 0 },
                { transform: "translate(0px, 6px) scale(.9)", offset: 0.1, easing: "cubic-bezier(.15,.8,.25,1)" },
                { transform: `translate(0px, ${-rise}px) scale(.95)`, offset: 0.5 },
                { transform: `translate(0px, ${-rise}px) scale(.95)`, offset: 0.58, easing: "cubic-bezier(.3,1.35,.45,1)" },
                { transform: "none", offset: 1 },
            ],
            { duration: 1750, fill: "both" }
        )
        window.setTimeout(() => setLifted(true), 1000)
        const done = () => {
            try {
                anim?.cancel()
            } catch {}
            setLifted(false)
            setPhase("open")
            onOpen()
        }
        if (anim) anim.finished.then(done).catch(done)
        else window.setTimeout(done, 1750)
    }

    // The button in the text beside the pack asks to open it.
    const lastSignal = useRef(openSignal)
    useEffect(() => {
        if (openSignal !== lastSignal.current) {
            lastSignal.current = openSignal
            beginOpen()
        }
    }, [openSignal])

    // An earlier visit already opened this card.
    useEffect(() => {
        if (!sealed && phaseRef.current === "sealed") setPhase("open")
    }, [sealed])

    // A new card (another) seals itself again.
    useEffect(() => {
        if (sealed && phaseRef.current === "open") {
            setTp(0)
            setPhase("sealed")
        }
    }, [sealed, seed])

    const holdTick = () => {
        if (mode.current !== "hold") return
        const p = Math.min(1, (performance.now() - holdStart.current) / 1000)
        setHold(p)
        if (p >= 1) {
            beginOpen()
            return
        }
        requestAnimationFrame(holdTick)
    }

    const onDown = (e: React.PointerEvent<HTMLButtonElement>) => {
        if (phase !== "sealed" || (e.button != null && e.button > 0)) return
        const r = e.currentTarget.getBoundingClientRect()
        try {
            e.currentTarget.setPointerCapture(e.pointerId)
        } catch {}
        if (e.clientY - r.top < r.height * 0.32) {
            mode.current = "tear"
            setTp(0)
        } else {
            mode.current = "hold"
            holdStart.current = performance.now()
            requestAnimationFrame(holdTick)
        }
    }
    const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
        const r = e.currentTarget.getBoundingClientRect()
        schedule((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height)
        if (mode.current === "tear" && phase === "sealed") {
            const p = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width))
            setTp((cur) => (p > cur ? p : cur))
            if (p >= 0.94) {
                setTp(1)
                beginOpen()
            }
        }
    }
    const onUp = () => {
        if (mode.current === "none") return
        mode.current = "none"
        setHold(0)
        if (phaseRef.current === "sealed") setTp(0)
    }

    const opening = phase === "opening"
    const torn = (() => {
        const pts = [`0 ${PK_TOP}px`]
        for (let i = 0; i <= 22; i++) pts.push(`${((i / 22) * 100).toFixed(1)}% ${i % 2 ? PK_TOP - 2 : PK_TOP + 3}px`)
        pts.push("100% 100%", "0 100%")
        return `polygon(${pts.join(",")})`
    })()

    return (
        <div className="ea-pack" style={{ position: "relative", width: PK_W, height: phase === "open" ? "auto" : PK_H, flex: "none" }}>
            {phase !== "open" && <style dangerouslySetInnerHTML={{ __html: PACK_CSS }} />}
            <div
                ref={cardRef}
                style={{
                    position: "absolute",
                    inset: 0,
                    zIndex: lifted ? 2 : 0,
                    visibility: phase === "sealed" ? "hidden" : "inherit",
                    pointerEvents: phase === "open" ? "auto" : "none",
                }}
            >
                {children}
            </div>
            {phase !== "open" && (
            <button
                ref={packRef}
                type="button"
                aria-label="Your card is sealed. Drag across the top to tear it open, hold to open it, or press Enter."
                onPointerDown={onDown}
                onPointerMove={onMove}
                onPointerUp={onUp}
                onPointerCancel={onUp}
                onKeyDown={(e) => {
                    if ((e.key === "Enter" || e.key === " ") && !e.repeat) {
                        e.preventDefault()
                        beginOpen()
                    }
                }}
                onContextMenu={(e) => e.preventDefault()}
                style={{
                    position: "absolute",
                    inset: 0,
                    zIndex: 1,
                    padding: 0,
                    border: 0,
                    background: "none",
                    cursor: "grab",
                    touchAction: "none",
                    userSelect: "none",
                    WebkitUserSelect: "none",
                    filter: "drop-shadow(0 10px 12px rgba(0,0,0,.2))",
                    transform: !opening && tp > 0 ? `rotate(${((tp - 0.5) * 2).toFixed(2)}deg)` : undefined,
                    transition: "transform .25s cubic-bezier(.2,.8,.2,1)",
                    animation: opening ? "ea-packlife 1.75s linear forwards" : undefined,
                    ["--ea-tear-rot" as any]: `${(tp * -4).toFixed(2)}deg`,
                }}
            >
                <span
                    style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: 4,
                        overflow: "hidden",
                        background: "linear-gradient(160deg, #eef0f5, #c4c8d3 45%, #e9ebf1)",
                        clipPath: opening ? torn : undefined,
                    }}
                >
                    <canvas ref={mylarRef} width={MW} height={MH} aria-hidden style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
                </span>
                <span
                    aria-hidden
                    style={{
                        position: "absolute",
                        left: 0,
                        right: 0,
                        bottom: 0,
                        height: PK_TOP,
                        borderRadius: "0 0 4px 4px",
                        background: "repeating-linear-gradient(90deg, rgba(255,255,255,.6) 0 1px, rgba(0,0,0,.13) 1px 2px), linear-gradient(rgba(255,255,255,.22), rgba(0,0,0,.08))",
                    }}
                />
                <span
                    aria-hidden
                    style={{
                        position: "absolute",
                        left: 0,
                        right: 0,
                        top: 0,
                        height: PK_TOP,
                        borderRadius: "4px 4px 0 0",
                        transformOrigin: "0% 100%",
                        transform: opening ? undefined : `rotate(${(tp * -4).toFixed(2)}deg)`,
                        animation: opening ? "ea-strip .75s cubic-bezier(.3,.55,.3,1) forwards" : undefined,
                        clipPath: opening
                            ? "polygon(0 0,100% 0,100% 78%,96% 100%,91% 74%,86% 100%,81% 76%,76% 100%,71% 74%,66% 100%,61% 76%,56% 100%,51% 74%,46% 100%,41% 76%,36% 100%,31% 74%,26% 100%,21% 76%,16% 100%,11% 74%,6% 100%,0 80%)"
                            : undefined,
                        background: "repeating-linear-gradient(90deg, rgba(255,255,255,.6) 0 1px, rgba(0,0,0,.13) 1px 2px), linear-gradient(rgba(255,255,255,.22), rgba(0,0,0,.08)), #cfd2dc",
                    }}
                />
                <span
                    aria-hidden
                    style={{
                        position: "absolute",
                        left: 0,
                        top: PK_TOP - 1,
                        height: 3,
                        width: `${tp * 100}%`,
                        opacity: opening ? 0 : Math.min(1, tp * 20),
                        background: "repeating-linear-gradient(90deg, #111 0 3px, transparent 3px 5px)",
                        filter: "drop-shadow(0 1px 0 rgba(255,255,255,.9))",
                    }}
                />
                <span
                    aria-hidden
                    style={{
                        position: "absolute",
                        left: "4%",
                        right: "4%",
                        top: 4,
                        height: 32,
                        pointerEvents: "none",
                        opacity: 0,
                        mixBlendMode: "screen",
                        background: "radial-gradient(ellipse 60% 100% at 50% 70%, #fff, rgba(255,244,214,.55) 45%, rgba(255,255,255,0) 75%)",
                        animation: opening ? "ea-spill .9s .05s ease-out forwards" : undefined,
                    }}
                />
                <span
                    aria-hidden
                    style={{
                        position: "absolute",
                        left: 14,
                        top: PK_TOP + 24,
                        textAlign: "left",
                        color: "#0b0b0b",
                        font: '700 9px/1 "JetBrains Mono", ui-monospace, monospace',
                        letterSpacing: ".24em",
                        opacity: 0.75,
                    }}
                >
                    EARLY ATTOH
                </span>
                <span
                    aria-hidden
                    style={{
                        position: "absolute",
                        left: 14,
                        top: PK_TOP + 40,
                        textAlign: "left",
                        color: "#0b0b0b",
                        font: "800 25px/.92 Inter, system-ui, sans-serif",
                        letterSpacing: "-.035em",
                    }}
                >
                    For
                    <br />
                    the road
                </span>
                <span
                    aria-hidden
                    style={{
                        position: "absolute",
                        left: 14,
                        bottom: PK_TOP + 14,
                        width: 40,
                        height: 14,
                        opacity: 0.9,
                        background:
                            "repeating-linear-gradient(90deg, #111 0 1px, transparent 1px 3px, #111 3px 4px, transparent 4px 5px, #111 5px 7px, transparent 7px 8px)",
                    }}
                />
                <span
                    aria-hidden
                    style={{
                        position: "absolute",
                        right: 14,
                        bottom: PK_TOP + 10,
                        width: 22,
                        height: 22,
                        borderRadius: "50%",
                        display: "grid",
                        placeItems: "center",
                        background: `hsl(${hue} 72% 34%)`,
                        color: "#fff",
                        font: "800 10px/1 Inter, system-ui, sans-serif",
                        letterSpacing: "-.02em",
                    }}
                >
                    ea
                </span>
                {hold > 0 && (
                    <svg viewBox="0 0 46 46" aria-hidden style={{ position: "absolute", left: "50%", top: "50%", width: 46, height: 46, marginLeft: -23, marginTop: -23, transform: "rotate(-90deg)" }}>
                        <circle cx="23" cy="23" r="19" fill="none" stroke="rgba(0,0,0,.18)" strokeWidth="3" />
                        <circle cx="23" cy="23" r="19" fill="none" stroke="#111" strokeWidth="3" strokeLinecap="round" strokeDasharray="119.4" strokeDashoffset={119.4 * (1 - hold)} />
                    </svg>
                )}
            </button>
            )}
        </div>
    )
}

// The camera dialog. It only opens after the visitor taps "Add your photo", and
// the camera only starts then. "Choose a photo" always works, and is what's left
// if the camera is blocked.
function PhotoDialog({ onTone, onClose }: { onTone: (t: Float32Array) => void; onClose: () => void }) {
    const vid = useRef<HTMLVideoElement>(null)
    const stream = useRef<MediaStream | null>(null)
    const [ready, setReady] = useState(false)
    const [msg, setMsg] = useState("")
    const stop = () => {
        stream.current?.getTracks().forEach((t) => t.stop())
        stream.current = null
    }
    const close = () => {
        stop()
        onClose()
    }
    useEffect(() => {
        let dead = false
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && close()
        window.addEventListener("keydown", onKey)
        const md = typeof navigator !== "undefined" ? navigator.mediaDevices : undefined
        if (!md || !md.getUserMedia) setMsg("The camera isn't available here. You can choose a photo instead.")
        else
            md.getUserMedia({ video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 1280 } }, audio: false })
                .then(async (s) => {
                    if (dead) {
                        s.getTracks().forEach((t) => t.stop())
                        return
                    }
                    stream.current = s
                    const v = vid.current
                    if (v) {
                        v.srcObject = s
                        await v.play()
                        setReady(true)
                    }
                })
                .catch(() => setMsg("The camera is off or blocked. You can choose a photo instead."))
        return () => {
            dead = true
            stop()
            window.removeEventListener("keydown", onKey)
        }
    }, [])
    const take = () => {
        const v = vid.current
        if (!v || !v.videoWidth) return
        onTone(photoToTone(v, v.videoWidth, v.videoHeight, true))
        close()
    }
    const pick = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const f = e.target.files?.[0]
        e.target.value = ""
        if (!f) return
        try {
            const bmp = await createImageBitmap(f)
            onTone(photoToTone(bmp, bmp.width, bmp.height, false))
            bmp.close()
            close()
        } catch {
            setMsg("I couldn't read that file. Try another photo.")
        }
    }
    return createPortal(
        <div
            role="dialog"
            aria-modal="true"
            aria-label="Add your photo"
            onClick={close}
            style={{ position: "fixed", inset: 0, zIndex: 2147483000, background: "rgba(0,0,0,.72)", display: "grid", placeItems: "center", padding: 16 }}
        >
            <div
                className="ea-ftr"
                onClick={(e) => e.stopPropagation()}
                style={{ background: C.bg, color: C.text, borderRadius: 14, padding: 18, width: "min(420px, 100%)", boxSizing: "border-box", fontFamily: "Inter, system-ui, sans-serif", fontSize: 14, lineHeight: "20px" }}
            >
                <div style={{ fontWeight: 600 }}>Add your photo</div>
                <p style={{ margin: "6px 0 0", color: C.secondary, fontSize: 13, lineHeight: "18px" }}>
                    Add your photo and watch it turn into a dotted-ink portrait. Everything happens right here on your device. Your photo is never uploaded or stored. Line your face up inside the dashed oval.
                </p>
                <div style={{ position: "relative", aspectRatio: "5 / 4", overflow: "hidden", borderRadius: 10, background: "#000", margin: "14px 0 10px" }}>
                    <video ref={vid} playsInline muted style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 42%", transform: "scaleX(-1)", display: "block" }} />
                    <div
                        aria-hidden
                        style={{ position: "absolute", left: "50%", top: "46%", width: "38%", height: "70%", transform: "translate(-50%, -50%)", border: "2px dashed rgba(255,255,255,.75)", borderRadius: "50%", pointerEvents: "none" }}
                    />
                </div>
                <p role="status" style={{ margin: "0 0 10px", minHeight: 18, color: C.secondary, fontSize: 13, lineHeight: "18px" }}>
                    {msg}
                </p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <button className="ea-ftr-btn" onClick={take} disabled={!ready} style={{ opacity: ready ? 1 : 0.4 }}>
                        Take photo
                    </button>
                    <label className="ea-ftr-ghost" style={{ cursor: "pointer", display: "inline-block" }}>
                        Choose a photo
                        <input type="file" accept="image/*" hidden onChange={pick} />
                    </label>
                    <button className="ea-ftr-ghost" onClick={close}>
                        Cancel
                    </button>
                </div>
            </div>
        </div>,
        document.body
    )
}

const CSS = `
.ea-ftr button{font:inherit;cursor:pointer}
.ea-ftr .ea-ftr-link{background:none;border:0;padding:0;color:${C.secondary};text-decoration:underline;text-decoration-color:transparent;text-underline-offset:3px;transition:text-decoration-color .15s,color .15s}
.ea-ftr .ea-ftr-link:hover{color:${C.text};text-decoration-color:currentColor}
.ea-ftr .ea-ftr-btn{background:none;color:${C.text};border:1px solid ${C.text};border-radius:999px;padding:5px 13px;font-size:13px;line-height:18px;transition:background .15s,color .15s}
.ea-ftr .ea-ftr-btn:hover{background:${C.text};color:${C.bg}}
.ea-ftr .ea-ftr-ghost{background:none;color:${C.text};border:1px solid ${C.border};border-radius:999px;padding:5px 13px;font-size:13px;line-height:18px;transition:border-color .15s}
.ea-ftr .ea-ftr-ghost:hover{border-color:${C.text}}
.ea-ftr .ea-ftr-chip{display:inline-flex;align-items:center;gap:6px;background:none;color:${C.text};border:1px solid ${C.border};border-radius:999px;padding:4px 12px 4px 10px;font-size:13px;line-height:18px;transition:border-color .15s,background .15s}
.ea-ftr .ea-ftr-chip:hover{border-color:${C.text}}
.ea-ftr .ea-ftr-chip[aria-pressed="true"]{background:${C.surface};border-color:${C.text}}
.ea-ftr .ea-ftr-seg{display:inline-flex;border:1px solid ${C.border};border-radius:999px;padding:2px}
.ea-ftr .ea-ftr-seg button{background:none;border:0;border-radius:999px;padding:3px 10px;font-size:12px;line-height:18px;color:${C.secondary}}
.ea-ftr .ea-ftr-seg button[aria-pressed="true"]{background:${C.surface};color:${C.text}}
.ea-ftr button:focus-visible{outline:2px solid ${C.text};outline-offset:2px}
.ea-ftr .ea-ftr-body{transition:opacity .18s ease;display:grid}
.ea-ftr .ea-ftr-panel{grid-area:1/1;min-width:0;align-self:stretch}
.ea-ftr .ea-ftr-row{display:flex;align-items:stretch;gap:22px;flex-wrap:wrap;height:100%}
.ea-ftr .ea-ftr-stage{align-self:stretch;position:relative;flex:0 1 380px;width:380px;max-width:100%;min-height:300px;overflow:hidden;display:grid;place-items:center;border-radius:14px;background:radial-gradient(120% 90% at 50% 38%,${C.bg},${C.surface});box-shadow:inset 0 0 0 1px ${C.border}}
.ea-ftr .ea-ftr-side{align-self:center;display:flex;flex-direction:column;gap:12px;flex:1 1 220px;min-width:0}
.ea-ftr .ea-ftr-panel[data-active="false"]{visibility:hidden;pointer-events:none}
.ea-ftr .ea-ftr-input{font:inherit;font-size:13px;line-height:18px;color:${C.text};background:none;border:1px solid ${C.border};border-radius:999px;padding:5px 12px;width:180px;max-width:100%;outline:none;transition:border-color .15s}
.ea-ftr .ea-ftr-input:focus{border-color:${C.text}}
.ea-ftr .ea-ftr-input::placeholder{color:${C.secondary}}
.ea-ftr .ea-ftr-another{display:inline-flex;align-items:center;gap:6px;background:none;color:${C.secondary};border:1px solid ${C.border};border-radius:999px;padding:3px 10px 3px 8px;font-size:12px;line-height:18px;transition:color .15s,border-color .15s,background .15s,scale .12s ease-out}
.ea-ftr .ea-ftr-another:hover{color:${C.text};border-color:${C.text}}
.ea-ftr .ea-ftr-another:active{scale:.95;background:${C.surface}}
.ea-ftr-dark .ea-ftr-btn,.ea-ftr-dark .ea-ftr-ghost{color:#fff;border-color:rgba(255,255,255,.6)}
.ea-ftr-dark .ea-ftr-btn:hover{background:#fff;color:#111}
.ea-ftr .ea-ftr-quote{font-size:21px;line-height:30px;letter-spacing:-.01em;text-wrap:balance;margin:0;max-width:34ch}
@media (prefers-reduced-motion: reduce){.ea-ftr *{transition:none !important}}

.ea-ftr-swap{animation:ea-ftr-in 320ms cubic-bezier(.2,.65,.3,1)}
@keyframes ea-ftr-in{from{opacity:0;filter:blur(4px);translate:0 4px}to{opacity:1;filter:blur(0);translate:0 0}}
@media (prefers-reduced-motion:reduce){.ea-ftr-swap{animation:none}}
`

/**
 * For the road
 *
 * @framerIntrinsicWidth 700
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 */
export default function ForTheRoad(props: Props) {
    const { recipes = DEFAULT_RECIPES, notes = DEFAULT_NOTES, canvasPreview = "logo", style } = props
    const isStatic = RenderTarget.current() !== RenderTarget.preview
    const [pick, setPick] = useState<Pick>({ kind: canvasPreview, seed: 20260930, recipe: 0, note: 0 })
    const [ready, setReady] = useState(false)
    const [size, setSize] = useState<SizeKey>("desktop")
    const [dark, setDark] = useState(false)
    const rootRef = useRef<HTMLDivElement>(null)
    const previewRef = useRef<HTMLCanvasElement>(null)
    const noteRef = useRef<HTMLCanvasElement>(null)
    const recipeRef = useRef<HTMLCanvasElement>(null)
    const [ticketBusy, setTicketBusy] = useState(false)
    const [noteBusy, setNoteBusy] = useState(false)
    const cardRef = useRef<HTMLCanvasElement>(null)
    const sealRef = useRef<HTMLCanvasElement>(null)
    const [visits, setVisits] = useState<Visits>({ first: "2026-09-30T00:00:00.000Z", seen: { career: 2, about: 1 } })
    const [name, setName] = useState("")
    const [copied, setCopied] = useState(false)
    const [turns, setTurns] = useState(0)
    const [openedSeed, setOpenedSeed] = useState<number | null>(null)
    const [openReq, setOpenReq] = useState(0)
    // The portrait tone map lives in memory for this visit only. Never stored.
    const [photo, setPhoto] = useState<Float32Array | null>(null)
    const [camOpen, setCamOpen] = useState(false)
    const [caseOn, setCaseOn] = useState(false)
    const [caseTick, setCaseTick] = useState(0)
    const [wallBusy, setWallBusy] = useState(false)
    useEffect(() => {
        if (caseOn) loadCaseTex().then(() => setCaseTick((n) => n + 1))
    }, [caseOn])
    const [canCopyImage, setCanCopyImage] = useState(false)
    useEffect(() => {
        setCanCopyImage(typeof navigator !== "undefined" && "clipboard" in navigator && typeof (window as any).ClipboardItem !== "undefined")
    }, [])

    // Stamp each section as it's visited, and bring back the visitor's name.
    // The footer lives in the shared layout, which stays mounted while Framer
    // swaps pages client-side, so watch the address rather than trusting mount.
    useEffect(() => {
        if (isStatic) return
        let last = ""
        const check = () => {
            const p = pageKey()
            if (p === last) return
            last = p
            setVisits(recordVisit())
        }
        check()
        const id = window.setInterval(check, 700)
        window.addEventListener("popstate", check)
        // Section pages announce themselves (see VisitStamp.tsx).
        const onStamp = () => setVisits(readVisits())
        window.addEventListener("ea-visit", onStamp)
        try {
            setName(localStorage.getItem(NAME_KEY) || "")
        } catch {}
        return () => {
            window.clearInterval(id)
            window.removeEventListener("popstate", check)
            window.removeEventListener("ea-visit", onStamp)
        }
    }, [isStatic])

    useEffect(() => {
        const c = cardRef.current
        if (!c) return
        try {
            drawVisitorCard(c, { seed: pick.seed, name, visits, W: 480, seal: false, photo, caseOn })
            if (sealRef.current) drawSealLayer(sealRef.current, { seed: pick.seed, W: caseOn ? Math.round(480 * 0.86) : 480, portrait: !!photo })
        } catch {}
    }, [pick.seed, name, visits, photo, caseOn, caseTick])

    const recipeList = recipes.length ? recipes : DEFAULT_RECIPES
    const noteList = notes.length ? notes : DEFAULT_NOTES

    // Pick once per session; the canvas always shows the chosen preview.
    useEffect(() => {
        if (isStatic) {
            setPick((p) => ({ ...p, kind: canvasPreview }))
            setReady(true)
            return
        }
        let p = readPick()
        if (!p) {
            p = {
                kind: KINDS[Math.floor(Math.random() * KINDS.length)],
                seed: randomSeed(),
                recipe: Math.floor(Math.random() * recipeList.length),
                note: Math.floor(Math.random() * noteList.length),
            }
            savePick(p)
        }
        try {
            const o = sessionStorage.getItem("ea-ftr-open")
            if (o && Number(o) === p.seed) setOpenedSeed(p.seed)
        } catch {}
        setPick(p)
        setReady(true)
    }, [isStatic, canvasPreview])
    const sealed = isStatic || openedSeed !== pick.seed

    // Follow the site theme (toggle, system change).
    useEffect(() => {
        if (typeof window === "undefined") return
        const update = () => setDark(isDark(rootRef.current))
        update()
        const mq = window.matchMedia("(prefers-color-scheme: dark)")
        mq.addEventListener?.("change", update)
        window.addEventListener("ea-theme-change", update)
        const mo = new MutationObserver(update)
        mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class", "style"] })
        return () => {
            mq.removeEventListener?.("change", update)
            window.removeEventListener("ea-theme-change", update)
            mo.disconnect()
        }
    }, [])

    // A small preview of the wallpaper in the chosen size.
    useEffect(() => {
        const c = previewRef.current
        if (!c || pick.kind !== "logo") return
        let dead = false
        const draw = () => {
            try {
                const pw = size === "desktop" ? 760 : 300
                const full = wallpaper(pick.seed, dark, size, pw / SIZES[size].w)
                c.width = full.width
                c.height = full.height
                const ctx = c.getContext("2d")
                if (!ctx) return
                ctx.drawImage(full, 0, 0)
            } catch {}
        }
        draw()
        wallReady(pick.seed).then(() => !dead && draw())
        return () => {
            dead = true
        }
    }, [pick.seed, pick.kind, dark, size])

    // The note, on paper, in the same way.
    useEffect(() => {
        const c = noteRef.current
        if (!c || pick.kind !== "note") return
        let dead = false
        const text = noteList[pick.note % noteList.length]
        const draw = () => {
            try {
                const full = noteImage(pick.seed, dark, text, 560 / 1280)
                c.width = full.width
                c.height = full.height
                c.getContext("2d")?.drawImage(full, 0, 0)
            } catch {}
        }
        draw()
        noteReady(pick.seed).then(() => !dead && draw())
        return () => {
            dead = true
        }
    }, [pick.seed, pick.kind, pick.note, dark])

    // The recipe, on a ticket.
    useEffect(() => {
        const c = recipeRef.current
        const rec = recipeList[pick.recipe % recipeList.length]
        if (!c || pick.kind !== "recipe" || !rec) return
        let dead = false
        const draw = () => {
            try {
                const full = recipeTicket(pick.seed, dark, rec, 450 / 1280)
                c.width = full.width
                c.height = full.height
                c.getContext("2d")?.drawImage(full, 0, 0)
            } catch {}
        }
        draw()
        ticketReady(pick.seed).then(() => !dead && draw())
        return () => {
            dead = true
        }
    }, [pick.seed, pick.kind, pick.recipe, dark])

    const another = () => {
        const next: Pick = {
            kind: KINDS[(KINDS.indexOf(pick.kind) + 1) % KINDS.length],
            seed: randomSeed(),
            recipe: (pick.recipe + 1) % recipeList.length,
            note: (pick.note + 1) % noteList.length,
        }
        savePick(next)
        setPick(next)
    }

    const recipe = recipeList[pick.recipe % recipeList.length]
    const note = noteList[pick.note % noteList.length]

    return (
        <div
            ref={rootRef}
            className="ea-ftr"
            style={{
                ...style,
                boxSizing: "border-box",
                width: "100%",
                border: `1px solid ${C.border}`,
                borderRadius: 12,
                padding: "14px 16px 16px",
                fontFamily: "Inter, system-ui, sans-serif",
                fontSize: 14,
                lineHeight: "20px",
                color: C.text,
                display: "flex",
                flexDirection: "column",
                gap: 12,
            }}
        >
            <style dangerouslySetInnerHTML={{ __html: CSS }} />
            {camOpen && typeof document !== "undefined" && <PhotoDialog onTone={(t) => setPhoto(t)} onClose={() => setCamOpen(false)} />}
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12 }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 8, minWidth: 0 }}>
                    <span style={{ fontWeight: 500 }}>For the road</span>
                    <span style={{ color: C.secondary, fontSize: 13 }}>
                        <Scramble text={KIND_LABEL[pick.kind]} />
                    </span>
                </div>
                <button
                    className="ea-ftr-another"
                    onClick={() => {
                        playFlick()
                        setTurns((n) => n + 1)
                        another()
                    }}
                    aria-label="Offer something else"
                >
                    <Die turns={turns} />
                    another
                </button>
            </div>

            <div className="ea-ftr-body" style={{ opacity: ready ? 1 : 0 }} aria-live="polite">
                <Panel kind="card" active={pick.kind} seed={pick.seed}>
                    <div className="ea-ftr-row">
                        <Stage>
                        {(sw, sh) => (
                        <div style={{ width: PK_W, height: !sealed && caseOn ? Math.round(PK_W * caseRatio()) : PK_H, transform: `scale(${Math.max(0.5, Math.min((sh - 40) / (!sealed && caseOn ? Math.round(PK_W * caseRatio()) : PK_H), (sw - 40) / PK_W, 2.1)).toFixed(3)})`, transformOrigin: "50% 50%" }}>
                        <PackGate
                            seed={pick.seed}
                            sealed={sealed}
                            openSignal={pick.kind === "card" ? openReq : 0}
                            onOpen={() => {
                                setOpenedSeed(pick.seed)
                                try {
                                    sessionStorage.setItem("ea-ftr-open", String(pick.seed))
                                } catch {}
                            }}
                        >
                        <TiltCard
                            tier={photo ? "portrait" : tierFor(pick.seed)}
                            label={`Your visitor card, ${titleFor(visits)}. Open card.`}
                            draw={(c, W) => drawVisitorCard(c, { seed: pick.seed, name, visits, W, seal: false, photo, caseOn })}
                            drawSeal={(c, W) => drawSealLayer(c, { seed: pick.seed, W, portrait: !!photo })}
                            caseOn={caseOn}
                            actions={
                                <button
                                    className="ea-ftr-btn"
                                    onClick={() => {
                                        try {
                                            download(drawVisitorCard(document.createElement("canvas"), { seed: pick.seed, name, visits, W: 1080, backdrop: true, photo, caseOn, foil: photo ? "portrait" : tierFor(pick.seed) }), "visitor-card-early-attoh.png")
                                        } catch {}
                                    }}
                                >
                                    Take it home
                                </button>
                            }
                        >
                            <canvas ref={cardRef} width={480} height={662} style={{ width: 132, height: Math.round(132 * (caseOn ? caseRatio() : CARD_RATIO)), display: "block", borderRadius: caseOn ? 7 : 6 }} />
                            <canvas
                                ref={sealRef}
                                width={480}
                                height={662}
                                aria-hidden
                                style={{ position: "absolute", ...(caseOn ? { left: "7%", top: `${caseBox().t}%`, width: "86%", height: `${100 - caseBox().t - caseBox().b}%` } : { inset: 0, width: 132, height: 182 }), filter: "var(--ea-ovi)", transition: "filter 120ms linear" }}
                            />
                        </TiltCard>
                        </PackGate>
                        </div>
                        )}
                        </Stage>
                        <div className="ea-ftr-side">
                            <span style={{ color: C.secondary }}>
                                {sealed
                                    ? "Your card is sealed. Tear across the top to open it."
                                    : "Your card for this visit. It collects a stamp for each part of the site you see."}
                            </span>
                            <input
                                className="ea-ftr-input"
                                value={name}
                                maxLength={24}
                                placeholder="Your name"
                                aria-label="Name on your card"
                                onChange={(e) => {
                                    setName(e.target.value)
                                    try {
                                        localStorage.setItem(NAME_KEY, e.target.value)
                                    } catch {}
                                }}
                            />
                            {!sealed && (
                                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                                    <button className="ea-ftr-chip" onClick={() => setCamOpen(true)} title="Turn your photo into a dotted portrait, on this device only">
                                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
                                            <path d="M2 5.5h2.2l1-1.7h5.6l1 1.7H14V13H2z" strokeLinejoin="round" />
                                            <circle cx="8" cy="9" r="2.4" />
                                        </svg>
                                        {photo ? "Retake" : "Add photo"}
                                    </button>
                                    {photo && (
                                        <button className="ea-ftr-link" onClick={() => setPhoto(null)}>
                                            Remove
                                        </button>
                                    )}
                                    <button className="ea-ftr-chip" aria-pressed={caseOn} onClick={() => setCaseOn(!caseOn)}>
                                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
                                            <rect x="3" y="1.5" width="10" height="13" rx="1.6" />
                                            <path d="M3 5h10" />
                                        </svg>
                                        Case
                                    </button>
                                </div>
                            )}
                            {!sealed && (
                                <span style={{ color: C.secondary, fontSize: 12, lineHeight: "16px" }}>
                                    {photo ? "Portrait holo. Your photo stays on this device and is never stored." : "A photo makes it rarer. It stays on your device."}
                                </span>
                            )}
                            {sealed && !isStatic && (
                                <div>
                                    <button className="ea-ftr-btn" onClick={() => setOpenReq((n) => n + 1)}>
                                        Open it
                                    </button>
                                </div>
                            )}
                            <div style={{ display: sealed ? "none" : "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                                <button
                                    className="ea-ftr-btn"
                                    onClick={() => {
                                        try {
                                            const c = drawVisitorCard(document.createElement("canvas"), { seed: pick.seed, name, visits, W: 1080, backdrop: true, photo, caseOn, foil: photo ? "portrait" : tierFor(pick.seed) })
                                            download(c, "visitor-card-early-attoh.png")
                                        } catch {}
                                    }}
                                >
                                    Take it home
                                </button>
                                {canCopyImage && (
                                    <button
                                        className="ea-ftr-ghost"
                                        onClick={() => {
                                            const c = drawVisitorCard(document.createElement("canvas"), { seed: pick.seed, name, visits, W: 1080, backdrop: true, photo, caseOn, foil: photo ? "portrait" : tierFor(pick.seed) })
                                            c.toBlob(async (blob) => {
                                                if (!blob) return
                                                try {
                                                    await navigator.clipboard.write([new (window as any).ClipboardItem({ "image/png": blob })])
                                                    setCopied(true)
                                                    setTimeout(() => setCopied(false), 1600)
                                                } catch {}
                                            }, "image/png")
                                        }}
                                    >
                                        {copied ? "Copied" : "Copy"}
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </Panel>

                <Panel kind="logo" active={pick.kind} seed={pick.seed}>
                    <div className="ea-ftr-row">
                        <Stage>
                            {(sw, sh) => {
                                const aw = sw - 40
                                const ah = sh - 40
                                const cw = size === "desktop" ? Math.min(aw, ah * 1.6) : Math.min(aw, ah / 2.1667)
                                return (
                                    <canvas
                                        ref={previewRef}
                                        width={760}
                                        height={475}
                                        role="img"
                                        aria-label="This visit's wallpaper"
                                        style={{
                                            width: cw,
                                            height: size === "desktop" ? cw / 1.6 : cw * 2.1667,
                                            borderRadius: size === "desktop" ? 8 : 14,
                                            boxShadow: "0 10px 28px rgba(0,0,0,.28)",
                                        }}
                                    />
                                )
                            }}
                        </Stage>
                        <div className="ea-ftr-side">
                            <span style={{ color: C.secondary }}>Pins and stickers from Lagos and London, pinned to canvas. This one’s yours.</span>
                            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                                <div className="ea-ftr-seg" role="group" aria-label="Wallpaper size">
                                    {(Object.keys(SIZES) as SizeKey[]).map((k) => (
                                        <button key={k} aria-pressed={size === k} onClick={() => setSize(k)}>
                                            {SIZES[k].label}
                                        </button>
                                    ))}
                                </div>
                                <button
                                    className="ea-ftr-btn"
                                    disabled={wallBusy}
                                    onClick={() => {
                                        setWallBusy(true)
                                        wallReady(pick.seed).then(() => {
                                            try {
                                                download(wallpaper(pick.seed, dark, size), `for-the-road-${size}.jpg`, "image/jpeg")
                                            } catch {}
                                            setWallBusy(false)
                                        })
                                    }}
                                >
                                    {wallBusy ? "One moment" : "Take one home"}
                                </button>
                            </div>
                        </div>
                    </div>
                </Panel>

                <Panel kind="recipe" active={pick.kind} seed={pick.seed}>
                    {recipe && (
                        <div className="ea-ftr-row">
                            <Stage>
                                {(sw, sh) => {
                                    const ch = Math.min(sh - 40, (sw - 40) / 0.64)
                                    return (
                                        <canvas
                                            ref={recipeRef}
                                            width={450}
                                            height={703}
                                            role="img"
                                            aria-label="This recipe, printed on a ticket"
                                            style={{ width: ch * 0.64, height: ch, borderRadius: 8, boxShadow: "0 10px 28px rgba(0,0,0,.28)" }}
                                        />
                                    )
                                }}
                            </Stage>
                            <div className="ea-ftr-side" style={{ gap: 8 }}>
                                <div>
                                    <span style={{ fontWeight: 500 }}>{recipe.title}</span>
                                    {recipe.serves && <span style={{ color: C.secondary }}> · {recipe.serves}</span>}
                                </div>
                                <div style={{ color: C.secondary }}>{lines(recipe.ingredients).join(", ")}</div>
                                <ol style={{ margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 2 }}>
                                    {lines(recipe.steps).map((st, i) => (
                                        <li key={i}>{st}</li>
                                    ))}
                                </ol>
                                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 4 }}>
                                    <button
                                        className="ea-ftr-btn"
                                        disabled={ticketBusy}
                                        onClick={() => {
                                            setTicketBusy(true)
                                            ticketReady(pick.seed).then(() => {
                                                try {
                                                    download(recipeTicket(pick.seed, dark, recipe), `${slug(recipe.title)}.jpg`, "image/jpeg")
                                                } catch {}
                                                setTicketBusy(false)
                                            })
                                        }}
                                    >
                                        {ticketBusy ? "One moment" : "Take it home"}
                                    </button>
                                    <button className="ea-ftr-ghost" onClick={() => printRecipe(recipe)}>
                                        Print
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </Panel>

                <Panel kind="note" active={pick.kind} seed={pick.seed}>
                    <div className="ea-ftr-row">
                        <Stage>
                            {(sw, sh) => {
                                const ch = Math.min(sh - 40, (sw - 40) / 0.8)
                                return (
                                    <canvas
                                        ref={noteRef}
                                        width={560}
                                        height={700}
                                        role="img"
                                        aria-label="This note, written on paper and pinned to canvas"
                                        style={{ width: ch * 0.8, height: ch, borderRadius: 8, boxShadow: "0 10px 28px rgba(0,0,0,.28)" }}
                                    />
                                )
                            }}
                        </Stage>
                        <figure className="ea-ftr-side" style={{ margin: 0, gap: 16 }}>
                            <blockquote className="ea-ftr-quote" style={{ margin: 0 }}>
                                {note}
                            </blockquote>
                            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                                <button
                                    className="ea-ftr-btn"
                                    disabled={noteBusy}
                                    onClick={() => {
                                        setNoteBusy(true)
                                        noteReady(pick.seed).then(() => {
                                            try {
                                                download(noteImage(pick.seed, dark, note), "for-the-road-note.jpg", "image/jpeg")
                                            } catch {}
                                            setNoteBusy(false)
                                        })
                                    }}
                                >
                                    {noteBusy ? "One moment" : "Take it home"}
                                </button>
                                <button
                                    className="ea-ftr-ghost"
                                    onClick={() => {
                                        try {
                                            navigator.clipboard?.writeText(`${note}\n\nEarly Attoh, earlyattoh.com`)
                                            setCopied(true)
                                            setTimeout(() => setCopied(false), 1600)
                                        } catch {}
                                    }}
                                >
                                    {copied ? "Copied" : "Copy"}
                                </button>
                            </div>
                        </figure>
                    </div>
                </Panel>
            </div>
        </div>
    )
}

const DEFAULT_RECIPES: Recipe[] = [
    {
        title: "Puff-puff",
        serves: "Makes about 20",
        ingredients: "250g plain flour\n60g sugar\n7g instant yeast\na pinch of salt\na little nutmeg\n250ml warm water\noil, for frying",
        steps: "Mix the dry ingredients, then beat in the warm water until smooth and sticky.\nCover and leave somewhere warm for about an hour, until doubled and bubbly.\nHeat the oil over a medium heat. Carefully drop small rounds of batter into it.\nFry, turning as you go, until deep golden all over. Drain, then eat while they’re warm.",
    },
]

const DEFAULT_NOTES: string[] = [
    "There are very few problems I won’t first try to solve with food.",
    "I think people remember how a room felt more than what was in it.",
    "Some of the best nights start with ‘a few people are coming over.’",
    "I like things that feel a little lived-in. Rooms, records, websites, people.",
    "If you’ve been thinking about someone for a while, text them.",
    "Good things don’t always need a reason to exist.",
    "I’m trying to get better at making things before I feel completely ready.",
    "Leave a little room for things you didn’t plan.",
]

addPropertyControls(ForTheRoad, {
    canvasPreview: {
        type: ControlType.Enum,
        title: "Canvas preview",
        options: ["card", "logo", "recipe", "note"],
        optionTitles: ["Visitor card", "Wallpaper", "Recipe", "Note"],
        defaultValue: "logo",
        description: "Only affects the editor. Visitors get a random pick per session.",
    },
    recipes: {
        type: ControlType.Array,
        title: "Recipes",
        control: {
            type: ControlType.Object,
            controls: {
                title: { type: ControlType.String, title: "Title", defaultValue: "Recipe" },
                serves: { type: ControlType.String, title: "Serves", defaultValue: "" },
                ingredients: {
                    type: ControlType.String,
                    title: "Ingredients",
                    displayTextArea: true,
                    description: "One per line",
                    defaultValue: "",
                },
                steps: {
                    type: ControlType.String,
                    title: "Steps",
                    displayTextArea: true,
                    description: "One per line, 3 to 5",
                    defaultValue: "",
                },
            },
        },
        defaultValue: DEFAULT_RECIPES,
    },
    notes: {
        type: ControlType.Array,
        title: "Notes",
        control: { type: ControlType.String, displayTextArea: true },
        defaultValue: DEFAULT_NOTES,
    },
})
