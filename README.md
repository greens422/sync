# Sync

> **Live in sync with your body's energy.**
> An AI‑powered cycle companion that translates hormonal rhythms into gentle, personal, daily guidance — tuned to every center of the body, from the ground you stand on to the sky above.

---

## Company

Sync (brand mark: **SWM**) is an AI‑powered cycle‑sync platform for women who want more than tracking. Most period apps stop at symptoms and predictions. Sync translates menstrual cycle patterns into **personalized daily support** across food, movement, work, rest, and relationships — so each day meets you where you are.

We believe women should not have to work against their biology.
Women are not inconsistent. **They are cyclical.**

### What Sync does

- **Attune** — you log your cycle, symptoms, moods, and habits. Sync listens without judgment.
- **Align** — our AI weaves hormonal phases together with your personal patterns over time.
- **Unfold** — you receive soft, intelligent daily guidance shaped by where you are in your cycle.

### Why it matters

Women are left to figure out for themselves how cycle changes affect their energy, mood, food, focus, and relationships. Sync closes that gap — with a quiet, personal practice delivered daily, and a circle of support that can optionally include partners, family, or friends on your terms.

### Brand

- **Name:** Sync
- **Mark:** SWM (*Sync With Me*) — a serif wordmark with a meridian glyph (two dots separated by a vertical channel) that evokes two souls, one energy path.
- **Voice:** calm, personal, intelligent, gentle. Never clinical. Never loud.

---

## Design

The site is designed as a **chakra journey**. As you scroll from top to bottom, the entire viewport ascends through the seven energy centers — red at the root to violet at the crown. Colour is the primary storytelling device; every other element is restrained to let the light breathe.

### Concept

> The page is the spine. Scrolling is ascension.

Each section is assigned one chakra and owns that color as a full‑bleed ambient backdrop. Top and bottom of every section carry large, soft "plumes" of the *neighbor's* color, so the transitions flow like an ombre rather than meeting at hard edges. The effect is one continuous aura that brightens and shifts as you read down the page.

### Section ↔ chakra map


| #   | Section        | Chakra    | Sanskrit     | Keyword       | Hex       |
| --- | -------------- | --------- | ------------ | ------------- | --------- |
| I   | Hero           | Root      | Muladhara    | Grounding     | `#ff5a7a` |
| II  | Features       | Sacral    | Svadhisthana | Creativity    | `#ff9a5a` |
| III | How it works   | Solar     | Manipura     | Power         | `#f4cf5c` |
| IV  | Mission        | Heart     | Anahata      | Compassion    | `#6fd6a7` |
| V   | Cycle phases   | Throat    | Vishuddha    | Expression    | `#5ec1ef` |
| VI  | Seven centers  | Third eye | Ajna         | Intuition     | `#8c82ff` |
| VII | Waitlist / CTA | Crown     | Sahasrara    | Consciousness | `#c98cea` |


### Visual principles

- **Quiet, not childish.** No rainbow explosions. One chakra color dominates at a time.
- **Gentle typography.** `Inter` at weight 300 for body; `Instrument Serif` italic for flourish words ("sync", "energy", "cyclical", "Into guidance.", "yourself"). Tight tracking, generous line height.
- **Dark base (`#07060d`).** The chakra colors read as *light* glowing through a deep night, not paint on white.
- **Sacred‑geometry cues, not icons of wellness.** The hero aura renders a slowly rotating Flower of Life behind the energy column, with seven glowing beads threaded along a luminous spine.
- **No emojis.** Thin stroke‑1.2 SVG line icons only.
- **Film grain.** A near‑invisible SVG noise layer (`body::after`) keeps the gradients analog and living, not plastic.
- **Zoomed canvas.** The document is rendered at `zoom: 0.8` so more of the chakra ascent is visible in a single scroll view.

### Layered backdrop system

Each `<section>` carries three CSS custom properties — `--chakra`, `--prev-chakra`, `--next-chakra` — and composes its backdrop from four layers:

