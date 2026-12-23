# COMPONENT — canvas-count

**What:** A plain count of the canvas elements actually on the page it runs on. The script counts every canvas element on that page and prints the classes counted from the page itself: total canvas elements (canvas), canvas elements carrying a title attribute, and canvas elements carrying text. It is a count of the page's canvas elements only; it never claims anybody viewed or drew on one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1236 (builder-update-20min round); built Dec 19, 2026 (builder-update-20min round, following picture-count).

**Files:** `canvas-count.html` (tokenized snippet + counting script) · `canvas-count.css` (reference extract — live rules are the `.canvas-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the canvas cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the canvas elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** canvas-count is a client-side canvas count for one page — it counts how many canvas elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE CANVAS instance, prefix `can-`) + feed.html (working FEED CANVAS instance, prefix `fcan-`). Banked Dec 19, 2026 and built/used Dec 19, 2026.

**Meter note:** no gap closes — canvas-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the audio-count component (a plain count of the audio elements actually on the page it runs on, counted from the page itself; a count of the page's audio elements only, never a claim anybody listened to one; saves/sends nothing). Idea #1242 banked in the surge.
