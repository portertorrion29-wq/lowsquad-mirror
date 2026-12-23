# COMPONENT — base-count

**What:** A plain count of the base elements actually on the page it runs on. The script counts every base element on that page and prints the classes counted from the page itself: total base elements (base), base elements carrying a title attribute, and base elements carrying an href attribute. It is a count of the page's base elements only; it never claims anybody used one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1300 (builder-capability-expansion-2h run); built Dec 19, 2026 (builder-update-20min round, following title-count).

**Files:** `base-count.html` (tokenized snippet + counting script) · `base-count.css` (reference extract — live rules are the `.base-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the base cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the base elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** base-count is a client-side base-element count for one page — it counts how many base elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE BASE instance, prefix `bas-`) + feed.html (working FEED BASE instance, prefix `fbas-`). Banked Dec 19, 2026 and built/used Dec 19, 2026.

**Meter note:** no gap closes — base-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the area-count component (Idea #1301, a plain count of the area elements actually on the page it runs on, counted from the page itself; a count of the page's area elements only, never a claim anybody used one; saves/sends nothing).
