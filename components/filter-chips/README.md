# COMPONENT — filter-chips

**What:** The in-place shelf filter — a chip row that filters a shelf of cards in place: tap a chip, only matching cards show; tap ALL, the whole shelf is back. Banked Dec 17, 2026 (builder-capability-expansion-2h run #9) — the queued-next capability named on components.html since capability run #8 (section-stacker).

**Files:** `filter-chips.html` (tokenized snippet + filter script) · `filter-chips.css` (reference extract — live rules are the `.filter-chips*` section in shared `style.css`).

**Usage:**
1. Paste the snippet, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}` and `{{STORAGE_KEY}}`.
2. Fill `{{CHIPS}}` with the shelf's real lanes — `[{tag:"all",label:"ALL"}, …]` — the `all` chip is required and first. Chip counts are counted from the items themselves at load; the part invents no numbers.
3. Mark every shelf item with `data-filter-tags="tag1 tag2"` (lowercase, space-separated; an item can ride several chips).
4. Filtering sets the `hidden` attribute — filtered-out cards stay in the DOM. Hide is never delete. The status line always prints the true SHOWING X OF Y and the active filter; an empty match prints an honest empty line, never a faked card.
5. The visitor's chip choice saves only on their own device (localStorage); SHOW ALL / RESET clears it.

**Honest scope (printed on the part):** the filter changes this visitor's view on this device only. It never publishes, never deletes, and never changes the shelf for anyone else.

**Used by:** components.html (working FEED FILTER instance, prefix `filter-`, storage key `lowsquad-filter-feed-v1` — a six-card feed shelf: Scoopz newest post, YouTube uploads playlist, TikTok newest verified post, Spotify show, house clip, Kick player door; chips ALL / SCOOPZ / YOUTUBE / TIKTOK / SPOTIFY / HOUSE / LIVE ROOMS; banked and used in the same run, Dec 17, 2026). This is also this run's live-feed capability gain: THE FEED's lead sources are now filterable by platform in place, on-device.

**Meter note:** no gap closes — filter-chips is a client-side filtering pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the lightbox component.
