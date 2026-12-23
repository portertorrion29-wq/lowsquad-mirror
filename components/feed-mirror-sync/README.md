# COMPONENT — feed-mirror-sync

**What:** Both rivers, one registry date. THE FEED and THE MIRROR both read the one house feed registry (`feed-data.json`, same-origin). This stamp fetches that registry and prints the single shared generated date beside the page's own river name and its own freshness age (the newest verified entry's age in days, counted on load) — so no page can look fresher than the shared source. Banked as Idea #2453 Dec 21, 2026; built Dec 21, 2026 (builder-update-20min round).

**Files:** `feed-mirror-sync.html` (tokenized snippet + registry script) · `feed-mirror-sync.css` (reference extract — live `.feed-mirror-sync*` rules sit in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** registry-only facts, never a house-wide claim beyond the registry; never claims a remote player is alive; never prints LIVE unverified. It reads only the house registry file, saves nothing, sends nothing, and carries no phone numbers.

**Used by:** feed.html — FEED SYNC instance (prefix `fsync-`, river THE FEED) and mirror.html — MIRROR SYNC instance (prefix `msync-`, river THE MIRROR), with the FEED–MIRROR SYNC POSTER (Idea #2454) wired atop both instances — banked and used in the same run, Dec 21, 2026.

**Meter note:** no gap closes — feed-mirror-sync is a client-side honest-state pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-mirror sync receipt (Idea #2455).
