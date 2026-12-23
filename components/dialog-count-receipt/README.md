# COMPONENT — dialog-count-receipt

**What:** A receipt strip counted only from the dialog-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody opened a dialog. Saves nothing, sends nothing. Built Dec 20, 2026 (home-base-build-advance-daily run, following button-element-count-receipt) as Idea #2017.

**Files:** `dialog-count-receipt.html` · `dialog-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE DIALOG count instance (prefix `dlgc-`) + PAGE DIALOG RECEIPT instance (prefix `dgrc-`) + feed-counts.html FEED DIALOG RECEIPT instance (prefix `fdgrc-`, counting the standing FEED DIALOG instance `fdlg-`). Banked and used in the same run, Dec 20, 2026. (A duplicate instance pair added by the 09:41 builder-update round the same morning was removed that round; this README restored to the daily run's prefixes.)

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: door-count-receipt (Idea #2018, banked Dec 20, 2026).
