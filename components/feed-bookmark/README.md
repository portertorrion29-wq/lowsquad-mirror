# COMPONENT — feed-bookmark

**What:** Save one river card to your own shelf — on your device only. Reads the house feed registry (`feed-data.json`, same origin, cache-bypassed), lists its entries in registry order, and lets the visitor SAVE TO MY SHELF on any of the first 8 listed entries. Entry ids + titles are kept ONLY in the visitor's own browser storage (key `lowsquad-feed-bookmarks-v1`, an array) and count only after a matching read-back. The shelf lists only what that device saved, counted from the shelf itself; REMOVE takes one card off, CLEAR MY SHELF empties it — update, never delete: the registry entry itself is untouched. Banked as Idea #2553 Dec 21, 2026; built Dec 21, 2026 (builder-update-20min round) — the queued-next named by the feed-resume run (Idea #2551), the pair to feed-resume: resume remembers where you stopped, the bookmark shelf is what a member keeps.

**Files:** `feed-bookmark.html` (tokenized snippet + shelf script) · `feed-bookmark.css` (reference extract — live rules in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** device-only shelf — a new device or cleared storage starts empty; the shelf count is counted from the shelf itself, never a viewing, reading, or popularity claim; registry facts only, never a remote-player-alive claim; never prints LIVE unverified; sends nothing anywhere; no phone numbers.

**Used by:** feed.html — FEED BOOKMARK instance (prefix `fbk-`, data `feed-data.json`) + components.html — LIBRARY BOOKMARK instance (prefix `libfbk-`, data `feed-data.json`) — banked and used in the same round, Dec 21, 2026. This round's live-feed capability gain: a visitor keeps the river cards they mean to come back to, with the shelf living only on their own device.

**Meter note:** no gap closes — feed-bookmark is a client-side pattern over the registry already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-bookmark-receipt — a receipt card for these instances (Idea #2557, banked Dec 21, 2026, Work Wave).
