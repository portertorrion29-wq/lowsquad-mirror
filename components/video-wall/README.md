# COMPONENT — video-wall

**What:** The playing-tile grid — a wall of tiles that PLAY in place instead of sitting as posters or links. Each tile is one whole-card door: a badge, a playing video (or an official platform player iframe in the same shell), and a label with a lime sub-line. This is the visual-first pattern Torrion ordered Dec 20, 2026 ("make it to where the videos are playing… VIDEO ENTERTAINMENT") and the PLAYING-PLAYERS REBUILD shipped hand-rolled on index/live/feed/cards the same day — banked here Dec 20, 2026 (builder-capability-expansion-2h run, 21:34 MST) so every later round pulls it from the library instead of re-inventing it. This run BREAKS the count/receipt recursion chain on purpose: the wall is a real feed capability, not another counter.

**Files:** `video-wall.html` (tokenized snippet) · `video-wall.css` (reference extract — the live `.vwall`/`.vtile` rules already sit in shared `style.css`, Dec 20, 2026 section; this part adds NO new CSS and never forks them).

**Usage:**
1. Paste the snippet where the wall belongs, replace every `{{TOKEN}}`.
2. Every tile's `src` is a house file that actually lives in the build (QA verifies each file exists, like any other link) or a platform's OFFICIAL player URL with a verified ID. Own files + official players only — no ripped media, no guessed IDs.
3. Tiles carry `autoplay muted loop playsinline preload="metadata"` and `poster="assets/ceo-face-poster-v2.jpg"` — the exact rebuild pattern. Whole tile is the door (`<a class="vtile">`).
4. HONEST STATES ONLY: a tile never prints LIVE unverified. Recordings say PLAYING NOW / HOUSE CLIP; a platform that is not live carries its intro slate labeled INTRO PLAYING. The guarded live-stage gate still owns every real LIVE claim.
5. The part saves nothing, sends nothing, stores nothing, and carries no phone numbers.

**Used by:** index.html (THE VIDEO WALL, 12 tiles) · live.html (THE LIVE WALL, 16 tiles) · feed.html (GLOBAL LIVE WALL + STREET FILES, 24 tiles) · cards.html (THE PLAYING WALL, 14 tiles) — all Dec 20, 2026 rebuild instances — PLUS components.html (LIBRARY VIDEO WALL instance, 4 verified house clips, banked-and-used this run) — this run's live-feed capability gain: the library page itself now carries THE FEED's house clips playing in place, proving the banked part builds a real wall.

**Meter note:** no gap closes — video-wall is a client-side playing-grid pattern over files and official players already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: a feed-health component (dead-card detector over feed-data.json — flags any river entry whose file/embed target no longer resolves, so the river never shows a dead card).
