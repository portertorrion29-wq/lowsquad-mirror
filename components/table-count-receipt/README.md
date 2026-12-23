# COMPONENT — table-count-receipt

**What:** A receipt strip counted only from the table-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read a table element. Saves nothing, sends nothing. Banked Dec 19, 2026 in the idea surge as Idea #1668 before building; built Dec 19, 2026 (builder-update-20min round, following list-count-receipt #1662).

**Files:** `table-count-receipt.html` · `table-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE TABLE RECEIPT instance (prefix `tblrc-`) + feed-counts.html FEED TABLES instance (prefix `ftc-`) and FEED TABLE RECEIPT instance (prefix `ftblrc-`). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: thead-count-receipt (Idea #1679, banked in the surge this run).
