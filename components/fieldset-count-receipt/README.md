# COMPONENT — fieldset-count-receipt

**What:** A receipt strip counted only from the fieldset-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody used a fieldset. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following door-count-receipt) as Idea #2020.

**Files:** `fieldset-count-receipt.html` · `fieldset-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE FIELDSET count instance (prefix `fsc-`) + PAGE FIELDSET RECEIPT instance (prefix `frc-`) + feed-counts.html FEED FIELDSET RECEIPT instance (prefix `ffrc-`, counting the standing FEED FIELDSET instance `ffs-`). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: form-count-receipt (Idea #2027, banked Dec 20, 2026).
