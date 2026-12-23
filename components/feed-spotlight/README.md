# COMPONENT — feed-spotlight

**What:** Spotlight for THE FEED — SPOTLIGHT picks a random card from the cards actually in the named shell, lights it with the lime ring in place, scrolls it into view (respecting prefers-reduced-motion), and counts spotlights from the button itself. CLEAR lifts the ring. A highlight only: no card is hidden, deleted, reordered or claimed viewed. Banked Dec 21, 2026 (builder-update-20min round, Idea #2823) — a real live-feed capability follow-on to feed-shuffle-jump (#2816), deliberately NOT another count/receipt recursion link.

**Files:** `feed-spotlight.html` (tokenized snippet + spotlight script) · `feed-spotlight.css` (reference extract — live rules in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** one shell per instance; spotlight never removes, hides or reorders a card; no view is claimed; saves nothing, sends nothing; never prints LIVE unverified; no phone numbers.

**Used by:** feed.html — FEED SPOTLIGHT instance (prefix `fspot-`, shell `feedShell`, selector `section.feed-card2`) + components.html — LIBRARY SPOTLIGHT instance (prefix `libfspot-`, shell `libfspot-shell`, selector `.feed-spotlight-demo-card` over a 4-card demo shelf) — banked and used in the same run, Dec 21, 2026, with the FEED SPOTLIGHT POSTER (Idea #2824) wired atop both instances.

**Meter note:** no gap closes — feed-spotlight is a client-side pattern over cards already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-spotlight follow-on the rotation names, or the next platform in the live-feed rotation after Scoopz.
