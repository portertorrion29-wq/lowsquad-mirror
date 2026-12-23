# COMPONENT — cite-count-receipt

**What:** A receipt strip counted only from the cite-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read or verified a cite element. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following caption-count-receipt) as Idea #1868.

**Files:** `cite-count-receipt.html` · `cite-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE CITE RECEIPT instance (prefix `citrc-`, counting the PAGE CITE instance `cite-` already standing on that page) + feed-counts.html FEED CITE RECEIPT instance (prefix `fcitrc-`, counting the FEED CITE instance `fcite-` already standing on that page). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: q-count-receipt (Idea #1874, banked Dec 20).
