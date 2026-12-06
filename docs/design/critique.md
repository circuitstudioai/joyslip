# Direction A critique and fixes (before finalising)

Checked against: WCAG 2.2 contrast, Caveat use, distinctness from Nestling, PRD no-guilt tone, solo vs two-parent.

| # | Finding | Fix applied |
|---|---|---|
| 1 | **Palette too close to Nestling** (Phase 1 pine-led + warm paper reads as sibling brand) | Kiln-red `#A8432D` is now the primary; pine is secondary. Ink outlines and hard offset shadows everywhere (Nestling has neither). Fraunces/Figtree instead of Newsreader/DM Sans. Side-by-side: `screens/nestling-distinctness.png` |
| 2 | Clay `#C8553D` behind text fails (ink 3.52, card 4.22) | Clay demoted to art-only. Filled buttons use kiln with card text (5.80) |
| 3 | Muted ink on sand 4.44 | Banned pairing; sand chips use full ink |
| 4 | Sage on paper 1.39, marigold 1.65, so fills disappear | Mandatory 2px ink outline on every fill; selection also shown by tick badge |
| 5 | Focus ring on kiln fill 1.16 | 3px focus ring with a 2px paper gap |
| 6 | Phase 1 "Not this week" ghost link shrank the rest option | All three card actions are full-width, same size and height; colour is the only emphasis. Check-in answers are three identical secondary buttons (PRD US-H3) |
| 7 | Check-in chips under 44px | All targets ≥44px; primary 52px |
| 8 | Guilt-adjacent copy: "streak", skipped-week counts, "allowed", "doesn't count against you", "counts" wording | Removed. Rest weeks are dashed "rest" stamps; no totals, no counts. Copy deck lists final strings |
| 9 | Caveat overused, hard to read at small size | Max one note per screen, ≤6 words, 22–24px, kiln on light only, never carries information alone |
| 10 | Quiet hours showed 8pm | 21:00–08:00 per PRD |
| 11 | Solo vs two-parent: Phase 1 assumed two parents | Q3 is "Just me / Me and the kids" (age bands only). Card copy uses "you" and "kids", never "partner" or "both". Nothing in the card requires a second adult; partner or sharing is not an MVP screen |
| 12 | Landing "No streaks" (in PRD) names the thing the tone check bans | Landing says "Skip any week. Nothing to make up." |
| 13 | Hosted demo could collect personal details in memory notes | Persistent demo banner on the memory screen |
