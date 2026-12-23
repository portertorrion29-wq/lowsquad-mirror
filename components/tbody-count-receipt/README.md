# COMPONENT — tbody-count-receipt

**What:** A receipt strip counted only from the tbody-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read a table body element. Saves nothing, sends nothing. Banked Dec 19, 2026 in the idea surge as Idea #1685 before building; built Dec 19, 2026 (builder-update-20min round, following thead-count-receipt #1679).

**Files:** `tbody-count-receipt.html` · `tbody-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE TBODY RECEIPT instance (prefix `tbodrc-`) + feed-counts.html FEED TBODY RECEIPT instance (prefix `ftbodrc-`). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: tfoot-count-receipt (Idea #1691, banked in the surge this run).
