# Joyslip — Style spec (Direction A "Sunday Card", final)

Status: Phase 2 final · supersedes the palette and copy in `directions.md` (pine/clay, "allowed", counts).
Rendered reference: `screens/*.png`; source tokens/CSS: `screens/src/yt.css`.

**Look in one line:** a warm paper table, one hand-drawn-feeling card, ink outlines and hard offset shadows. Flat colour fills. No gradients, no soft shadows, no red for anything.
**Not Nestling:** Nestling is soft paper-cut gouache, forest + amber, DM Sans/Newsreader, no outlines. Yours is kiln-red led, outlined, hard-shadowed, Fraunces/Figtree. See `screens/nestling-distinctness.png`.

## 1. Colour tokens and contrast (WCAG 2.2, computed)

| Token | Hex | Role |
|---|---|---|
| `paper` | #F6EFE2 | page background |
| `card` | #FFFBF3 | card, sheet, input surface |
| `ink` | #2A2420 | text, 2px outlines, hard shadows |
| `muted` | #6B5E54 | secondary text (paper/card only) |
| `kiln` | #A8432D | primary button fill, links, Caveat notes |
| `kiln-deep` | #8C3622 | pressed primary |
| `pine` | #2E5E4E | secondary accent, selected tile, "suggested" lines |
| `marigold` | #E9B44C | selected chip/segment, stamps, art (fill only) |
| `sage` | #BFD3B6 | art fill, stamp |
| `blush` | #F2C9B8 | art fill, stamp |
| `sand` | #E4D8C3 | quiet chip/fill |
| `note-bg` | #FFF1DC | gentle callout |
| `focus` | #245D8C | focus ring (always with a 2px paper gap) |
| `clay` #C8553D | **art only, never behind text** (fails: ink 3.52, card 4.22) |

Approved text pairings:

| Pair | Ratio | Verdict |
|---|---|---|
| ink on paper / card | 13.39 / 14.83 | AAA |
| muted on paper / card | 5.47 / 6.07 | AA |
| kiln on paper / card / note-bg | 5.24 / 5.80 / 5.38 | AA (text and links) |
| card on kiln (primary button) | 5.80 | AA |
| card on kiln-deep (pressed) | 7.63 | AAA |
| card on pine | 7.20 | AAA |
| pine on paper / card / note-bg | 6.50 / 7.20 / 6.67 | AA |
| ink on marigold / sage / blush / sand | 8.09 / 9.63 / 10.08 / 10.87 | AAA |
| card on ink (destructive button, toast) | 14.83 | AAA |
| focus on paper / card | 6.08 / 6.74 | passes 3:1 non-text |

Banned pairings: muted on sand (4.44, fails AA small text), ink on kiln (2.56), any text on clay, marigold/sage as text or as the only boundary (1.65 / 1.39 against paper). **Every fill carries a 2px ink outline**, which is what makes sage/marigold shapes perceivable (WCAG 1.4.11).
Meaning is never colour-only: selected = tick badge + fill, rest week = dashed outline + the word "rest", toggles show on/off position.
No red token exists on purpose (PRD tone rule). Destructive = ink fill.

## 2. Type

| Role | Font | Size / line | Weight |
|---|---|---|---|
| Display / H1 | Fraunces (SOFT 50) | 30 / 1.1 (landing 34) | 600 |
| H2 (card title) | Fraunces | 24 / 1.12 | 600 |
| H3 | Fraunces | 18 / 1.2 | 600 |
| Body | Figtree | 15 / 1.4 | 400–500 |
| Small / meta | Figtree | 13–14 / 1.4 | 500–700 |
| Button | Figtree | 16 | 700 |
| Margin note | Caveat | 22–24 / 1.05 | 500 |

**Caveat rules:** decorative margin notes only, in `kiln` on paper/card/note-bg (5.2+). Maximum one per screen, at most ~6 words, lowercase, never the only place information lives, never inside buttons or forms, never for numbers/times. Use `aria-hidden` only if the line repeats on-screen text; otherwise leave readable. Reduced to 22px minimum.
Body never below 15px except meta (13px, large-tap-target neighbours). Support 200% text zoom; layouts stack, no fixed heights on text containers.
**Fonts must be self-hosted** (PRD PR-8): ship Fraunces (variable), Figtree, Caveat (OFL) via `next/font/local`. No Google CDN at runtime.

## 3. Spacing, radius, shadow, motion

