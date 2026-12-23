# COMPONENT — playlist

**What:** One native player fed by a walkable list of the house's OWN media files. Tapping a track loads it into the player and plays it; PREV / NEXT walk the list; when a clip reaches its natural end the player advances to the next track on its own — the play-through law (footage uninterrupted; a natural end glides forward, never a mid-footage cut). At the last track the player stops — no loop. The status line counts TRACK X OF Y from the track buttons themselves — never typed in ahead of the build. Banked Dec 18, 2026 (builder-capability-expansion-2h run #23) — the next capability after save-button (run #22, banked by the 20-minute round chain).

**Files:** `playlist.html` (tokenized snippet + player script) · `playlist.css` (reference extract — live rules are the `.playlist*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the list belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. Every track is a native `<button class="playlist-track" data-src="...">` whose `data-src` is a house file that actually lives in the build (the `feed/` clips) — QA verifies each file exists, like any other link. Own files only: no platform embeds, no ripped media, no guessed paths.
3. The player is a native `<video controls preload="none" playsinline>` — no player library, no framework. A track loads only when tapped or reached by play-through.
4. The part saves nothing, sends nothing, stores nothing, and never prints LIVE unverified — the clips are recordings from the house library and the status line says so.

**Honest scope (printed on the part):** playlist is an on-device list player for files the house itself hosts in the build — it does not fetch platform feeds, stream anything live, or publish. Live stays behind the guarded live-stage gate; the river's platform cards stay in feed.html. This part gives the river's native house clips (11 entries in feed-data.json) one walkable player instead of scattered single tags.

**Used by:** components.html (working HOUSE PLAYLIST instance, prefix `pl-` — four verified house clips from feed-data.json: MORNING MOVES `feed/morning-moves.mp4`, NIGHT OWL RADIO `feed/night-owl-radio.mp4`, PEER SUPPORT CLASS `feed/peer-support.mp4`, MAKING MOVES `feed/making-moves.mp4`) — this run's live-feed capability gain: THE FEED's native house clips now play through as one list, in place, inside the house. Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — playlist is a client-side player pattern over files already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the share-count receipt component (the 20-minute chain's named next after save-button — a receipt that counts a page's share-card instances from the pages themselves).
