# COMPONENT \u2014 dialog-count

**What:** A plain count of the dialog elements actually on the page it runs on. The script counts every dialog element on that page and prints the classes counted from the page itself: total dialog elements (dialog), dialog elements carrying a title attribute, and dialog elements carrying an open attribute. It is a count of the page's dialog elements only; it never claims anybody opened one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1171 (the queued-next named in the slot-count README); built Dec 19, 2026 (builder-update-20min round).

**Files:** `dialog-count.html` (tokenized snippet + counting script) \u00b7 `dialog-count.css` (reference extract \u2014 live rules are the `.dialog-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the dialog cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the dialog elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** dialog-count is a client-side dialog count for one page \u2014 it counts how many dialog elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE DIALOG instance, prefix `dgc-`) + feed.html (working FEED DIALOG instance, prefix `fdlg-`). Banked Dec 19, 2026 and built/used Dec 19, 2026.

**Meter note:** no gap closes \u2014 dialog-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the details-count component (a plain count of the details elements actually on the page it runs on, counted from the page itself; a count of the page's details elements only, never a claim anybody opened one; saves/sends nothing). Idea #1177 banked in the surge.
