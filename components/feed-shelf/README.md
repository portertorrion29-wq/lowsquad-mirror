# COMPONENT — feed-shelf

**What:** A registry-driven shelf — reads the house feed registry (`feed-data.json`, same origin), groups entries by the platform string each entry itself carries, and renders ONE shelf card per platform from that platform's first entry in registry order: badge, title and hashtags read from the entry itself, door taken from the entry's own URLs (first button href, then sourceUrl, then embedSrc, then native src — never guessed). A platform with no URL in its entries gets a card with no door link, named in the status line.

**Files:** `feed-shelf.html` (tokenized snippet + shelf script) · `feed-shelf.css` (reference extract — live rules in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** registry facts only; never prints LIVE unverified; a shelf card never claims a remote player is alive; saves nothing, sends nothing off-origin; no phone numbers.

**Used by:** partner-doors.html — PARTNER FEED SHELF instance (prefix `pdshelf-`) + components.html — LIBRARY FEED SHELF instance (prefix `libfshelf-`) — banked and used Dec 21, 2026 (builder-update-20min round, Idea #2705; queued-next named by the feed-up-next run). This round's live-feed capability gain: partner doors stop being a static card wall — the registry itself shelves every partner platform, and the shelf stays true as the registry grows.

**Meter note:** no gap closes — feed-shelf is a client-side pattern over the house registry. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-shelf platform filter chips (Idea #2707) — visitor filters the shelf by platform, counted from the shelf itself.
