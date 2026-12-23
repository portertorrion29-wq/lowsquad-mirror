# COMPONENT — feed-verified-date-board

**What:** The house registry grouped by each entry's own `verifiedDate` value — the day each card itself was verified (2026-12-17: 179 / 2026-12-16: 53 / 2026-12-18: 1 of 233 at bank time). Per group: true count, play-in-place vs door-only split (embedSrc/src/tkId rule), platform mix top 5, type mix, first 8 listed; every group ranked, true totals in the status line. Banked Dec 22, 2026 as Idea #3390 (builder-update-20min, 12:21 MST).

**Why not feed-status-filter:** registry `status` still uniform (233/233 verified) — lands first run with a second status. The verified-date field is the varied one, so it boards first.

**Files:** feed-verified-date-board.html · feed-verified-date-board.css (live rules in shared style.css).

**Honest limits:** registry facts only; a verification date is quoted from the entry itself and never upgrades into a live claim; never LIVE unverified; saves/sends nothing; no phone numbers. Entries with no verified date are counted honestly as carrying none, never reclassified. Distinct from feed-kind-board (embed mechanism), feed-aspect-board (frame shape), feed-door-status-board (door state), feed-embed-allow-board (player permissions), feed-play-mode-filter (how a card plays).

**Used by:** feed.html FEED VERIFIED-DATE BOARD (prefix fverifieddateboard-) + components.html LIBRARY VERIFIED-DATE BOARD (prefix libverifieddateboard-), FEED VERIFIED-DATE BOARD POSTER (Idea #3391) atop both.

**Meter note:** no gap closes. Remaining: live-domain native serving, server-side publish, server-side form inbox, DBMG CDN. Queued-next: feed-status-filter on second status, or next platform in live-feed rotation after Scoopz.