1. **Dominant ambient** (`.section-bg::before`) — a 150%×120% radial ellipse of `--chakra` at center, stepping down through five color stops so the color stays present all the way to the section edges.
2. **Drifting orbs** (`.section-bg::after`) — two off‑center secondary radials, heavily blurred, gently animating via `drift` over 22s to avoid a static wash.
3. **Top plume** (`.section-seam-top`) — a 55%‑height radial at the top of the section using `--prev-chakra`, so the previous section's color bleeds *down into* this one.
4. **Bottom plume** (`.section-seam-bottom`) — mirrored: `--next-chakra` radiates up from the bottom edge.

The net effect: every boundary shows both colors mixing simultaneously over hundreds of pixels, and a continuous spectral flow emerges when you scroll.

### Motion

- Everything breathes or drifts slowly — `6–22s` durations, `ease-in-out` timing.
- The aura orb in the hero: 5 nested breathing rings (staggered 0.4s), two counter‑rotating Flower‑of‑Life layers (60s and 80s), a vertical chakra column threading through, and 7 shimmering beads.
- No bounce, no elastic, no hover wiggles. Transitions feel like a candle flame, not a UI.

### Navigation

- **Top nav** — tall (py‑8), SWM mark at `w-24`, minimal links ("Features", "How it works", "Mission", "Early access"). Blurs in on scroll.
- **Right‑rail chakra navigator** (desktop) — 7 dots stacked vertically, one per chakra. The dot for the active section expands and glows in its own color; hovering reveals the chakra's name. Scrolling the page is literally visualized as ascending the spine.

### Typography stack

```text
Headlines:   Inter 300 / 400, -0.02em tracking
Flourish:    Instrument Serif italic (display class)
Body:        Inter 300
Eyebrow:     11px, uppercase, 0.32em tracking (eyebrow class)
```

### Color tokens (CSS custom properties)

```css
--background: #07060d;
--foreground: #f5f0ff;

--c-root:       #ff5a7a;   /* Muladhara */
--c-sacral:     #ff9a5a;   /* Svadhisthana */
--c-solar:      #f4cf5c;   /* Manipura */
--c-heart:      #6fd6a7;   /* Anahata */
--c-throat:     #5ec1ef;   /* Vishuddha */
--c-third-eye:  #8c82ff;   /* Ajna */
--c-crown:      #c98cea;   /* Sahasrara */
```

Per‑section consumers never hard‑code a chakra color — they reference `var(--chakra)`, so accent elements (buttons, dots, icon rings, gradient text, hairlines) automatically change color with the section they live in.

---

## Tech stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript, React 19
- **Styling:** Tailwind CSS v4 + custom CSS custom‑property system in `src/app/globals.css`
- **Fonts:** `next/font/google` — Inter (sans) + Instrument Serif (display italic)
- **Assets:** Logo is an inline React SVG component (`SwmLogo`) using `currentColor`, so it inherits text color. The same file is exposed via `public/swm-logo.svg` and `src/app/icon.svg` (favicon).

---

## Project structure

```
src/
  app/
    layout.tsx       # root layout, font wiring, metadata
    page.tsx         # all sections + inline SwmLogo + chakra config
    globals.css      # design tokens, section backdrop system, animations
    icon.svg         # browser favicon (white SWM mark)
public/
  swm-logo.svg       # shareable logo
```

Everything the designer or developer needs to touch the visual identity lives in two files: `page.tsx` (structure) and `globals.css` (system).

---

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

- `npm run dev` — Next.js dev server with Turbopack
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — ESLint

---

## Design tenets (quick reference)

1. One chakra at a time, bleeding into the next — never all at once.
2. Gentle, not childish. If it feels like a toy, it's wrong.
3. Serif italic carries emotion; sans carries information.
4. Color is narrative. Motion is breath. Space is respect.
5. Obviously about energy and alignment — without ever saying "wellness."

---

© 2026 Sync