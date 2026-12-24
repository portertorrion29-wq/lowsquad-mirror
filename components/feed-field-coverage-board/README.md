# COMPONENT — feed-field-coverage-board

**What:** Registry entries counted per optional wiring field, counted from feed-data.json itself (241 entries at bank time: sourceUrl x216, doorTitle x162, doorDesc x162, buttons x162, doorStatus x138, kind x60, embedSrc x52, aspect x52, embedTitle x52, embedAllow x49, src x19, thumb x12, tkId x7, tkCite x7, profileUrl x1, backupId x0). Per field: true count + first 8 titles. Banked as Idea #3806 (builder-capability-expansion-2h run, Dec 23, 2026, 17:34 MST); poster Idea #3807.

**Why not feed-status-filter:** registry status still uniform (241/241 verified) — lands the first run the registry carries a second status.

**Files:** feed-field-coverage-board.html · feed-field-coverage-board.css (live rules in shared style.css).

**Honest limits:** registry facts only; a field count is what the registry prints, never a LIVE/reach/audience claim; backupId at 0 is printed plainly, never upgraded — no entry carries backup wiring yet, which stays on the protection ledger until a verified backup is wired; never LIVE unverified; saves/sends nothing; no phone numbers. Distinct from feed-backup-coverage-board (backupId presence by surface/type), feed-embed-host-board (embed hostname), feed-verified-date-board (verified date).

**Used by:** feed.html FEED FIELD-COVERAGE BOARD (prefix `ffieldcov-`) + components.html LIBRARY FIELD-COVERAGE BOARD (prefix `libfieldcov-`), poster atop both.

**Queued-next:** feed-status-filter on a second registry status (registry still uniform 241/241 verified), or the next platform in the live-feed rotation after Scoopz.
