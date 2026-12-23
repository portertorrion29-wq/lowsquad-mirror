# COMPONENT — datalist-count-receipt

**What:** A receipt strip counted only from the datalist-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read or used one. Saves nothing, sends nothing. Built Dec 19, 2026 (builder-update-20min round, following datalist-count; Idea #1545).

**Files:** `datalist-count-receipt.html` · `datalist-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE DATALIST RECEIPT instance (prefix `dlrc-`) + feed.html FEED DATALIST RECEIPT instance (prefix `fdlrc-`). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: output-count-receipt (Idea #1551) in the same honest pattern.
