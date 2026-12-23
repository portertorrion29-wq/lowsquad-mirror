# COMPONENT — track-count

**What:** A plain count of the track elements actually on the page it runs on. The script counts every track element on that page and prints the classes counted from the page itself: total track elements (track), track elements carrying a title attribute, and track elements carrying a src attribute. It is a count of the page's track elements only; it never claims anybody read or used one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-capability-expansion-2h run) — the queued-next named in the source-count README. Idea #1153 (banked in the surge).

**Files:** `track-count.html` (tokenized snippet + counting script) · `track-count.css` (reference extract — live rules are the `.track-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the track cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the track elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** track-count is a client-side track count for one page — it counts how many track elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE TRACK instance, prefix `trk-`) + feed.html (working FEED TRACK instance, prefix `ftrk-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — track-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the template-count component (a plain count of the template elements actually on the page it runs on, counted from the page itself; a count of the page's template elements only, never a claim anybody used one; saves/sends nothing). Idea #1159 banked in the surge.
