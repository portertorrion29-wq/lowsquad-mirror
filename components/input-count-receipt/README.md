# COMPONENT — input-count-receipt

**What:** A receipt strip counted only from the input-count instances actually present on the page it runs on. The script scans the page for `.input-element-count` and `.input-count` instances, lists each by box id, and prints the total for that page only. It never prints a house-wide total and never claims anybody typed in or submitted one. It saves nothing and sends nothing. Banked Dec 19, 2026 in the idea surge as Idea #1436 before building; built Dec 19, 2026 (builder-update-20min round, following input-element-count #1432).

**Files:** `input-count-receipt.html` (tokenized snippet + counting script) · `input-count-receipt.css` (reference extract — live rules are the `.input-count-receipt*` section in shared `style.css`).

**Used by:** components.html (working PAGE INPUT RECEIPT instance, prefix `irc-`) + feed.html (working FEED INPUT RECEIPT instance, prefix `firc-`). Banked and used in the same round, Dec 19, 2026.

**Meter note:** no gap closes — input-count-receipt is a client-side receipt pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: li-count (Idea #1443).
