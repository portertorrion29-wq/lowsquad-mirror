# COMPONENT — style-count

**What:** A plain count of the style elements actually on the page it runs on. The script counts every style element on that page and prints the classes counted from the page itself: total style elements (style), style elements carrying a title attribute, and style elements carrying text. It is a count of the page's style elements only; it never claims anybody saw one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1266 (builder-update-20min round); built Dec 19, 2026 (builder-update-20min round, following script-count).

**Files:** `style-count.html` (tokenized snippet + counting script) · `style-count.css` (reference extract — live rules are the `.style-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the style cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the style elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** style-count is a client-side style count for one page — it counts how many style elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE STYLE instance, prefix `sty-`) + feed.html (working FEED STYLE instance, prefix `fsty-`). Banked Dec 19, 2026 and built/used Dec 19, 2026.

**Meter note:** no gap closes — style-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the link-count component (Idea #1277, a plain count of the link elements actually on the page it runs on, counted from the page itself; a count of the page's link elements only, never a claim anybody followed one; saves/sends nothing).
