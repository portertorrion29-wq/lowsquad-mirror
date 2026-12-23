# COMPONENT — form-count-receipt

**What:** A receipt strip counted only from the form-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody used a form, filled, submitted, or sent anything, and it never reads any field value. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following fieldset-count-receipt) as Idea #2027.

**Files:** `form-count-receipt.html` · `form-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE FORM RECEIPT instance (prefix `formrc-`, counting the standing PAGE FORMS instance `fc-`) + feed-counts.html FEED FORM count instance (prefix `fform-`) + FEED FORM RECEIPT instance (prefix `fformrc-`). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: legend-count-receipt (Idea #2034, banked Dec 20, 2026).
