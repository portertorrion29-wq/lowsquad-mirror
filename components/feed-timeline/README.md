# COMPONENT — feed-timeline

**What:** The house registry rendered as a grouped chronological timeline. Reads `feed-data.json` (same origin) once, groups entries by each entry's own `verified` date (newest date first; at bank time 2026-12-18 ×1 / 2026-12-17 ×179 / 2026-12-16 ×53 of 233), prints each date's true count and platform mix counted from that date's entries, and lists the first 8 entries per date in shipped order. Banked Dec 22, 2026 (builder-capability-expansion-2h run, 09:34 MST) — a real feed capability, deliberately NOT another count/receipt recursion link.

**Why not feed-status-filter:** registry `status` still uniform (233/233 "verified") — a status filter would ship one chip and filter nothing. It lands the first run the registry carries a second status.

**Files:** `feed-timeline.html` (tokenized snippet + timeline script) · `feed-timeline.css` (reference extract — live `.feed-timeline*` rules sit in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** registry facts only; never claims a remote player answered just now; never prints LIVE unverified; saves nothing, sends nothing off-origin, carries no phone numbers. Distinct from feed-verified-filter (narrows to one date), feed-sort-order (flat re-ordered list) and feed-freshness (newest/oldest stamp): this renders every date as its own section with its mix.

**Used by:** feed.html — FEED TIMELINE instance (prefix `ftimeline-`) + components.html — LIBRARY TIMELINE instance (prefix `libtimeline-`) — banked and used in the same run, Dec 22, 2026, with the FEED TIMELINE POSTER atop both.

**Meter note:** no gap closes — client-side pattern over the registry already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-status-filter the first run the registry carries a second status, or the next platform in the live-feed rotation after Scoopz.
