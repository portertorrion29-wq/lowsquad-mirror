# COMPONENT — iframe-count

**What:** A plain count of the iframe elements actually on the page it runs on. The script counts every iframe element on that page and prints the classes counted from the page itself: total iframe elements (iframe), iframe elements carrying a title attribute, and iframe elements carrying a src attribute. It is a count of the page's iframe elements only; it never claims anybody viewed anything through one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1253 (builder-update-20min round); built Dec 19, 2026 (builder-update-20min round, following audio-count).

**Files:** `iframe-count.html` (tokenized snippet + counting script) · `iframe-count.css` (reference extract — live rules are the `.iframe-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the iframe cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the iframe elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** iframe-count is a client-side iframe count for one page — it counts how many iframe elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE IFRAME instance, prefix `ifr-`) + feed.html (working FEED IFRAME instance, prefix `fifr-`). Banked Dec 19, 2026 and built/used Dec 19, 2026.

**Meter note:** no gap closes — iframe-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the noscript-count component (Idea #1254, a plain count of the noscript elements actually on the page it runs on, counted from the page itself; a count of the page's noscript elements only, never a claim anybody read one; saves/sends nothing).
