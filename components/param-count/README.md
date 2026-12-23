# COMPONENT — param-count

**What:** A plain count of the param elements actually on the page it runs on. The script counts every param element on that page and prints the classes counted from the page itself: total param elements (param), param elements carrying a title attribute, and param elements carrying a name attribute. It is a count of the page's param elements only; it never claims anybody loaded or used one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the object-count README. Idea #1141 (banked in the surge).

**Files:** `param-count.html` (tokenized snippet + counting script) · `param-count.css` (reference extract — live rules are the `.param-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the param cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the param elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** param-count is a client-side param count for one page — it counts how many param elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE PARAM instance, prefix `prm-`) + feed.html (working FEED PARAM instance, prefix `fprm-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — param-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the source-count component (a plain count of the source elements actually on the page it runs on, counted from the page itself; a count of the page's source elements only, never a claim anybody played one; saves/sends nothing). Idea #1147 banked in the surge.
