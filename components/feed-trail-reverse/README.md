# COMPONENT — feed-trail-reverse

**What:** Follow-on to feed-trail-export — BUILD REVERSED TRAIL scans the cards actually in ONE named shell for the `ftmark-marked` class set by FEED TRAIL MARK, collects each marked card's own heading + position, and writes a plain-text trail into a read-only box in REVERSE shell order (last marked first). COPY REVERSED copies via the visitor's own clipboard and prints COPIED only after the write resolves (fallback: select the text and say so). CLEAR empties the box. Counts marked cards from the shell itself. A reversed export of marks already made only: no card hidden, deleted, reordered in the shell or claimed viewed. Banked Dec 21, 2026 (builder-update-20min round, Idea #2868) — a real live-feed capability follow-on to feed-trail-export (#2866), deliberately NOT another count/receipt recursion link.

**Files:** `feed-trail-reverse.html` (tokenized snippet + reverse script) · `feed-trail-reverse.css` (reference extract — live rules in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** one shell per instance; reverse reads marks, never makes them; lives in the page only — saves nothing to storage, sends nothing off the page; never prints LIVE unverified; no phone numbers.

**Used by:** feed.html — FEED instance (prefix `ftreverse-`, shell `feedShell`, selector `section.feed-card2`) + components.html — LIBRARY instance (prefix `libftreverse-`, shell `libftmark-shell`, selector `.feed-trail-mark-demo-card`, reusing the trail-mark demo shelf) — banked and used in the same run, Dec 21, 2026, with the FEED TRAIL REVERSE POSTER (Idea #2869) wired atop both instances.

**Meter note:** no gap closes — feed-trail-reverse is a client-side pattern over cards already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-trail-reverse follow-on the rotation names, or the next platform in the live-feed rotation after Scoopz.
