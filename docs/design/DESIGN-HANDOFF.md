# DESIGN-HANDOFF — Joyslip, Direction A "Sunday Card" (YT-4 Phase 2)

The working title was Your Turn.

Date: Dec 5, 2026. Status: final for MVP screens. Aligned to PRD v0.2 DRAFT (`product/PRD.md`) and `mvp-scope.md` (skill-first: portable core, skill, Telegram reference bot; hosted web is later, US-H1 to US-H5).
Read with: `style-spec.md` (tokens, components), `critique.md`, `ASSETS-LICENSE.md`.
**Asset licence (5 Dec 2026, 08:55 ET, via Chief of Staff):** image assets in this folder are Apache-2.0, copyright Circuit Studio AI Inc., same as the code. See `ASSETS-LICENSE.md`. Older bullets below that treat the asset licence as open are superseded by that decision.


## 1. What this is, in scope terms
The **card is the product**; the surface is secondary. One message object renders three ways:

| Surface | MVP? | Frames |
|---|---|---|
| Telegram reference bot (inline buttons) | yes | `screens/c01–c03.png` |
| Plain text / SMS-style (numbered replies) | yes (the PRD `plain_text` fallback) | `screens/c04.png` |
| Hosted web (PWA, no account) | later (US-H1…H5), designed now so the card never changes | `screens/s01–s23.png` |

Do not build web screens before the skill and bot work (mvp-scope). The web frames define the target and keep copy identical.

## 2. Screen inventory
Contact sheets: `screens/sheet-1-onboarding-and-card.png`, `sheet-2-checkin-shelf-settings-states.png`, `sheet-3-channels.png`. Frames are 390×800 at 2×.

| ID | Screen | Flow | PRD |
|---|---|---|---|
| s01 | Landing (hero art, one CTA) | Onboarding | US-H1 |
| s02 | Q1 hobby tiles (pick a few, skippable) | Onboarding | US-H1, §7.5 |
| s03 | Q2 breather and minutes | Onboarding | US-H1 |
| s04 | Q3 who's around (solo / with kids, age bands) and budget → "Deal me a card" | Onboarding | US-H1 |
| s05 | **Sunday Card** home, 3 equal actions | Card | US-C2, US-H2 |
| s06 | Card details sheet ("How to start": kit, first session, just-10-minutes) | Card | §5.1 |
| s07 | "I'm in" → slot and reminder sheet, ICS | Card | §5.1 |
| s08 | Swap limit reached (4th swap) | Card | `swap_limit`, US-C2 |
| s09 | Q4 nudges opt-in (after the first card) | Onboarding | consent §8.5 |
| s10 | Connect Telegram, one-time code | Onboarding | §8 |
| s11 | Check-in (3 equal answers) | Check-in | §5.2, US-H3 |
| s12–s14 | Replies: Loved it / It was fine / Didn't happen (rest week) | Check-in | §5.2 |
| s15 | Shelf with filled, rest (dashed) and this-week stamps | Progress | US-C5, US-H3 |
| s16 | Shelf empty | Empty | |
| s17 | You (settings home) | Settings | US-H4 |
| s18 | Nudges and reminders | Settings | §8.5 |
| s19 | What I remember (list, add, delete, undo, demo banner) | Settings, memory | §11, US-H4/H5 |
| s20 | Delete everything confirm | Settings | §11 |
| s21 | Paused | Empty | US-H4 |
| s22 | Between cards | Empty | |
| s23 | Offline | Empty | PWA |
| c01 | Telegram: consent, hobby picks | Channel | §8.4 |
| c02 | Telegram: card + 3 buttons, slot booked | Channel | §8.4 |
| c03 | Telegram: check-in, rest reply | Channel | §8.4 |
| c04 | Plain text: card, check-in, rest reply | Channel | §8.4 |

Not designed (not in this MVP scope): partner sharing, chat free-form screen, marketplace/listings, accounts and payments, push promos, streak UI, night mode.
Page title / meta: "Joyslip", description "One small hobby try a week, fitted to your time."

