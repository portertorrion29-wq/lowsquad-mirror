# COMPONENT — reveal-on-scroll

**What:** Shelf cards that arrive into view as the visitor scrolls. An IntersectionObserver adds `is-in` as each card enters the viewport; the status line counts REVEALED X OF Y from the cards themselves after every arrival — never typed in ahead of the build. Visitors who prefer reduced motion, and browsers without IntersectionObserver, get every card shown at once with no animation. Unrevealed cards stay in the DOM, present and reachable — arriving late is never deleted. Banked Dec 18, 2026 (builder-update-20min round, capability run #17) — the queued-next capability named in the search-filter README.

**Files:** `reveal-on-scroll.html` (tokenized snippet + observer script) · `reveal-on-scroll.css` (reference extract — live rules are the `.reveal-on-scroll*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the shelf belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. Every item carries class `reveal-on-scroll-item` and doors only to real house pages or verified platform doors; QA checks them like any other link.
3. The script arms the animation only when motion is welcome and IntersectionObserver exists; otherwise every card is shown at once. No library, no framework.
4. The part saves nothing, sends nothing, stores nothing, and never prints LIVE unverified. It differs from back-to-top on purpose: back-to-top reacts to scroll depth with one return door; reveal-on-scroll brings each card of a shelf in as that card itself arrives.

**Honest scope (printed on the part):** reveal-on-scroll is a presentational arrival pattern for one page's own shelf — it does not load, fetch, hide from assistive tech, or publish anything. Content is in the page from the start; the observer only times the arrival.

**Used by:** components.html (working HOUSE ARRIVAL instance, prefix `rv-` — five verified house doors: THE FEED, LIVE STAGE in offline-slate wording, CINEMA / DROPS 64 of 200, RECOVERY, THE ARCADE). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — reveal-on-scroll is a client-side presentation pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the sticky door bar component (a slim house bar that stays in view while the visitor scrolls, doors only to real house pages, counted from its own doors).
