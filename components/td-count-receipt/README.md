# COMPONENT — td-count-receipt

**What:** A receipt strip counted only from the td-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read a table cell element. Saves nothing, sends nothing. Banked Dec 19, 2026 in the idea surge as Idea #1705 before building; built Dec 19, 2026 (builder-update-20min round, following tr-count-receipt #1703).

**Files:** `td-count-receipt.html` · `td-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE TD RECEIPT instance (prefix `tdrc-`) + feed-counts.html FEED TD RECEIPT instance (prefix `ftdrc-`). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: th-count-receipt (banked in the surge as the next rung after this one).
