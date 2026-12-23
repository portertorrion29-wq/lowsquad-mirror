# COMPONENT — feed-freshness

**What:** The river's own stale stamp. It fetches the house feed registry (`feed-data.json`, same-origin) and prints only what the registry itself carries: its generated date, its entry count, and the newest + oldest verified dates among its entries — plus the age in days of the newest verified entry, counted against the day the page is viewed. Banked as Idea #2406 Dec 20, 2026; built Dec 21, 2026 (builder-update-20min round).

**Files:** `feed-freshness.html` (tokenized snippet + registry script) · `feed-freshness.css` (reference extract — live `.feed-freshness*` rules sit in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** registry-only facts, never a house-wide claim beyond the registry; never claims a remote player is alive; never prints LIVE unverified. It reads only the house registry file, saves nothing, sends nothing, and carries no phone numbers.

**Used by:** feed.html — FEED FRESHNESS instance (prefix `ff-`, data `feed-data.json`) — banked and used in the same run, Dec 21, 2026.

**Meter note:** no gap closes — feed-freshness is a client-side honest-state pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: mirror-freshness (Idea #2408) — the same stale stamp carried onto mirror.html.
