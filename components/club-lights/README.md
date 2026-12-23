# COMPONENT — club-lights

**What:** The club-lights strip — animated light beams dropping and swaying from the top of a page, glowing light drops falling through them, and a slow lime glow pulse behind it all. Walking-into-the-club energy, in LOW SQUAD's own style only: black base, neon lime **#9AFF2B** primary, white/charcoal support beams. Ordered by Torrion Dec 17, 2026 ("make this website pop — club lights dropping, graphics popping — in our own style"). Pure CSS, no external assets, no JavaScript, original house code.

**Files:** `club-lights.css` (the live rules — pages link this file directly) · `club-lights.html` (the strip snippet).

**Usage:**
1. Add to the page head: `<link rel="stylesheet" href="components/club-lights/club-lights.css">`
2. Paste the snippet from `club-lights.html` ONCE per page, in a top / hero / stage spot. It is decorative only (`aria-hidden`, `pointer-events:none`) — never put copy, links, or numbers inside it.
3. Variants: default strip · `club-lights--hero` (taller, home hero) · `club-lights--stage` (lime-framed, sits directly on top of the live stage).
4. **Memorial rule:** on family-dedication.html there is NO strip. Add class `club-memorial` to the candle card instead — one soft warm glow breathing slowly around the candle. No beams, no drops, no strobe, ever, on that page.

**Performance & access:** animations animate `transform`/`opacity` only; `@media (prefers-reduced-motion: reduce)` rests everything (drops hide, beams/glow hold still).

**Honest scope (printed on the part):** club-lights is decoration — it is not a player, not a feed, and it never prints LIVE or any status. The stage variant frames the stage; the stage's own status line still tells the truth.

**Used by:** index.html (hero) · feed.html (top of the feed) · live.html (stage frame) · family-dedication.html (memorial glow on the candle card).
