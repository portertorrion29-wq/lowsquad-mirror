# COMPONENT — feed-spotlight-trail

**What:** Trail follow-on to feed-spotlight — TRAIL SPOTLIGHT picks a random card from the cards actually in the named shell, lights it with the lime ring in place, scrolls respecting prefers-reduced-motion, counts spotlights from the button itself, and appends that card's own heading text to a trail list inside the box for this visit only. CLEAR TRAIL lifts the ring and empties the list. A highlight + a list only: no card is hidden, deleted, reordered or claimed viewed. Banked Dec 21, 2026 (builder-update-20min round, Idea #2845) — a real live-feed capability follow-on to feed-spotlight (#2823), deliberately NOT another count/receipt recursion link.

**Files:** `feed-spotlight-trail.html` (tokenized snippet + trail script) · `feed-spotlight-trail.css` (reference extract — live rules in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** one shell per instance; trail never removes, hides or reorders a card; no view is claimed; trail lives in the page only — saves nothing, sends nothing; never prints LIVE unverified; no phone numbers.

**Used by:** feed.html — FEED instance (prefix `fstrail-`, shell `feedShell`, selector `section.feed-card2`) + components.html — LIBRARY instance (prefix `libfstrail-`, shell `libfstrail-shell`, selector `.feed-spotlight-trail-demo-card` over a 4-card demo shelf) — banked and used in the same run, Dec 21, 2026, with the FEED SPOTLIGHT TRAIL POSTER (Idea #2846) wired atop both instances.

**Meter note:** no gap closes — feed-spotlight-trail is a client-side pattern over cards already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-spotlight-trail follow-on the rotation names, or the next platform in the live-feed rotation after Scoopz.
