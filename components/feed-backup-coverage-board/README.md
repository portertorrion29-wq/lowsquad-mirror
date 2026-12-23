# COMPONENT — feed-backup-coverage-board

**What:** The house registry audited for banked backup coverage, counted from feed-data.json itself: at bank time 0 of 233 entries carry a verified `backupId`; the 233 uncovered entries group by their own type (door 161 / player 59 / native 12 / widget 1), first 8 listed per type, true totals in each heading. Banked Dec 22, 2026 (builder-capability-expansion-2h, 19:34 MST).

**Files:** feed-backup-coverage-board.html · feed-backup-coverage-board.css (live rules in shared style.css).

**Honest limits:** registry facts only; a backup counts only when the registry itself records a verified backupId — never an invented ID or guessed mirror; never LIVE unverified; saves/sends nothing; no phone numbers. Distinct from feed-health, feed-mirror-sync, feed-trail-dedupe.

**Used by:** feed.html FEED BACKUP COVERAGE BOARD (prefix `fbackupcoverageboard-`) + components.html LIBRARY BACKUP COVERAGE BOARD (prefix `libbackupcoverageboard-`), FEED BACKUP COVERAGE BOARD POSTER atop both.

**Queued-next:** assign verified backups to player entries first (the 59 players are the river's dead-card risk), or feed-status-filter on second registry status (registry still uniform 233/233 verified), or next platform in the live-feed rotation after Scoopz.
