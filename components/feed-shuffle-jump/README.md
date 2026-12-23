# COMPONENT — feed-shuffle-jump

**What:** Random-card jump for THE FEED — SHUFFLE picks a random card from the cards actually in the named shell, scrolls it into view (respecting prefers-reduced-motion), and counts jumps and the landed position from the shell itself. A jump is a scroll only: no card is hidden, deleted, reordered or claimed viewed. Banked Dec 21, 2026 (builder-update-20min round, Idea #2816) — a real live-feed capability follow-on to feed-density-toggle (#2809), deliberately NOT another count/receipt recursion link.

**Files:** `feed-shuffle-jump.html` (tokenized snippet + shuffle script) · `feed-shuffle-jump.css` (reference extract — live rules in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** one shell per instance; shuffle never removes or reorders a card; no view is claimed; saves nothing, sends nothing; never prints LIVE unverified; no phone numbers.

**Used by:** feed.html — FEED SHUFFLE instance (prefix `fshuffle-`, shell `feedShell`, selector `section.feed-card2`) + components.html — LIBRARY SHUFFLE instance (prefix `libfshuffle-`, shell `libfshuffle-shell`, selector `.feed-shuffle-demo-card` over a 4-card demo shelf) — banked and used in the same run, Dec 21, 2026, with the FEED SHUFFLE POSTER (Idea #2817) wired atop both instances.

**Meter note:** no gap closes — feed-shuffle-jump is a client-side pattern over cards already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-shuffle-jump receipt-free follow-on the rotation names, or the next platform in the live-feed rotation after Scoopz.
