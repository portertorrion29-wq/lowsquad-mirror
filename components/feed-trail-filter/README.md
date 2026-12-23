# COMPONENT — feed-trail-filter

**What:** Follow-on to feed-trail-reverse — FILTER scans the cards actually in ONE named shell for the `ftmark-marked` class set by FEED TRAIL MARK, keeps only marked cards whose own heading contains the visitor's word (case-insensitive), and writes that filtered trail as plain text into a read-only box. COPY copies via the visitor's own clipboard and prints COPIED only after the write resolves (fallback: select the text and say so). CLEAR QUERY empties input + box. Counts marked cards from the shell itself. A filtered view of marks already made only: no card hidden, deleted, reordered in the shell or claimed viewed. Banked Dec 21, 2026 (builder-update-20min round, Idea #2886) — a real live-feed capability follow-on to feed-trail-reverse (#2868), deliberately NOT another count/receipt recursion link.

**Files:** `feed-trail-filter.html` (tokenized snippet + filter script) · `feed-trail-filter.css` (reference extract — live rules in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** one shell per instance; filter reads marks, never makes them; lives in the page only — saves nothing to storage, sends nothing off the page; never prints LIVE unverified; no phone numbers.

**Used by:** feed.html — FEED instance (prefix `ftfilter-`, shell `feedShell`, selector `section.feed-card2`) + components.html — LIBRARY instance (prefix `libftfilter-`, shell `libftmark-shell`, selector `.feed-trail-mark-demo-card`, reusing the trail-mark demo shelf) — banked and used in the same run, Dec 21, 2026, with the FEED TRAIL FILTER POSTER (Idea #2887) wired atop both instances.

**Meter note:** no gap closes — feed-trail-filter is a client-side pattern over cards already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-trail-filter follow-on the rotation names, or the next platform in the live-feed rotation after Scoopz.
