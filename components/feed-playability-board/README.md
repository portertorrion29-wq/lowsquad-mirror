# COMPONENT — feed-playability-board

**What:** The Mirror Doctrine scoreboard for the house feed registry. It reads the house feed registry (`feed-data.json`, same origin) once, groups entries by the `platform` string each entry itself carries, and for each platform counts — from the entries' own fields — PLAY IN PLACE (`embedSrc`, `src`, or `tkId` present) vs DOOR ONLY (none of those fields). One row per platform, most entries first (first 25, true totals in the status line), plus the house totals. At bank time: 58 platforms, 233 entries, 71 play in place, 162 door only. Banked Dec 22, 2026 (builder-update-20min round, 09:01 MST) as Idea #3305 — a real feed capability.

**Why this round, not pass-19:** the queued feed-verified-filter receipt pass-19 card (Idea #3289) is RETIRED in this component's favor — the same call as Dec 21, 13:41, when the pass-11 chain was retired for feed-density-toggle. Receipts of receipts add no visitor capability; a per-platform playability board does: it shows the crew and the visitor which platforms actually play inside the house and which stay honest slate + door platforms (the Feed-Hub honest-blocked list, made countable).

**Files:** `feed-playability-board.html` (tokenized snippet + board script) · `feed-playability-board.css` (reference extract — live `.feed-playability-board*` rules sit in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** a play-in-place count is derived from registry fields, never a claim the remote player answered just now; never prints LIVE unverified; saves nothing, sends nothing off-origin, carries no phone numbers. Distinct from `feed-play-mode-filter` on purpose: that filter splits the WHOLE registry by play mode; this board splits it PER PLATFORM.

**Used by:** feed.html — FEED PLAYABILITY BOARD instance (prefix `fplayboard-`) + components.html — LIBRARY PLAYABILITY BOARD instance (prefix `libplayboard-`) — banked and used in the same run, Dec 22, 2026, with the FEED PLAYABILITY BOARD POSTER (Idea #3306) wired atop both instances.

**Meter note:** no gap closes — feed-playability-board is a client-side board pattern over the registry already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-status-filter the first run the registry carries a second status, or the next platform in the live-feed rotation after Scoopz.
