# COMPONENT — picture-count

**What:** A plain count of the picture elements actually on the page it runs on. The script counts every picture element on that page and prints the classes counted from the page itself: total picture elements (picture), picture elements carrying a title attribute, and picture elements carrying a source child. It is a count of the page's picture elements only; it never claims anybody viewed one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1210 (Work Wave hourly); built Dec 19, 2026 (builder-update-20min round, following aside-count).

**Files:** `picture-count.html` (tokenized snippet + counting script) · `picture-count.css` (reference extract — live rules are the `.picture-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the picture cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the picture elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** picture-count is a client-side picture count for one page — it counts how many picture elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE PICTURE instance, prefix `pic-`) + feed.html (working FEED PICTURE instance, prefix `fpic-`). Banked Dec 19, 2026 and built/used Dec 19, 2026.

**Meter note:** no gap closes — picture-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the canvas-count component (a plain count of the canvas elements actually on the page it runs on, counted from the page itself; a count of the page's canvas elements only, never a claim anybody viewed or drew on one; saves/sends nothing). Idea #1236 banked in the surge.
