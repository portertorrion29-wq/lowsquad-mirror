# COMPONENT — feed-trail-dedupe

**What:** Follow-on to feed-trail-group — DEDUPE scans the cards actually in ONE named shell for the `ftmark-marked` class set by FEED TRAIL MARK, keeps the FIRST marked card for each distinct heading (case-insensitive, whitespace-trimmed), and writes ONLY that unique plain-text trail into a read-only box, counting duplicates skipped from the shell itself. COPY copies via the visitor's own clipboard and prints COPIED only after the write resolves (fallback: select the text and say so). CLEAR empties the box. The shell itself is never reordered. A unique view of marks already made only: no card removed, hidden, reordered in the shell or claimed viewed. Banked Dec 21, 2026 (builder-update-20min round, Idea #2912) — a real live-feed capability follow-on to feed-trail-group (#2905), deliberately NOT another count/receipt recursion link.

**Files:** `feed-trail-dedupe.html` (tokenized snippet + dedupe script) · `feed-trail-dedupe.css` (reference extract — live rules in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** one shell per instance; dedupe reads marks, never makes them; two cards sharing a heading count as duplicates even on different platforms — the heading is the key, stated plain; lives in the page only — saves nothing to storage, sends nothing off the page; never prints LIVE unverified; no phone numbers.

**Used by:** feed.html — FEED instance (prefix `ftdedupe-`, shell `feedShell`, selector `section.feed-card2`) + components.html — LIBRARY instance (prefix `libftdedupe-`, shell `libftmark-shell`, selector `.feed-trail-mark-demo-card`, reusing the trail-mark demo shelf) — banked and used in the same run, Dec 21, 2026, with the FEED TRAIL DEDUPE POSTER (Idea #2913) wired atop both instances.

**Meter note:** no gap closes — feed-trail-dedupe is a client-side pattern over cards already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-trail-dedupe follow-on the rotation names, or the next platform in the live-feed rotation after Scoopz.
