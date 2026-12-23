# COMPONENT — feed-trail-sort

**What:** Follow-on to feed-trail-filter — SORT A-Z / SORT Z-A scan the cards actually in ONE named shell for the `ftmark-marked` class set by FEED TRAIL MARK, collect each marked card's own heading + shell position, sort ONLY the plain-text list by heading (case-insensitive), and write it into a read-only box. COPY copies via the visitor's own clipboard and prints COPIED only after the write resolves (fallback: select the text and say so). CLEAR empties the box. Counts marked cards from the shell itself. The shell itself is never reordered. A sorted view of marks already made only: no card hidden, deleted, reordered in the shell or claimed viewed. Banked Dec 21, 2026 (builder-update-20min round, Idea #2893) — a real live-feed capability follow-on to feed-trail-filter (#2886), deliberately NOT another count/receipt recursion link.

**Files:** `feed-trail-sort.html` (tokenized snippet + sort script) · `feed-trail-sort.css` (reference extract — live rules in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** one shell per instance; sort reads marks, never makes them; lives in the page only — saves nothing to storage, sends nothing off the page; never prints LIVE unverified; no phone numbers.

**Used by:** feed.html — FEED instance (prefix `ftsort-`, shell `feedShell`, selector `section.feed-card2`) + components.html — LIBRARY instance (prefix `libftsort-`, shell `libftmark-shell`, selector `.feed-trail-mark-demo-card`, reusing the trail-mark demo shelf) — banked and used in the same run, Dec 21, 2026, with the FEED TRAIL SORT POSTER (Idea #2894) wired atop both instances.

**Meter note:** no gap closes — feed-trail-sort is a client-side pattern over cards already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-trail-sort follow-on the rotation names, or the next platform in the live-feed rotation after Scoopz.
