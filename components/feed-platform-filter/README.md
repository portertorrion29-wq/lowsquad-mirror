# COMPONENT — feed-platform-filter

**What:** The platform filter for THE FEED. Reads the house feed registry (`feed-data.json`, same origin), groups entries by the `platform` string each entry itself carries, renders one chip per platform with the count counted from the data itself plus an ALL chip with the registry total (233 entries at build time: free-movies 58, youtube 45, property 17, house library 12, and the rest as carried). Tapping a chip lists only that platform's entries (title + hashtags, as carried in the registry). Banked as Idea #2503 Dec 21, 2026; built Dec 21, 2026 (builder-update-20min round) — queued-next named in the feed-auto-pull README (Idea #2493).

**Files:** `feed-platform-filter.html` (tokenized snippet + filter script) · `feed-platform-filter.css` (reference extract — live `.feed-platform-filter*` rules sit in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** registry facts only; listing an entry never claims its remote player is alive; never prints LIVE unverified; saves nothing, sends nothing off-origin, carries no phone numbers. Hashtag lane rides each listed entry's own registry hashtags, plus the house lane #TunnelEverything #TunnelVision #TheFeed #LOWSQUAD #OnePack on the hosting cards.

**Used by:** feed.html — FEED PLATFORM FILTER instance (prefix `fpf-`, data `feed-data.json`) + components.html — LIBRARY PLATFORM FILTER instance (prefix `libpf-`, data `feed-data.json`) — banked and used in the same run, Dec 21, 2026.

**Meter note:** no gap closes — feed-platform-filter is a client-side filter pattern over the registry already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-hashtag-filter chips over the registry (Idea #2505) — filter the river by hashtag lane, counted from the data itself.
