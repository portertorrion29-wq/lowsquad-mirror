# COMPONENT — feed-badge-board

**What:** The house registry grouped by each entry's own `badge` value — the wall label each card itself carries (187 distinct badges across 233 entries at bank time; top: HOUSE LIBRARY 10 / CREATORS WALL — MUSIC 7 / CREATORS WALL — GAMING 7). Per group: true count, play-in-place vs door-only split (embedSrc/src/tkId rule), platform mix top 5, type mix, first 8 listed; every group ranked, true totals in the status line. Banked Dec 22, 2026 as Idea #3383 (builder-update-20min, 12:01 MST).

**Why not feed-status-filter:** registry `status` still uniform (233/233 verified) — lands first run with a second status. `badge` is the varied field, so it boards first.

**Files:** feed-badge-board.html · feed-badge-board.css (live rules in shared style.css).

**Honest limits:** registry facts only; a badge is quoted from the entry itself and never upgrades into a live claim; never LIVE unverified; saves/sends nothing; no phone numbers. Distinct from feed-creator-board (creator), feed-surface-board (surface), feed-hashtag-board (tags), feed-embed-allow-board (player permissions).

**Used by:** feed.html FEED BADGE BOARD (prefix fbadgeboard-) + components.html LIBRARY BADGE BOARD (prefix libbadgeboard-), FEED BADGE BOARD POSTER (Idea #3384) atop both.

**Meter note:** no gap closes. Remaining: live-domain native serving, server-side publish, server-side form inbox, DBMG CDN. Queued-next: feed-status-filter on second status, or next platform in live-feed rotation after Scoopz.
