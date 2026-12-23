# COMPONENT — ul-count-receipt

**What:** A receipt strip counted only from the ul-count instances actually present on the page it runs on — listed by box id, total for that page only; never a house-wide total, never a claim anybody read or used one. Saves nothing, sends nothing. Built Dec 19, 2026 (builder-capability-expansion-2h run, following ul-count #1452).

**Files:** `ul-count-receipt.html` · `ul-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE UL RECEIPT instance (prefix `ulrc-`) + feed.html FEED UL RECEIPT instance (prefix `fulrc-`). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: a new plain count or receipt in the same honest pattern.
