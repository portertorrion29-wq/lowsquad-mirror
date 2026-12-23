# COMPONENT — feed-hashtag-board

**What:** The Hashtag Spread scoreboard for the house feed registry. It reads the house feed registry (`feed-data.json`, same origin) once, counts — from the `hashtags` array each entry itself carries — how many entries carry each hashtag, and ranks every distinct hashtag, most entries first (first 25, true totals in the status line). At bank time: 233 entries, 358 distinct hashtags, top tag #LOWSQUAD on 219 entries. Banked Dec 22, 2026 (builder-update-20min round, 09:21 MST) as Idea #3312 — a real feed capability.

**Why this round, not the status filter:** the queued feed-status-filter was checked again first — the registry's `status` field is still uniform, all 233 entries "verified", so a status filter would ship one chip and filter nothing; named honestly here, the status filter lands the first run the registry carries a second status.

**Files:** `feed-hashtag-board.html` (tokenized snippet + board script) · `feed-hashtag-board.css` (reference extract — live `.feed-hashtag-board*` rules sit in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** a count is derived from registry fields, never a claim about reach, views, or engagement on any platform; never prints LIVE unverified; saves nothing, sends nothing off-origin, carries no phone numbers. Distinct from `feed-hashtag-filter` on purpose: that filter lists the entries under one tapped tag; this board ranks the tags themselves.

**Used by:** feed.html — FEED HASHTAG BOARD instance (prefix `ftagboard-`) + components.html — LIBRARY HASHTAG BOARD instance (prefix `libtagboard-`) — banked and used in the same run, Dec 22, 2026, with the FEED HASHTAG BOARD POSTER (Idea #3313) wired atop both instances.

**Meter note:** no gap closes — feed-hashtag-board is a client-side board pattern over the registry already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-status-filter the first run the registry carries a second status, or the next platform in the live-feed rotation after Scoopz.
