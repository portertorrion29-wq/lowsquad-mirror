# COMPONENT — source-count

**What:** A plain count of the source elements actually on the page it runs on. The script counts every source element on that page and prints the classes counted from the page itself: total source elements (source), source elements carrying a title attribute, and source elements carrying a src attribute. It is a count of the page's source elements only; it never claims anybody played one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the param-count README. Idea #1147 (banked in the surge).

**Files:** `source-count.html` (tokenized snippet + counting script) · `source-count.css` (reference extract — live rules are the `.source-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the source cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the source elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** source-count is a client-side source count for one page — it counts how many source elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE SOURCE instance, prefix `src-`) + feed.html (working FEED SOURCE instance, prefix `fsrc-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — source-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the track-count component (a plain count of the track elements actually on the page it runs on, counted from the page itself; a count of the page's track elements only, never a claim anybody read or used one; saves/sends nothing). Idea #1153 banked in the surge.
