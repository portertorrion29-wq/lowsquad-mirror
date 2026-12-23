# COMPONENT — media-frame

**What:** A reusable responsive player frame for media the house hosts itself — native clips in `feed/`, the StreamYard intro, house audio. Banked Dec 17, 2026 (builder-capability-expansion-2h run #5) — attacks replacement-meter gap #4 (the paid builder's built-in media hosting/CDN).

**Files:** `media-frame.html` (tokenized snippet + self-healing slate script) · `media-frame.css` (reference extract — live rules are the `.media-frame*` section in shared `style.css`).

**Usage:**
1. Paste the snippet, replace every `{{TOKEN}}`. Give every instance its own `{{PREFIX}}`.
2. `{{SRC}}` must be a real file in the build — QA verifies the file exists before the instance ships. Own media only: platform content rides official embeds, never this frame.
3. Default playback: native controls, `preload="metadata"`, `playsinline`, no loop (play-through law). Muted autoplay only where a page's feed law already calls for it.
4. On error/stall the branded slate takes over — never a broken/black window — and the failure is logged in MANIFEST.md the same round.
5. Print the source line plainly. Honest staging: native .mp4s currently ship outside the public deploy drop, so a deployed-surface instance must ride a media-inclusive drop or say so — never print a player for a file the drop does not carry. No CDN is claimed until our own backend serves the live domain.

**Used by:** components.html (working HOUSE CLIP instance, prefix `mf-`, carrying `feed/morning-moves.mp4` — banked and used in the same run, Dec 17, 2026). Queued: feed-box native minis and the live-stage intro hold pull this frame instead of hand-rolled `<video>` tags.

**Meter note (honest):** this closes the own-media *player + hosting pattern* in the code build (files owned, framed, self-healing). Gap #4 narrows but stays open for the DBMG side's built-in CDN until our own backend serves the live domain natively.
