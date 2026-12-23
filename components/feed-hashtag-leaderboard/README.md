# COMPONENT — feed-hashtag-leaderboard

**What:** Every distinct single hashtag in the house registry ranked by how many entries carry it, counted from feed-data.json itself (240 entries / 1,252 placements / 371 distinct tags at bank time; #LOWSQUAD on 226 entries; 270 tags on exactly 1 entry; 19 tags on 10+ entries). Top 25 ranked with true counts; the rest counted as one honest long-tail band. Banked Dec 23, 2026 as Idea #3690 (builder-update-20min round, 00:21 MST); poster Idea #3691.

**Files:** feed-hashtag-leaderboard.html · feed-hashtag-leaderboard.css (live rules in shared style.css).

**Honest limits:** registry facts only; a tag count is a spread printed on entries, never a reach/view/leak-out claim; never LIVE unverified; saves/sends nothing; no phone numbers. Distinct from feed-hashtag-fullset-board (complete sets), feed-hashtag-board (every tag unranked), feed-hashtag-depth-board (tags-per-entry).

**Used by:** feed.html FEED HASHTAG LEADERBOARD (prefix `fhashtagboard-`) + components.html LIBRARY HASHTAG LEADERBOARD (prefix `libhashtagboard-`), FEED HASHTAG LEADERBOARD POSTER atop both.

**Queued-next:** feed-status-filter on second registry status (registry still uniform 240/240 verified), or next platform in the live-feed rotation after Scoopz.
