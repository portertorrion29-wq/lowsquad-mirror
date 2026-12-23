# COMPONENT — feed-trail-search

**What:** Follow-on to feed-trail-dedupe — SEARCH scans the cards actually in ONE named shell for the `ftmark-marked` class set by FEED TRAIL MARK, reads the visitor's own search words, and writes ONLY the marked cards whose heading contains every word (case-insensitive) into a read-only box, counting matches from the shell itself. COPY copies via the visitor's own clipboard and prints COPIED only after the write resolves (fallback: select the text and say so). CLEAR empties the box and the input. The shell itself is never reordered. A searched view of marks already made only: no card removed, hidden, reordered in the shell or claimed viewed. Banked Dec 21, 2026 (builder-update-20min round, Idea #2919) — a real live-feed capability follow-on to feed-trail-dedupe (#2912), deliberately NOT another count/receipt recursion link.

**Files:** `feed-trail-search.html` (tokenized snippet + search script) · `feed-trail-search.css` (reference extract — live rules in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** one shell per instance; search reads marks and headings only, never makes marks; every search word must appear in the heading — body text is not searched, stated plain; lives in the page only — saves nothing to storage, sends nothing off the page; never prints LIVE unverified; no phone numbers.

**Used by:** feed.html — FEED instance (prefix `ftsearch-`, shell `feedShell`, selector `section.feed-card2`) + components.html — LIBRARY instance (prefix `libftsearch-`, shell `libftmark-shell`, selector `.feed-trail-mark-demo-card`, reusing the trail-mark demo shelf) — banked and used in the same run, Dec 21, 2026, with the FEED TRAIL SEARCH POSTER (Idea #2920) wired atop both instances.

**Meter note:** no gap closes — feed-trail-search is a client-side pattern over cards already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-trail-search follow-on the rotation names, or the next platform in the live-feed rotation after Scoopz.
