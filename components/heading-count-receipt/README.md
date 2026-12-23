# COMPONENT — heading-count-receipt

**What:** A receipt strip counted only from the heading-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read a heading. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following landmark-count-receipt) as Idea #2076.

**Files:** `heading-count-receipt.html` · `heading-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE HEADING RECEIPT instance (prefix `phcrc-`, counting the standing PAGE HEADINGS instance `hc-`) + feed-counts.html FEED HEADING RECEIPT instance (prefix `fhcrc-`, counting the standing FEED HEADINGS instance `fhc-`). Banked and used in the same round, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: image-count-receipt (Idea #2083, banked Dec 20, 2026).
