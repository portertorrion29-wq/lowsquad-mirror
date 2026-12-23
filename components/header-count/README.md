# COMPONENT — header-count

**What:** A plain count of the header elements actually on the page it runs on. The script counts every header element on that page and prints the classes counted from the page itself: total header elements (header), header elements carrying a title attribute, and header elements carrying text. It is a count of the page's header elements only; it never claims anybody read one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1206 (Work Wave hourly); built Dec 19, 2026 (builder-update-20min round, following main-count).

**Files:** `header-count.html` (tokenized snippet + counting script) · `header-count.css` (reference extract — live rules are the `.header-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the header cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the header elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** header-count is a client-side header count for one page — it counts how many header elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE HEADER instance, prefix `hdr-`) + feed.html (working FEED HEADER instance, prefix `fhdr-`). Banked Dec 19, 2026 and built/used Dec 19, 2026.

**Meter note:** no gap closes — header-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the footer-count component (a plain count of the footer elements actually on the page it runs on, counted from the page itself; a count of the page's footer elements only, never a claim anybody read one; saves/sends nothing). Idea #1207 banked in the surge.
