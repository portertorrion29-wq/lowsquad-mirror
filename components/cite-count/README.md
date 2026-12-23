# COMPONENT — cite-count

**What:** A plain count of the cite elements actually on the page it runs on. The script counts every cite element on that page and prints the classes counted from the page itself: total cite elements (cite), cite elements carrying text, and cite elements inside a blockquote element. It is a count of the page's cite elements only; it never claims anybody read or verified a source. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the abbr-count README. Idea #901 banked in the idea surge before building.

**Files:** `cite-count.html` (tokenized snippet + counting script) · `cite-count.css` (reference extract — live rules are the `.cite-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the citation cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the cite elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** cite-count is a client-side cite count for one page — it counts how many cite elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE CITATIONS instance, prefix `cite-`) + feed.html (working FEED CITATIONS instance, prefix `fcite-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — cite-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the q-count component (a plain count of the q elements actually on the page it runs on, counted from the page itself; a count of the page's q elements only, never a claim anybody read one; saves/sends nothing).
