# COMPONENT — video-count

**What:** A plain count of the video and audio players actually on the page it runs on. The script counts every video and audio player (`video` / `audio` elements) on that page and prints the classes counted from the page itself — total players, video players, audio players, and players carrying a source (a `src` on the player or a `source` child). It is a count of the page's players only; it never claims anybody played one, watched anything, or went anywhere. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round, capability run #32) — the queued-next named in the image-count README. Idea #802 banked in the idea surge before building.

**Files:** `video-count.html` (tokenized snippet + counting script) · `video-count.css` (reference extract — live rules are the `.video-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the player cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the players actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** video-count is a client-side player count for one page — it counts how many video and audio players that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE PLAYERS instance, prefix `vc-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — video-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the embed-count component (a plain count of the embedded frames actually on the page it runs on, counted from the page itself; a count of the page's embeds only, never a claim anybody opened or watched one; saves/sends nothing).
