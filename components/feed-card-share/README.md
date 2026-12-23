# COMPONENT — feed-card-share

**What:** Per-card share for THE FEED — every river card carries its own door out. A client-side enhancer walks one named shell on its own page, reads each card's OWN first verified external door URL and its own title from the card itself, and attaches a share row to that card: official share intents only (X intent, Facebook sharer, WhatsApp) plus a COPY button that prints COPIED only after the clipboard write resolves (on failure it prints the URL to copy by hand). The house never posts for the visitor — the share opens in the visitor's own account. Banked as Idea #2601 Dec 21, 2026; built Dec 21, 2026 (builder-update-20min round) — the queued-next named by the feed-key-nav run (Idea #2591).

**Files:** `feed-card-share.html` (tokenized snippet + enhancer script) · `feed-card-share.css` (reference extract — live `.feed-card-share*` rules sit in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** one shell per instance; the status counts share rows attached FROM the shell's own cards only (X OF Y), never a share or view claim; a card with no verified external door gets no row and is counted as such; saves nothing, sends nothing; never prints LIVE unverified; no phone numbers.

**Used by:** feed.html — FEED CARD SHARE instance (prefix `fcs-`, shell `feedShell`, selector `section.feed-card2`) + components.html — LIBRARY CARD SHARE instance (prefix `libfcs-`, shell `libfcs-shell`, selector `.feed-card-share-demo-card` over a 3-card demo shelf whose doors are the house's verified TikTok profile, Linktree hub, and home base) — banked and used in the same run, Dec 21, 2026. Creative Surge poster: assets/feed-card-share-poster-2026-12-21.png (Idea #2602), wired atop both instances.

**Meter note:** no gap closes — feed-card-share is a client-side pattern over cards already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: mirror-card-share (Idea #2603) — the same enhancer pattern on THE MIRROR's tiles.
