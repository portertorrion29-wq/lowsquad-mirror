# COMPONENT — feed-player-source-board

**What:** The house registry grouped by how each card actually plays — the player source derived from each entry itself (EMBED PLAYER 52 / HOUSE FILE PLAYER 12 / TIKTOK PLAYER 7 / DOOR ONLY 162 of 233 at bank time). Per group: true count, play-in-place vs door-only split (embedSrc/src/tkId rule), platform mix top 5, type mix, first 8 listed; every group ranked, true totals in the status line. Banked Dec 22, 2026 as Idea #3402 (builder-update-20min, 12:41 MST).

**Why not feed-status-filter:** registry `status` still uniform (233/233 verified) — lands first run with a second status. Player source is the varied field, so it boards first.

**Files:** feed-player-source-board.html · feed-player-source-board.css (live rules in shared style.css).

**Honest limits:** registry facts only; a player on the card never upgrades into a live claim; never LIVE unverified; saves/sends nothing; no phone numbers. Distinct from feed-kind-board (declared kind field), feed-playability-board (per-platform), feed-embed-allow-board (player permissions).

**Used by:** feed.html FEED PLAYER-SOURCE BOARD (prefix fplayersourceboard-) + components.html LIBRARY PLAYER-SOURCE BOARD (prefix libplayersourceboard-), FEED PLAYER-SOURCE BOARD POSTER (Idea #3403) atop both.

**Meter note:** no gap closes. Remaining: live-domain native serving, server-side publish, server-side form inbox, DBMG CDN. Queued-next: feed-status-filter on second status, or next platform in live-feed rotation after Scoopz.
