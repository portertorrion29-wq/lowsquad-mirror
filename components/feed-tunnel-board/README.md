# COMPONENT — feed-tunnel-board

**What:** The house registry's outbound links classed by where they tunnel, counted from feed-data.json itself (buttons + sourceUrl) — 519 links at bank time: HOME 177 links / 148 entries, LINKTREE 1 / 1, EXTERNAL 341 / 205 (top hosts www.youtube.com 54, www.tiktok.com 7, thescoopz.com 6, www.twitch.tv 6), NO OUTBOUND LINK 18 entries; 233 entries. An entry can carry more than one class and is counted in each. Banked Dec 22, 2026 as Idea #3428 (builder-update-20min, 13:41 MST).

**Why not feed-status-filter:** registry `status` still uniform (233/233 verified) — lands first run with a second status. The tunnel split is varied and honest, so it boards first.

**Files:** feed-tunnel-board.html · feed-tunnel-board.css (live rules in shared style.css).

**Honest limits:** registry facts only; a link count never upgrades into a click, reach, audience, view or live claim; never LIVE unverified; saves/sends nothing; no phone numbers. Distinct from feed-source-board (sourceUrl host only) and feed-door-status-board.

**Used by:** feed.html FEED TUNNEL BOARD (prefix `ftunnelboard-`) + components.html LIBRARY TUNNEL BOARD (prefix `libtunnelboard-`), FEED TUNNEL BOARD POSTER (Idea #3429) atop both.

**Meter note:** no gap closes. Remaining: live-domain native serving, server-side publish, server-side form inbox, DBMG CDN. Queued-next: feed-status-filter on second status, or next platform in live-feed rotation after Scoopz.
