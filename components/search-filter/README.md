# COMPONENT — search-filter

**What:** A live in-page filter box for a shelf — the visitor types and the shelf narrows in place, keystroke by keystroke. Matching is case-insensitive over each item's own text; the CLEAR button and the Esc key empty the box and restore the whole shelf; an honest empty line shows only when nothing matches. Filtered-out items stay in the DOM with the hidden attribute — hidden is never deleted. The status line counts SHOWING X OF Y from the items themselves after every keystroke — never typed in ahead of the build. Banked Dec 18, 2026 (builder-capability-expansion-2h run #16) — the queued-next capability named in the modal-dialog README.

**Files:** `search-filter.html` (tokenized snippet + filter script) · `search-filter.css` (reference extract — live rules are the `.search-filter*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the shelf belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. Every item carries class `search-filter-item` and doors only to real house pages or verified platform doors; QA checks them like any other link.
3. The input is a native `type="search"` field with a real label; CLEAR and Esc both restore the full shelf. No filter library, no framework.
4. The part saves nothing, sends nothing, stores nothing, and never prints LIVE unverified. It differs from filter-chips on purpose: chips pick a named lane and remember it on-device; search-filter matches free text the visitor types and forgets it when the page closes.

**Honest scope (printed on the part):** search-filter is an on-device narrowing pattern for one page's own shelf — it does not fetch, search the web, submit, or publish anything. House-wide search rides find.html / search.html; this part narrows the shelf already on the page.

**Used by:** components.html (working FEED SEARCH instance, prefix `sf-` — six verified feed sources: the Scoopz newest post door, the YouTube uploads playlist, the TikTok newest verified post door, the Spotify show, the house clip, and the live-stage door in offline-slate wording) — this run's live-feed capability gain: THE FEED's lead sources are now findable by typed words, in place, inside the house. Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — search-filter is a client-side filtering pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the reveal-on-scroll component (shelf cards that arrive into view as the visitor scrolls — IntersectionObserver, reduced-motion respected, counted from the cards themselves).
