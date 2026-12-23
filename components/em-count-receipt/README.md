# COMPONENT — em-count-receipt

**What:** A receipt strip counted only from the em-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read an em element. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following dfn-count-receipt) as Idea #1893.

**Files:** `em-count-receipt.html` · `em-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE EM RECEIPT instance (prefix `emrc-`, counting the PAGE EM instance `em-` already standing on that page) + feed-counts.html FEED EM RECEIPT instance (prefix `femrc-`, counting the FEED EM instance `fem-` already standing on that page). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: b-count-receipt (Idea #1900, banked Dec 20).
