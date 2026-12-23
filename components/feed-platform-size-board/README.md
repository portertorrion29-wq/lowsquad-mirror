# COMPONENT — feed-platform-size-board

**What:** The house registry's platforms grouped by size band, counted from feed-data.json itself — BIG DOORS (10+ entries: 4 platforms / 132 entries), MID DOORS (3–9: 10 platforms / 51 entries), SMALL DOORS (1–2: 44 platforms / 50 entries); 58 platforms, 233 entries at bank time. Per band: platform count, entry count, play-in-place vs door-only split (embedSrc/src/tkId rule), platforms in the band ranked with their own counts, first 8 entries listed. Banked Dec 22, 2026 as Idea #3416 (builder-update-20min, 13:21 MST).

**Why not feed-status-filter:** registry `status` still uniform (233/233 verified) — lands first run with a second status. Platform size is varied and honest, so it boards first.

**Files:** feed-platform-size-board.html · feed-platform-size-board.css (live rules in shared style.css).

**Honest limits:** registry facts only; a platform's size on this registry never upgrades into a reach, audience or live claim; never LIVE unverified; saves/sends nothing; no phone numbers. Distinct from feed-platform-doors (per-platform door list), feed-creator-board, feed-surface-board, feed-verified-date-board.

**Used by:** feed.html FEED PLATFORM-SIZE BOARD (prefix fplatsizeboard-) + components.html LIBRARY PLATFORM-SIZE BOARD (prefix libplatsizeboard-), FEED PLATFORM-SIZE BOARD POSTER (Idea #3417) atop both.

**Meter note:** no gap closes. Remaining: live-domain native serving, server-side publish, server-side form inbox, DBMG CDN. Queued-next: feed-status-filter on second status, or next platform in live-feed rotation after Scoopz.
