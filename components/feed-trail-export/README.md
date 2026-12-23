# COMPONENT — feed-trail-export

**What:** Follow-on to feed-trail-mark — BUILD EXPORT scans the cards actually in ONE named shell for the `ftmark-marked` class set by FEED TRAIL MARK, collects each marked card's own heading + position in shell order, and writes a plain-text trail list into a read-only box. COPY TRAIL copies it via the visitor's own clipboard and prints COPIED only after the write resolves (fallback: select the text and say so). CLEAR EXPORT empties the box. Counts marked cards from the shell itself. An export of marks already made only: no card hidden, deleted, reordered or claimed viewed. Banked Dec 21, 2026 (builder-capability-expansion-2h run, Idea #2866) — a real live-feed capability follow-on to feed-trail-mark (#2859), deliberately NOT another count/receipt recursion link.

**Files:** `feed-trail-export.html` (tokenized snippet + export script) · `feed-trail-export.css` (reference extract — live rules in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** one shell per instance; export reads marks, never makes them; export lives in the page only — saves nothing to storage, sends nothing off the page; never prints LIVE unverified; no phone numbers.

**Used by:** feed.html — FEED instance (prefix `ftexport-`, shell `feedShell`, selector `section.feed-card2`) + components.html — LIBRARY instance (prefix `libftexport-`, shell `libftmark-shell`, selector `.feed-trail-mark-demo-card`, reusing the trail-mark demo shelf so its marks export in place) — banked and used in the same run, Dec 21, 2026, with the FEED TRAIL EXPORT POSTER (Idea #2867) wired atop both instances.

**Meter note:** no gap closes — feed-trail-export is a client-side pattern over cards already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-trail-export follow-on the rotation names, or the next platform in the live-feed rotation after Scoopz.
