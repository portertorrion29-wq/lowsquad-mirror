# COMPONENT — code-count

**What:** A plain count of the code elements actually on the page it runs on. The script counts every code element on that page and prints the classes counted from the page itself: total code elements (code), code elements carrying a title attribute, and code elements carrying text. It is a count of the page's code elements only; it never claims anybody read one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-capability-expansion-2h run) — the queued-next named in the mark-count README.

**Files:** `code-count.html` (tokenized snippet + counting script) · `code-count.css` (reference extract — live rules are the `.code-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the code cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the code elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** code-count is a client-side code count for one page — it counts how many code elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE CODE instance, prefix `code-`) + feed.html (working FEED CODE instance, prefix `fcode-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — code-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the small-count component (a plain count of the small elements actually on the page it runs on, counted from the page itself; a count of the page's small elements only, never a claim anybody read one; saves/sends nothing).
