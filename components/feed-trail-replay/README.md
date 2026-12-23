# COMPONENT — feed-trail-replay

**What:** Follow-on to feed-spotlight-trail — STEP FORWARD / STEP BACK walk the cards actually in the named shell in their own order (wrapping at the ends), light the current card with the lime ring in place, scroll respecting prefers-reduced-motion, and name the current card + its position (card X of N). RESET lifts the ring. Counts steps from the buttons themselves. A guided walk only: no card is hidden, deleted, reordered or claimed viewed. Banked Dec 21, 2026 (builder-update-20min round, Idea #2852) — a real live-feed capability follow-on to feed-spotlight-trail (#2845), deliberately NOT another count/receipt recursion link.

**Files:** `feed-trail-replay.html` (tokenized snippet + walk script) · `feed-trail-replay.css` (reference extract — live rules in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** one shell per instance; replay never removes, hides or reorders a card; no view is claimed; walk lives in the page only — saves nothing, sends nothing; never prints LIVE unverified; no phone numbers.

**Used by:** feed.html — FEED instance (prefix `freplay-`, shell `feedShell`, selector `section.feed-card2`) + components.html — LIBRARY instance (prefix `libfreplay-`, shell `libfreplay-shell`, selector `.feed-trail-replay-demo-card` over a 4-card demo shelf) — banked and used in the same run, Dec 21, 2026, with the FEED TRAIL REPLAY POSTER (Idea #2853) wired atop both instances.

**Meter note:** no gap closes — feed-trail-replay is a client-side pattern over cards already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-trail-replay follow-on the rotation names, or the next platform in the live-feed rotation after Scoopz.
