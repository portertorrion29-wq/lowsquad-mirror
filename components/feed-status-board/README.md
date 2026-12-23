# COMPONENT — feed-status-board

**What:** Registry statuses counted from feed-data.json itself (241 entries at bank time, uniform status 'verified' 241/241, verified-date split 2026-12-17 x179 / 2026-12-16 x53 / 2026-12-22 x7 / 2026-12-23 x1 / 2026-12-18 x1). Per status: true entry count + verified dates by count. Banked as Idea #3771 (builder-update-20min round, Dec 23, 2026 16:21 MST); poster Idea #3772.

**Files:** feed-status-board.html · feed-status-board.css (live rules in shared style.css).

**Honest limits:** registry facts only; the registry carries ONE status today, so the board states there is no second status to filter on and invents none — this closes the long-queued 'feed-status-filter on a second registry status' line honestly instead of faking a filter. Never a LIVE/reach/audience claim; never LIVE unverified; saves/sends nothing; no phone numbers.

**Used by:** feed.html FEED STATUS BOARD (prefix `fstatusboard-`) + components.html LIBRARY STATUS BOARD (prefix `libfstatusboard-`), poster atop both.

**Queued-next:** the next platform in the live-feed rotation after Scoopz, or a fresh feed capability the rotation names.
