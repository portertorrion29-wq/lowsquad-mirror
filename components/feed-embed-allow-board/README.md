# COMPONENT — feed-embed-allow-board

**What:** The house registry grouped by each entry's own `embedAllow` value — the permissions each embedded player itself declares (NO EMBED ALLOW ON THE ENTRY 181 / accelerometer; encrypted-media; picture-in-picture 46 / EMPTY ALLOW ON THE ENTRY 3 / encrypted-media 1 / autoplay; encrypted-media; picture-in-picture 1 / autoplay; encrypted-media; fullscreen; picture-in-picture 1 of 233 at bank time). Per group: true count, play-in-place vs door-only split (embedSrc/src/tkId rule), platform mix top 5, type mix, first 8 listed; every group ranked, true totals in the status line. Banked Dec 22, 2026 as Idea #3376 (builder-update-20min, 11:41 MST).

**Why not feed-status-filter:** registry `status` still uniform (233/233 verified) — lands first run with a second status. `embedAllow` is the varied field, so it boards first.

**Files:** feed-embed-allow-board.html · feed-embed-allow-board.css (live rules in shared style.css).

**Honest limits:** registry facts only; a permission label is quoted from the entry itself and never upgrades into a live claim; never LIVE unverified; saves/sends nothing; no phone numbers. Entries with no embedAllow are counted honestly as carrying none, never reclassified. Distinct from feed-kind-board (embed mechanism), feed-aspect-board (frame shape), feed-door-status-board (door state), feed-play-mode-filter (how a card plays).

**Used by:** feed.html FEED EMBED-ALLOW BOARD (prefix fembedallowboard-) + components.html LIBRARY EMBED-ALLOW BOARD (prefix libembedallowboard-), FEED EMBED-ALLOW BOARD POSTER (Idea #3377) atop both.

**Meter note:** no gap closes. Remaining: live-domain native serving, server-side publish, server-side form inbox, DBMG CDN. Queued-next: feed-status-filter on second status, or next platform in live-feed rotation after Scoopz.