## 3. Component specs
See `style-spec.md` §4 (states) and §5 (Tailwind 4 `@theme`). Implementation notes that matter most:
- **Card actions** `I'm in` / `Swap it` / `Not this week`: identical size (full width, 52px high), identical type weight; colour is the only emphasis. Never smaller, greyed or underlined (PRD tone rules). Gestures (US-H2): swipe right = I'm in, swipe left = Swap, tap always works; reduced motion uses cross-fade. "Not this week" tucks the card back with one margin note.
- **Sunday Card text budget:** title ≤40 chars, why ≤1 sentence, total channel text ≤600 chars, markdown-free.
- **Stamps:** filled = tried, dashed + "rest" = rest week, dashed ink outline + "this week". No totals, no weekday grid, no counts of rests.
- **Sheets:** focus trap, Esc/back closes, scroll lock on body. **Toasts:** `role=status`, Undo for any memory deletion.
- **Memory note:** plain text, 280 chars, listable and deletable at any time; saved only when the user explicitly saves.

## 4. Copy deck (final strings; all pass the §10.3 tone list)
Margin notes (Caveat): "hi, you're welcome here." · "3 steps, then your card." · "3 picked. that's plenty." · "your turn ↓" · "small is plenty. rest is welcome too." · "nice. one small thing." · "that was the last swap for this card." · "last bit, and it's optional." · "almost there." · "a quick one." · "yay." · "fine is fine." · "totally fine. weeks are weeks." · "rest is part of it."

| Where | Text |
|---|---|
| Landing H1 / sub | One small, joyful thing to try this week. / One small hobby try a week, fitted to your time. Skip any week. Nothing to make up. |
| Landing CTA / foot | Find my first try / Free and open source. No account to start. |
| Q1 | What sounds even a little fun? / Tap a few. I'll deal you one small card a week. Change your mind anytime. · Skip for now |
| Q2 | When do you usually get a breather? (Early mornings, Nap time, After bedtime, Weekends, It changes) / How long, roughly? (20, 45, 90 min) / Rough is fine. I'll fit the card to it. |
| Q3 | Who's around, and what's the budget? (Just me / Me and the kids) · Kids' ages (age bands only, never names or photos): 0–1, 2–3, 4–5, 6–8 · Budget: $0, A little, Flexible · CTA: Deal me a card |
| Card chrome | Week of {date} · chips: {n} min, {cost}, Kids welcome · Suggested: {day time} · change · How to start › |
| Card buttons | I'm in · Swap it · Not this week |
| Details sheet | How to start / You'll need / First session / Just 10 minutes / Got it |
| Slot sheet | Booked: {slot} / Remind me 30 minutes before (One reminder, then quiet.) / Done · Add to calendar (.ics) |
| Swap limit | that was the last swap for this card. Want to keep this one, or rest this week? Either is a fine answer. · Keep this card · Not this week |
| Nudges | Want a nudge? A card on Sunday, a reminder before your slot, a check-in after. Then quiet. · Yes, send me a weekly card · Not now · I only message after you say yes. You can stop any time. |
| Telegram connect | Connect Telegram / Send this code to the bot in the next 15 minutes. It works once. / Tapping Open Telegram records your yes to messages. Say /stop in the chat to end them any time. |
| Check-in | How did the {hobby} go? · Loved it · It was fine · Didn't happen · Any answer is a good answer. You can skip this too. |
| After Loved it | Want more of this, or something different next week? · More of this · Something new · I'll remember: {note}. Undo · Edit |
| After It was fine | Keep it on the list? · Keep it · Something new |
| After Didn't happen | Totally fine. Weeks are weeks. Nothing to make up. I'll mark this one as a rest week. Same card next week, or a fresh one? · Same card · Fresh card · Pause |
| Shelf | Your shelf / Small tries, and rests in between. / A rest week gets a stamp too. Nothing here to catch up on. |
| Shelf empty | Your shelf is waiting. / Your first stamp lands after your first try. Rest weeks get a stamp too. · See this week's card |
| Settings | You · Nickname (Optional) · Nudges and reminders · What I remember · Pause (1, 2 or 4 weeks) · Export my data · Delete everything · "Joyslip gives no medical, therapy or developmental advice." |
| Memory | What I remember / Short notes in a plain file you can read, edit and delete. / Demo: please do not enter personal details. · Add a note… · Saved: "{note}" Undo |
| Delete | Delete everything? / This removes your profile, cards, shelf and notes from this app. It can't be undone. Export first if you'd like a copy. · Export first · Delete everything · Cancel |
| Paused | Paused. I'll be here. / No cards, no reminders. Come back whenever you like. · Resume · Export my data |
| Between cards | Nothing due right now. / Your next card arrives Sunday at 6:00 pm. |
| Offline | You're offline. / Your shelf is saved on this phone. Reconnect for a new card. · Try again |

