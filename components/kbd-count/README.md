# COMPONENT — kbd-count

**What:** A plain count of the kbd elements actually on the page it runs on. The script counts every kbd element on that page and prints the classes counted from the page itself: total kbd elements (kbd), kbd elements carrying a title attribute, and kbd elements carrying text. It is a count of the page's kbd elements only; it never claims anybody read or pressed one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-capability-expansion-2h run) — the queued-next named in the dfn-count README.

**Files:** `kbd-count.html` (tokenized snippet + counting script) · `kbd-count.css` (reference extract — live rules are the `.kbd-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the keyboard cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the kbd elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** kbd-count is a client-side kbd count for one page — it counts how many kbd elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE KEYS instance, prefix `kbd-`) + feed.html (working FEED KEYS instance, prefix `fkbd-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — kbd-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the samp-count component (a plain count of the samp elements actually on the page it runs on, counted from the page itself; a count of the page's samp elements only, never a claim anybody read one; saves/sends nothing).