- Spacing scale (px): 4, 8, 12, 16, 22 (screen gutter), 28, 40. Stack gap 12 (buttons 10 when stacked three).
- Radius: sm 12, md 18, lg 26 (cards, sheets top), pill 999 (chips), buttons 16.
- Outline: 2px `ink` on every card, button, chip, tile, input, stamp.
- Shadows (hard, zero blur): card `6px 6px 0 ink`, button `3px 3px 0 ink`, small `2px 2px 0 ink`. On press: translate(3px,3px) and shadow 0 (a "press into the table" feel).
- Touch targets: min 44×44 for chips/segments/ghost links, 52 high for primary buttons.
- Motion (all gated by `prefers-reduced-motion: no-preference`; reduced = instant, opacity only):
  - card deal-in: translateY(14px) rotate(-1.5deg) → 0, 280ms `cubic-bezier(.2,.8,.2,1)`.
  - button press: 90ms.
  - sheet: translateY(100%) → 0, 240ms ease-out; scrim fades 160ms.
  - stamp land on shelf: scale 1.15 → 1 over 200ms, once.
  - No looping animation, no confetti, no countdowns.

## 4. Components and states

| Component | States | Notes |
|---|---|---|
| Button primary / secondary / destructive / ghost | default, pressed, focus-visible, disabled (opacity .45 plus no shadow) | the three card actions use identical size and weight (PRD US-H3); primary is allowed only to colour the single "yes" action |
| Chip (`.chip`) | default, selected (marigold + tick), focus | ≥44 high; meta chips `.s` are non-interactive |
| Segmented control | 2–3 options, selected marigold | for minutes, budget, solo/with kids |
| Hobby tile | default, selected (tick badge), focus | art-led; 2-col grid |
| Sunday Card | loaded, details open, slot booked, swap-limit, loading (skeleton: sand blocks, no shimmer) | ≤600-char text budget, art, 3 chips, title, one-sentence why, suggested slot |
| Bottom sheet | closed, open | details, slot pick, delete confirm; focus trap, Esc closes |
| List row (`.li`) | default, with toggle, with chevron | whole row is the target |
| Toggle | on (pine), off (sand) | position + `aria-checked`, not colour only |
| Stamp (shelf) | done (filled), rest (dashed, word "rest"), this week (dashed ink outline) | no totals, no counts of rests, no calendars |
| Memory note | default, editing, deleted-with-undo toast | 280-char cap, plain-text |
| Toast | info (ink bg, card text) with Undo | 6s, pausable, `role=status` |
| Banner | demo notice, note-bg | persistent on hosted demo |
| Tab bar | This week / Shelf / You, selected = kiln + icon fill | 3 tabs max |
| Empty / pause / offline panel | illustration + 1 line + ≤1 action | art from `assets/` |
| Chat bubble (reference bot, channel preview only) | bot, me | illustrative, not styled by brand |

Focus: 3px `focus` ring with a 2px `paper` offset gap around every interactive element (also on kiln fills).

## 5. Mapping to Tailwind 4 (Next.js 15 shell, CSS-first config)

```css
/* app/globals.css */
@import "tailwindcss";
@theme {
  --color-paper:#F6EFE2; --color-card:#FFFBF3; --color-ink:#2A2420; --color-muted:#6B5E54;
  --color-kiln:#A8432D; --color-kiln-deep:#8C3622; --color-pine:#2E5E4E;
  --color-marigold:#E9B44C; --color-sage:#BFD3B6; --color-blush:#F2C9B8; --color-sand:#E4D8C3;
  --color-note:#FFF1DC; --color-focus:#245D8C; --color-clay:#C8553D;
  --font-display:var(--font-fraunces), ui-serif, Georgia, serif;
  --font-sans:var(--font-figtree), ui-sans-serif, system-ui, sans-serif;
  --font-hand:var(--font-caveat), cursive;
  --radius-sm:12px; --radius-md:18px; --radius-lg:26px;
  --shadow-card:6px 6px 0 var(--color-ink);
  --shadow-btn:3px 3px 0 var(--color-ink);
  --shadow-sm:2px 2px 0 var(--color-ink);
  --ease-deal:cubic-bezier(.2,.8,.2,1);
}
```
Utilities that fall out: `bg-paper text-ink`, `bg-kiln text-card`, `shadow-card`, `rounded-lg`, `font-display`, `font-hand`. Add `@utility outline-ink { border:2px solid var(--color-ink) }`, and a custom `focus-ring` utility (3px focus + 2px paper offset). Do **not** expose `clay` to text utilities (lint rule or a comment in the theme). Replace the v1 `next/font/google` usage with `next/font/local` (PR-8). `dark:` mode is out of scope for MVP; `Small Hours` night mode is a v0.2 idea only.

## 6. Illustration rules (for any new asset)
Flat fills only; uniform ~3px ink outline; solid ink shadow offset down-right, zero blur; palette limited to the tokens above; no text, no logos, no real people or faces; people appear as abstract pebble figures at most. Eight family art SVGs in `assets/family-art/` are the card/tile art and are original vector work (no AI).
