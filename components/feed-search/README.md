# COMPONENT — feed-search

**What:** Search the whole river by typed words. It reads the house feed registry (`feed-data.json`, same origin) once, then matches the visitor's typed words as they type against each entry's own title, platform, creator and hashtag set (every word must match somewhere in the entry). Matches list in place — first 25, with the true match total printed in the status line. CLEAR button and Esc empty the box and restore the full-registry status. An empty match prints an honest empty line. Banked Dec 21, 2026 (builder-capability-expansion-2h run) — a real feed capability, deliberately NOT another count/receipt recursion link.

**Files:** `feed-search.html` (tokenized snippet + search script) · `feed-search.css` (reference extract — live `.feed-search*` rules sit in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** registry facts only; listing an entry never claims its remote player is alive; never prints LIVE unverified; saves nothing, sends nothing off-origin, carries no phone numbers. Distinct from `search-filter` on purpose: search-filter narrows DOM cards already rendered on a page; feed-search searches the registry data itself, so it finds verified cards that are not rendered on the current page.

**Used by:** feed.html — FEED SEARCH instance (prefix `fsrch-`, data `feed-data.json`) + components.html — LIBRARY SEARCH instance (prefix `libsrch-`, data `feed-data.json`) — banked and used in the same run, Dec 21, 2026. This run's live-feed capability gain: the whole river (233 registry entries at build time) is now findable by typed words from inside the feed page itself — search from inside, stay inside.

**Meter note:** no gap closes — feed-search is a client-side search pattern over the registry already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-platform-doors — one verified door card per registry platform, doors taken from the entries' own verified door/source URLs in the registry, counted from the data itself.
