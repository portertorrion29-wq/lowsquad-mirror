# COMPONENT — feed-trail-jump

**What:** Follow-on to feed-trail-search — JUMP scans the cards actually in ONE named shell for the `ftmark-marked` class set by FEED TRAIL MARK, and walks the visitor through those marks in shell order: NEXT MARK / PREV MARK scroll the next or previous marked card into view (smooth scroll, instant under prefers-reduced-motion), FIRST MARK returns to the first mark, and the walk wraps at both ends and says so. The status line counts MARK X OF Y from the shell itself and names the landed card by its own heading. Navigation only: no card removed, hidden, reordered in the shell or claimed viewed — landing on a card is a scroll, not a view claim. Banked Dec 21, 2026 (builder-capability-expansion-2h run, Idea #2921) — a real live-feed navigation capability follow-on to feed-trail-search (#2919), deliberately NOT another count/receipt recursion link.

**Files:** `feed-trail-jump.html` (tokenized snippet + jump script) · `feed-trail-jump.css` (reference extract — live rules in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** one shell per instance; jump reads marks and scrolls only, never makes marks; lives in the page only — saves nothing to storage, sends nothing off the page; never prints LIVE unverified; no phone numbers.

**Used by:** feed.html — FEED instance (prefix `ftjump-`, shell `feedShell`, selector `section.feed-card2`) + components.html — LIBRARY instance (prefix `libftjump-`, shell `libftmark-shell`, selector `.feed-trail-mark-demo-card`, reusing the trail-mark demo shelf) — banked and used in the same run, Dec 21, 2026, with the FEED TRAIL JUMP POSTER (Idea #2922) wired atop both instances.

**Meter note:** no gap closes — feed-trail-jump is a client-side pattern over cards already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-trail-jump follow-on the rotation names, or the next platform in the live-feed rotation after Scoopz.
