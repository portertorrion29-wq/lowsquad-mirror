# COMPONENT — feed-hashtag-filter

**What:** The hashtag filter for THE FEED — the hashtag spread machine made visible and tappable. Reads the house feed registry (`feed-data.json`, same origin), explodes the `hashtags` array each entry itself carries, renders one chip per hashtag with the count counted from the data itself plus an ALL chip with the registry total (233 entries at build time; 358 distinct hashtags carried; top lanes: #LOWSQUAD 219, #OnePack 73, #OpenMore 60, #Wave6 43, #CreatorsWall 35, #World 30, #WorldFeed 27, #FreeMovies 20). Tapping a chip lists only the entries carrying that hashtag (title + platform + hashtags, as carried in the registry). Banked as Idea #2505 Dec 21, 2026; built Dec 21, 2026 (builder-update-20min round) — queued-next named in the feed-platform-filter README (Idea #2503).

**Files:** `feed-hashtag-filter.html` (tokenized snippet + filter script) · `feed-hashtag-filter.css` (reference extract — live `.feed-hashtag-filter*` rules sit in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** registry facts only; listing an entry never claims its remote player is alive; never prints LIVE unverified; saves nothing, sends nothing off-origin, carries no phone numbers. House lane #TunnelEverything #TunnelVision #TheFeed #LOWSQUAD #OnePack rides the hosting cards; each listed entry carries its own registry hashtags.

**Used by:** feed.html — FEED HASHTAG FILTER instance (prefix `fhf-`, data `feed-data.json`) + components.html — LIBRARY HASHTAG FILTER instance (prefix `libhf-`, data `feed-data.json`) — banked and used in the same run, Dec 21, 2026.

**Meter note:** no gap closes — feed-hashtag-filter is a client-side filter pattern over the registry already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-hashtag-filter receipt card (Idea #2509, banked Dec 21, 2026 by the work-wave run) — a receipt for the hashtag-filter instances actually on the page, counted from the registry data itself, page total only.
