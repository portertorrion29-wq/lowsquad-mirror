# COMPONENT — caption-class-count-receipt

**What:** A receipt strip counted only from the caption-class-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody used a caption element. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following colgroup-count-receipt) as Idea #1859.

**Files:** `caption-class-count-receipt.html` · `caption-class-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE CAPTION-CLASS RECEIPT instance (prefix `ccaprc-`, counting the PAGE CAPTION (CLASS) instance `ccap-` already standing on that page) + feed-counts.html FEED CAPTION-CLASS RECEIPT instance (prefix `fccaprc-`, counting the FEED CAPTION (CLASS) instance `fccap-` already standing on that page). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: caption-count-receipt (Idea #1861, banked Dec 20).
