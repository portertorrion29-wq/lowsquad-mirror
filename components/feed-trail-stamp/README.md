# COMPONENT — feed-trail-stamp

**What:** Follow-on to feed-trail-search — STAMP scans the cards actually in ONE named shell for the `ftmark-marked` class set by FEED TRAIL MARK and stamps each marked card IN PLACE with a lime TRAIL #n badge in shell order; the number lives on the card itself, not in a list. Re-stamping first lifts every old badge so numbers never double up. CLEAR STAMPS lifts every badge. Badges only: no card removed, hidden, reordered in the shell or claimed viewed. Banked Dec 21, 2026 (builder-update-20min round, Idea #2931) — a real live-feed capability follow-on to feed-trail-search (#2919), deliberately NOT another count/receipt recursion link.

**Files:** `feed-trail-stamp.html` (tokenized snippet + stamp script) · `feed-trail-stamp.css` (reference extract — live rules in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** one shell per instance; stamp reads marks, never makes them; badges are visit-only page state — a reload lifts them; lives in the page only — saves nothing to storage, sends nothing off the page; never prints LIVE unverified; no phone numbers.

**Used by:** feed.html — FEED instance (prefix `ftstamp-`, shell `feedShell`, selector `section.feed-card2`) + components.html — LIBRARY instance (prefix `libftstamp-`, shell `libftmark-shell`, selector `.feed-trail-mark-demo-card`, reusing the trail-mark demo shelf) — banked and used in the same run, Dec 21, 2026, with the FEED TRAIL STAMP POSTER (Idea #2932) wired atop both instances.

**Meter note:** no gap closes — feed-trail-stamp is a client-side pattern over cards already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-trail-stamp follow-on the rotation names, or the next platform in the live-feed rotation after Scoopz.
