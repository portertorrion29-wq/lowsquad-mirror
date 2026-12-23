# COMPONENT — feed-source-board

**What:** The house registry grouped by the hostname of each entry's own `sourceUrl` (130 distinct hosts across 233 entries at bank time; top: www.youtube.com 49, NO SOURCE URL — house-held/native 45, www.tiktok.com 7, www.twitch.tv 3). Per host: true count, play-in-place vs door-only split (embedSrc/src/tkId rule), platform mix top 5, first 6 listed; top 25 hosts ranked, true totals in the status line. Banked Dec 22, 2026 as Idea #3350 (builder-update-20min, 10:41 MST).

**Why not feed-status-filter:** registry status still uniform (233/233 verified) — lands first run with a second status.

**Files:** feed-source-board.html · feed-source-board.css (live rules in shared style.css).

**Honest limits:** registry facts only; never LIVE unverified; saves/sends nothing; no phone numbers. Distinct from feed-playability-board (platform), feed-type-board (type), feed-timeline (date), feed-creator-board (creator).

**Used by:** feed.html FEED SOURCE BOARD (prefix fsourceboard-) + components.html LIBRARY SOURCE BOARD (prefix libsourceboard-), FEED SOURCE BOARD POSTER (Idea #3351) atop both.

**Meter note:** no gap closes. Remaining: live-domain native serving, server-side publish, server-side form inbox, DBMG CDN. Queued-next: feed-status-filter on second status, or next platform in live-feed rotation after Scoopz.
