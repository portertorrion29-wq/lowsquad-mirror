# COMPONENT — feed-trail-mark

**What:** Follow-on to feed-trail-replay — STEP FORWARD / STEP BACK walk the cards actually in the named shell in their own order (wrapping at the ends), light the current card with the lime ring in place, scroll respecting prefers-reduced-motion, and name the current card + its position (card X of N). MARK THIS CARD adds the lit card's own heading + position to a visit-only mark list inside the box — never twice (a repeat mark is named, not duplicated) — and dashes the card's outline. CLEAR MARKS empties the list and lifts the dashes. RESET lifts the ring. Counts steps and marks from the buttons themselves. A guided walk + a list only: no card is hidden, deleted, reordered or claimed viewed. Banked Dec 21, 2026 (builder-update-20min round, Idea #2859) — a real live-feed capability follow-on to feed-trail-replay (#2852), deliberately NOT another count/receipt recursion link.

**Files:** `feed-trail-mark.html` (tokenized snippet + walk/mark script) · `feed-trail-mark.css` (reference extract — live rules in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** one shell per instance; marking never removes, hides or reorders a card; no view is claimed; walk and marks live in the page only — saves nothing, sends nothing; never prints LIVE unverified; no phone numbers.

**Used by:** feed.html — FEED instance (prefix `ftmark-`, shell `feedShell`, selector `section.feed-card2`) + components.html — LIBRARY instance (prefix `libftmark-`, shell `libftmark-shell`, selector `.feed-trail-mark-demo-card` over a 4-card demo shelf) — banked and used in the same run, Dec 21, 2026, with the FEED TRAIL MARK POSTER (Idea #2860) wired atop both instances.

**Meter note:** no gap closes — feed-trail-mark is a client-side pattern over cards already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-trail-mark follow-on the rotation names, or the next platform in the live-feed rotation after Scoopz.
