# COMPONENT — option-count-receipt

**What:** A receipt strip counted only from the option-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody chose an option. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following legend-count-receipt) as Idea #2046.

**Files:** `option-count-receipt.html` · `option-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE OPTION count instance (prefix `popt-`) + PAGE OPTION RECEIPT instance (prefix `poptrc-`) + feed-counts.html FEED OPTION RECEIPT instance (prefix `foptrc-`, counting the standing FEED OPTION instance `fopt-`). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: select-count-receipt (Idea #2048, banked Dec 20, 2026).
