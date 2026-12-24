# COMPONENT — feed-health (v2)

**What:** The dead-card detector for THE FEED. Fetches `feed-data.json` (same origin) and checks: (1) structure — id + title, no duplicate ids, status verified; (2) target — at least one of native `src`, official `embedSrc`, `sourceUrl`, door buttons; (3) native files — relative house targets HEAD-probed same-origin, failures flagged by id in the open, never silently hidden. **v2 (Dec 23, 2026, builder-capability-expansion-2h 19:34 MST) adds poster/thumb probing** (every relative `thumb` probed alongside `src`) **and a working instance on feed.html itself** — v1 lived only on the library page; the detector now rides the river it protects.

**Files:** `feed-health.html` (tokenized snippet + check script) · `feed-health.css` (reference extract — live `.feed-health*` rules in shared `style.css`, v2 section Dec 23, 2026). Poster: `assets/feed-health-v2-board-poster-2026-12-23.png`.

**Honest limits (printed in the part):** cross-origin embeds checked structurally only (present + https) — never claimed alive; never LIVE unverified; reads only the house registry; HEAD probes go to our own origin only; saves/sends nothing; no phone numbers.

**Server-side twin (Dec 23, 2026 run):** 241 entries, 0 duplicate ids, 0 entries with no target, 19/19 native src + 12/12 thumbs present on disk, 241/241 status verified — so the queued feed-status-filter stays deferred honestly (registry still uniform).

**Used by:** components.html FEED HEALTH instance (prefix `fh-`, v1, Dec 20, 2026) + **feed.html FEED HEALTH v2 instance (prefix `fheal-`) + components.html LIBRARY instance (prefix `libfheal-`), both banked-and-used this run** — this run's live-feed capability gain: THE FEED audits itself in the visitor's browser and names any dead house card or poster in the open.

**Meter note:** no gap closes — client-side detector over the registry already in the build. Remaining: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-status-filter on a second registry status, or the next platform in the live-feed rotation after Scoopz.