Final copy must live in `content/copy/en.yaml` and pass the PRD tone test; this deck is the source for those keys.

## 5. Channel rendering rules
One message object: `kind`, `text`, `plain_text`, `buttons[≤3]`, `card_id`.
1. **Telegram:** text is plain (no markdown), ≤600 chars; optional card image (family art, 320×180, ≤2 per message); inline keyboard with **≤3 buttons, each label ≤20 chars**, one row (or one per row if labels are long). Button ids as PRD §8.4. Remove the keyboard after a tap and echo the choice. `/stop`, `/pause`, `/forget` always work. Selected hobby buttons may show "✓" in the label while still ≤20 chars.
2. **Plain text / SMS:** same text, then `Reply 1 for A, 2 for B, 3 for C` in button order, ≤320 chars total for the card (current sample: 265). No emoji needed, no links except the ICS if wanted. Unrecognised replies get one gentle "Reply 1, 2 or 3" and nothing more.
3. **WhatsApp (later):** 3 quick-reply buttons ≤20 chars inside the 24h window; outside it, the plain text. Not in MVP.
4. **In-app:** card as designed (s05); the same copy strings.
5. **Cadence (all channels):** card on card day (default Sunday 18:00), reminder 30 min before the slot, check-in 2 h after the slot (or Thursday 19:00), at most one follow-up after 24 h, max 4 messages a period, quiet hours 21:00–08:00 (messages wait). No message after pause or `/stop`.
6. **Tone:** none of: missed, failed, streak, behind, lazy, you should, you must, in a row, again?, "only X of Y". No count of skipped weeks anywhere. No red. No exclamation stacks.
7. **Accessibility in chat:** all meaning in text (not emoji-only), labels are verbs or short phrases, buttons are never the only way to answer (numbers and words work).

Sample renderings: `screens/c02.png` (Telegram) and `screens/c04.png` (plain text). Exact plain-text samples:
```
Joyslip · Sunday card
A pocket-sized sketch walk
45 min · $0 · kids welcome
You said sketching sounds fun, and this takes about 20 minutes.
Kit: a pen, any small notebook, comfy shoes.
Suggested: Sun 2:00 pm.
Reply 1 for I'm in, 2 for Swap it, 3 for Not this week
```
```
How did the sketch walk go?
Reply 1 for Loved it, 2 for It was fine, 3 for Didn't happen
```

## 6. Asset list
All paths under `docs/design/assets/` (relative to the repo root). Provenance in `ASSETS-LICENSE.md`.

| Use | File | Notes |
|---|---|---|
| Landing hero | `hero-sunday-card-table.png` | 1024×688, crop right side for mobile |
| Onboarding 1–3 | `onboarding-1-breather.png`, `-2-who-and-budget.png`, `-3-nudges.png` | 1168×880, show as banner crops (s03 to s09) |
| Empty states | `empty-1-shelf.png`, `empty-2-paused.png`, `empty-3-between-cards.png` | 1168×880 |
| Card / tile art | `family-art/{make,move,outdoors,music,brain,calm,social,play}.svg` | original vector, 320×180 viewBox, use as card header or tile art, with alt text from the hobby title |
Export tips: ship WebP (quality ~82) beside the originals; use `alt=""` for decorative art and a meaningful alt when it conveys a state ("An empty shelf with three outlined stamp circles."). Not made, not needed for MVP: app icon, OG image (compose from the hero + wordmark in Fraunces).
Spend: 5.55 of 8.75 credits (see ASSETS-LICENSE.md).

