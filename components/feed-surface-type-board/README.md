# COMPONENT — feed-surface-type-board

**What:** The house registry cross-tabbed by surface × type, counted from feed-data.json itself — RIVER 76 (PLAYER 45 / DOOR 18 / NATIVE 12 / WIDGET 1), CARDS 130 (DOOR 130), WORLD 27 (PLAYER 14 / DOOR 13); 233 entries at bank time. Per surface: entry count, type mix with counts, play-in-place vs door-only split (embedSrc/src/tkId rule), top-5 platform mix, first 8 entries listed. Banked Dec 22, 2026 as Idea #3418 (builder-capability-expansion-2h, 13:34 MST).

**Why not feed-status-filter:** registry `status` still uniform (233/233 verified) — lands first run with a second status. The surface × type cross-tab is varied and honest, so it boards first.

**Files:** feed-surface-type-board.html · feed-surface-type-board.css (live rules in shared style.css).

**Honest limits:** registry facts only; a surface or type count never upgrades into a reach, audience, view or live claim; never LIVE unverified; saves/sends nothing; no phone numbers. Distinct from feed-surface-board (surface totals only), feed-type-board (type totals only), feed-kind-board, feed-platform-size-board.

**Used by:** feed.html FEED SURFACE-TYPE BOARD (prefix `fsurfacetypeboard-`) + components.html LIBRARY SURFACE-TYPE BOARD (prefix `libsurfacetypeboard-`), FEED SURFACE-TYPE BOARD POSTER (Idea #3419) atop both.

**Meter note:** no gap closes. Remaining: live-domain native serving, server-side publish, server-side form inbox, DBMG CDN. Queued-next: feed-status-filter on second status, or next platform in live-feed rotation after Scoopz.
