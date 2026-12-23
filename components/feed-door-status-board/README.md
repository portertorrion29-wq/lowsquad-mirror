# COMPONENT — feed-door-status-board

**What:** The house registry grouped by each entry's own doorStatus family — the text before the em dash (DOOR 118 / NO DOOR STATUS ON THE ENTRY 96 / DOOR IN THE WIRING 7 / OFFLINE 3 / DOOR CARD 2 / FUTURE DOOR 2 / PUBLIC 1 / INVITE ONLY 1 / APP DOOR 1 / OFFICIAL SITE VERIFIED 1 / VERIFIED LIVE THIS CYCLE 1 of 233 at bank time). Per family: true count, play-in-place vs door-only split (embedSrc/src/tkId rule), platform mix top 5, type mix, first 8 listed. A family label is quoted from the entry itself and never upgrades into a live claim. Banked Dec 22, 2026 as Idea #3366 (builder-capability-expansion-2h, 11:34 MST). Poster is Idea #3367.

**Why not feed-status-filter:** registry status still uniform (233/233 verified) — lands first run with a second status. The doorStatus field IS varied and honest, so it boards first.

**Files:** feed-door-status-board.html · feed-door-status-board.css (live rules in shared style.css).

**Honest limits:** registry facts only; never LIVE unverified; saves/sends nothing; no phone numbers. Distinct from feed-aspect-board (player frame shape), feed-kind-board (embed mechanism), feed-type-board (type), feed-source-board (source host), feed-creator-board (creator), feed-timeline (date).

**Used by:** feed.html FEED DOOR-STATUS BOARD (prefix fdoorstatusboard-) + components.html LIBRARY DOOR-STATUS BOARD (prefix libdoorstatusboard-), FEED DOOR-STATUS BOARD POSTER (Idea #3367) atop both.

**Note (Dec 22, 18:41 MST):** the 18:41 builder-update round briefly overwrote this component's template/README/poster with a duplicate variant before noticing the board already existed; all three files were restored the same round (poster byte-identical to the banked MD5; template reconstructed from the live feed.html instance). No instance in feed.html/components.html was ever touched.
