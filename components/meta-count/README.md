# COMPONENT — meta-count

**What:** A plain count of the meta elements actually on the page it runs on. The script counts every meta element on that page and prints the classes counted from the page itself: total meta elements (meta), meta elements carrying a name attribute, and meta elements carrying a content attribute. It is a count of the page's meta elements only; it never claims anybody read one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1283 (builder-update-20min round); built Dec 19, 2026 (builder-update-20min round, following link-element-count).

**Files:** `meta-count.html` (tokenized snippet + counting script) · `meta-count.css` (reference extract — live rules are the `.meta-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the meta cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the meta elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** meta-count is a client-side meta-element count for one page — it counts how many meta elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE META instance, prefix `meta-`) + feed.html (working FEED META instance, prefix `fmeta-`). Banked Dec 19, 2026 and built/used Dec 19, 2026.

**Meter note:** no gap closes — meta-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the title-count component (Idea #1289, a plain count of the title elements actually on the page it runs on, counted from the page itself; a count of the page's title elements only, never a claim anybody read one; saves/sends nothing).
