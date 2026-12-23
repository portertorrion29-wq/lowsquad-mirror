# COMPONENT — feed-link-host-board

**What:** Every outbound link in the house registry grouped by its exact host, counted from feed-data.json itself (buttons + sourceUrl) — 519 links across 149 distinct hosts at bank time: HOUSE PAGES (relative) 176 links / 148 entries, www.youtube.com 54 / 49, www.tiktok.com 7 / 7, thescoopz.com 6 / 2, www.twitch.tv 6 / 3. Top 25 hosts ranked with per-host link count, entries carrying, platform mix top 3, first 6 entries. Banked Dec 22, 2026 as Idea #3435 (builder-update-20min, 14:01 MST).

**Why not feed-status-filter:** registry `status` still uniform (233/233 verified) — lands first run with a second status. The host split is varied and honest, so it boards first.

**Files:** feed-link-host-board.html · feed-link-host-board.css (live rules in shared style.css).

**Honest limits:** registry facts only; a host count never upgrades into a click, reach, audience, view or live claim; never LIVE unverified; saves/sends nothing; no phone numbers. Distinct from feed-tunnel-board (HOME/LINKTREE/EXTERNAL classes) and feed-source-board (sourceUrl host only).

**Used by:** feed.html FEED LINK-HOST BOARD (prefix `flinkhostboard-`) + components.html LIBRARY LINK-HOST BOARD (prefix `liblinkhostboard-`), FEED LINK-HOST BOARD POSTER (Idea #3436) atop both.

**Meter note:** no gap closes. Remaining: live-domain native serving, server-side publish, server-side form inbox, DBMG CDN. Queued-next: feed-status-filter on second status, or next platform in live-feed rotation after Scoopz.