## 7. PRD conflicts and edits requested (do not edit the PRD from design)
1. **Licence open (A3: MIT/AGPL) vs "Apache-2.0".** Pick one; art licence needs its own line (ASSETS-LICENSE.md §4).
2. **Landing "No streaks"** names the banned word. Use "Skip any week. Nothing to make up." (used here).
3. **PRD §5/§10 anchors "It doesn't count against you", "Not this week — that's allowed"** (line 489): the label exceeds 20 chars and "allowed" implies permission. Use the label **Not this week**; remove "allowed" (and "count") from anchors.
4. **Plain-text wording:** PRD ends "2 for Swap" but the button label is "Swap it". Pick one; this design uses "Swap it" in both.
5. **First-run CTA "Deal me a card"** appears before any card exists on Q3. Fine as a label; keep it in `en.yaml` as a single string.
6. **Cadence:** PRD summary line understates the 4-message cadence documented in §8.5; keep §8.5 as the single source.
7. **Palette in §10.2** is pine/clay-based; replace with the kiln-led tokens in `style-spec.md` (clay fails text contrast).
8. **Fonts:** v1 uses `next/font/google`; PRD PR-8 requires self-hosting. Use `next/font/local`.
9. **Nestling overlap:** v1 repo is "all rights reserved" and "Toronto parents"; confirm no Nestling assets, fonts or copy carry over.
10. **Pause durations:** US-H4 says 1, 2 or 4 weeks; §8 skill/bot commands only say `/pause`. Align the bot (`/pause 1|2|4`).

## 8. Open questions
1. Telegram onboarding uses up to 8 hobby buttons (c01), over the PRD's 3-button cap meant for card actions. Is that cap strict for onboarding too? Fallback: ask for hobbies in text and parse.
2. Do we show the second-adult/partner case at all in MVP? Designed solo-first with "Me and the kids"; partner sharing is not designed.
3. Age bands 0–1…6–8: right set? Should "no kids" be a separate answer from "Just me"?
4. Is a nickname worth keeping (US-H4) given the no-personal-data posture?
5. Should the swipe gesture ship in web v0.2 or is tap-only fine for the first release?
6. Asset licence: **DECIDED (5 Dec 2026, 08:55 ET).** Apache-2.0, copyright Circuit Studio AI Inc. The residual Higgsfield §5.2(iv) training-use tension is recorded in `ASSETS-LICENSE.md`; it is not an open licence question.
7. Card day default: Sunday 18:00 is a guess; confirm with PRD research.
8. Should the card art be AI-free forever (family-art SVGs) and the Higgsfield images limited to the landing, onboarding and empty states? Recommended yes.

## 9. Acceptance criteria
Visual and a11y
- [ ] Tokens match `style-spec.md`; no text on clay; no red anywhere.
- [ ] All text pairs ≥4.5:1, UI outlines/rings ≥3:1; verified with axe at 390 px and 200% text zoom.
- [ ] Every interactive target ≥44×44 px; focus ring visible on every control, including kiln fills.
- [ ] Layout works at 320 and 390 px; no horizontal scroll; honours `prefers-reduced-motion`.
- [ ] Meaning not by colour alone (selected, rest, toggle).
- [ ] Hard shadows and 2px ink outlines on cards, buttons, chips, tiles, stamps.
Behaviour
- [ ] The three card actions are identical in size and weight on web, and identical in size in Telegram.
- [ ] Card message ≤600 chars, ≤3 buttons, each label ≤20 chars; plain-text version ends with the numbered reply line in button order.
- [ ] Check-in answers have equal visual weight; "Didn't happen" yields the rest-week reply with Same card / Fresh card / Pause.
- [ ] Shelf shows filled, dashed-rest and this-week stamps, no streak field, no totals of rest or failure.
- [ ] Swap #4 shows the swap-limit screen offering Keep / Not this week.
- [ ] Settings: card day/time, reminder toggle, quiet hours (21:00–08:00 default), pause 1/2/4, memory list with add/delete/undo, export, delete everything with confirm.
- [ ] Memory notes are listable and deletable; deletion shows Undo.
- [ ] Cadence: ≤4 messages a period; one follow-up after an ignored card, then silence.
- [ ] Every string comes from `content/copy/en.yaml` and passes the tone test (no banned words, no skipped-week counts).
- [ ] Fonts self-hosted; Lighthouse accessibility ≥95.
- [ ] No third-party tracker, no CDN fonts; assets match `ASSETS-LICENSE.md`.
