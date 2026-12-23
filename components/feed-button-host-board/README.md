# COMPONENT — feed-button-host-board

**What:** The house registry grouped by the exact host each entry's own buttons point to, counted from feed-data.json itself (306 buttons across 237 entries at bank time; 145 distinct hosts; house-relative doors lead at 149 buttons / 148 entries; 162 entries carry buttons, 75 carry none). Per host: true button count, entries carrying it, first 8 entry titles listed. Banked Dec 22, 2026 as Idea #3581 (builder-update-20min, 20:01 MST). Poster is Idea #3582.

**Files:** feed-button-host-board.html · feed-button-host-board.css (live rules in shared style.css).

**Honest limits:** registry facts only; a button host is a door printed on the entry, never a click/tap/reach claim; never LIVE unverified; saves/sends nothing; no phone numbers. Distinct from feed-button-label-board (per-label counts), feed-link-host-board (all outbound links), feed-tunnel-board (home/linktree/external split).

**Used by:** feed.html FEED BUTTON-HOST BOARD (prefix `fbuttonhostboard-`) + components.html LIBRARY BUTTON-HOST BOARD (prefix `libbuttonhostboard-`), FEED BUTTON-HOST BOARD POSTER (Idea #3582) atop both.

**Queued-next:** feed-status-filter on second registry status (registry still uniform 237/237 verified), or next platform in the live-feed rotation after Scoopz.
