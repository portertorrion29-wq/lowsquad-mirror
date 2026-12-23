# COMPONENT — dfn-count-receipt

**What:** A receipt strip counted only from the dfn-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read or learned a definition from a dfn element. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following q-count-receipt) as Idea #1887.

**Files:** `dfn-count-receipt.html` · `dfn-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE DFN RECEIPT instance (prefix `dfnrc-`, counting the PAGE DFN instance `dfn-` already standing on that page) + feed-counts.html FEED DFN RECEIPT instance (prefix `fdfnrc-`, counting the FEED DFN instance `fdfn-` already standing on that page). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: em-count-receipt (Idea #1893, banked Dec 20).
