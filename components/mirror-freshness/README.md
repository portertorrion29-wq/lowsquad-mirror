# COMPONENT — mirror-freshness

**What:** THE MIRROR river's own stale stamp. It fetches the house feed registry (`feed-data.json`, same-origin — the same registry THE FEED reads) and prints only what the registry itself carries: its generated date, its entry count, and the newest + oldest verified dates among its entries — plus the age in days of the newest verified entry, counted against the day the page is viewed. Banked as Idea #2408 Dec 20, 2026; built Dec 21, 2026 (builder-update-20min round).

**Files:** `mirror-freshness.html` (tokenized snippet + registry script) · `mirror-freshness.css` (reference extract — live `.mirror-freshness*` rules sit in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** registry-only facts, never a house-wide claim beyond the registry; never claims a remote player is alive; never prints LIVE unverified. It reads only the house registry file, saves nothing, sends nothing, and carries no phone numbers.

**Used by:** mirror.html — MIRROR FRESHNESS instance (prefix `mf-`, data `feed-data.json`) with the MIRROR FRESHNESS POSTER (Idea #2452) wired atop it — banked and used in the same run, Dec 21, 2026.

**Meter note:** no gap closes — mirror-freshness is a client-side honest-state pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-mirror sync stamp (Idea #2453).
