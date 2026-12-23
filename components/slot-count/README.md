# COMPONENT — slot-count

**What:** A plain count of the slot elements actually on the page it runs on. The script counts every slot element on that page and prints the classes counted from the page itself: total slot elements (slot), slot elements carrying a title attribute, and slot elements carrying a name attribute. It is a count of the page's slot elements only; it never claims anybody used one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 in the idea surge as Idea #1165 (the queued-next named in the template-count README); built Dec 19, 2026 (builder-update-20min round).

**Files:** `slot-count.html` (tokenized snippet + counting script) · `slot-count.css` (reference extract — live rules are the `.slot-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the slot cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the slot elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** slot-count is a client-side slot count for one page — it counts how many slot elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE SLOT instance, prefix `slot-`) + feed.html (working FEED SLOT instance, prefix `fslot-`). Banked Dec 18, 2026 and built/used Dec 19, 2026.

**Meter note:** no gap closes — slot-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the dialog-count component (a plain count of the dialog elements actually on the page it runs on, counted from the page itself; a count of the page's dialog elements only, never a claim anybody opened one; saves/sends nothing). Idea #1171 banked in the surge.
