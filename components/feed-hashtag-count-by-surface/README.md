# COMPONENT — feed-hashtag-count-by-surface

**What:** Distinct hashtags counted per surface (river / cards / world), counted from feed-data.json itself (241 entries at bank time: river 84 entries / 168 distinct tags / 474 total, cards 130 / 199 distinct / 633 total, world 27 / 60 distinct / 135 total). Per surface: true distinct-tag count + top 8 tags by count. Banked as Idea #3758 (Work Wave Hourly, Dec 23, 2026); built Dec 23, 2026 builder-update-20min round 16:01 MST; poster Idea #3765.

**Files:** feed-hashtag-count-by-surface.html · feed-hashtag-count-by-surface.css (live rules in shared style.css).

**Honest limits:** registry facts only; a hashtag count is what the registry prints, never a reach/engagement/LIVE/audience claim; never LIVE unverified; saves/sends nothing; no phone numbers. Distinct from feed-hashtag-leaderboard (house-wide tag counts) and feed-hashtag-fullset-board (full tag sets per entry).

**Used by:** feed.html FEED HASHTAG-COUNT BY SURFACE (prefix `fhtagbysurface-`) + components.html LIBRARY HASHTAG-COUNT BY SURFACE (prefix `libhtagbysurface-`), poster atop both.

**Queued-next:** feed-status-filter on a second registry status (registry still uniform 241/241 verified), or the next platform in the live-feed rotation after Scoopz.
