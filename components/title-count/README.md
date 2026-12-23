# COMPONENT — title-count

**What:** A plain count of the title elements actually on the page it runs on. The script counts every title element on that page and prints the classes counted from the page itself: total title elements (title), title elements carrying a title attribute, and title elements carrying text. It is a count of the page's title elements only; it never claims anybody read one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1289 (queued-next named in the meta-count README); built Dec 19, 2026 (builder-capability-expansion-2h run, following meta-count).

**Files:** `title-count.html` (tokenized snippet + counting script) · `title-count.css` (reference extract — live rules are the `.title-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the title cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the title elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** title-count is a client-side title-element count for one page — it counts how many title elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE TITLE instance, prefix `tit-`) + feed.html (working FEED TITLE instance, prefix `ftit-`). Banked Dec 19, 2026 and built/used Dec 19, 2026.

**Meter note:** no gap closes — title-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the base-count component (Idea #1300, a plain count of the base elements actually on the page it runs on, counted from the page itself; a count of the page's base elements only, never a claim anybody used one; saves/sends nothing).
