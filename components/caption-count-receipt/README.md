# COMPONENT — caption-count-receipt

**What:** A receipt strip counted only from the caption-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read a caption element. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following caption-class-count-receipt) as Idea #1861.

**Files:** `caption-count-receipt.html` · `caption-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE CAPTION RECEIPT instance (prefix `caprc-`, counting the PAGE CAPTION instance `cap-` already standing on that page) + feed-counts.html FEED CAPTION RECEIPT instance (prefix `fcaprc-`, counting the FEED CAPTION instance `fcap-` already standing on that page). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: cite-count-receipt (Idea #1868, banked Dec 20).
