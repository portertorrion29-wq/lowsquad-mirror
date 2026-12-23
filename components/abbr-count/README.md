# COMPONENT — abbr-count

**What:** A plain count of the abbr elements actually on the page it runs on. The script counts every abbr element on that page and prints the classes counted from the page itself: total abbr elements (abbr), abbr elements carrying a title attribute, and abbr elements carrying text. It is a count of the page's abbr elements only; it never claims anybody read or expanded one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the address-count README. Idea #900 banked in the idea surge before building.

**Files:** `abbr-count.html` (tokenized snippet + counting script) · `abbr-count.css` (reference extract — live rules are the `.abbr-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the abbreviation cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the abbr elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** abbr-count is a client-side abbr count for one page — it counts how many abbr elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE ABBREVIATIONS instance, prefix `abbr-`) + feed.html (working FEED ABBREVIATIONS instance, prefix `fabbr-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — abbr-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the cite-count component (a plain count of the cite elements actually on the page it runs on, counted from the page itself; a count of the page's cite elements only, never a claim anybody read one; saves/sends nothing).
