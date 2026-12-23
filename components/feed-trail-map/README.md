# COMPONENT — feed-trail-map

**What:** Follow-on to feed-trail-path — MAP scans the cards actually in ONE named shell for a `.ftstamp-badge` (stamped by FEED TRAIL STAMP), and renders those stops as a visual node strip inside the box: one tappable node per stop in shell order, each node carrying its badge number and the card's own heading. Tapping a node lights that card in place with the lime ring (`ftmap-lit`) and scrolls to it, instant when the visitor prefers reduced motion. CLEAR MAP empties the strip and lifts the ring. The shell itself is never reordered. A map of stamps already made only: no card removed, hidden, reordered in the shell or claimed viewed. Banked Dec 21, 2026 (builder-update-20min round, Idea #2945) — a real live-feed capability follow-on to feed-trail-path (#2938), deliberately NOT another count/receipt recursion link.

**Files:** `feed-trail-map.html` (tokenized snippet + map script) · `feed-trail-map.css` (reference extract — live rules in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** one shell per instance; map reads stamps, never makes them — mark first (FEED TRAIL MARK), stamp second (FEED TRAIL STAMP), path/map after; lives in the page only — saves nothing to storage, sends nothing off the page; never prints LIVE unverified; no phone numbers.

**Used by:** feed.html — FEED instance (prefix `ftmap-`, shell `feedShell`, selector `section.feed-card2`) + components.html — LIBRARY instance (prefix `libftmap-`, shell `libftmark-shell`, selector `.feed-trail-mark-demo-card`, reusing the trail-mark demo shelf) — banked and used in the same run, Dec 21, 2026, with the FEED TRAIL MAP POSTER (Idea #2946) wired atop both instances.

**Meter note:** no gap closes — feed-trail-map is a client-side pattern over cards already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-trail-map follow-on the rotation names, or the next platform in the live-feed rotation after Scoopz.
