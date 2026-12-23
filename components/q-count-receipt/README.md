# COMPONENT — q-count-receipt

**What:** A receipt strip counted only from the q-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read or quoted a q element. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following cite-count-receipt) as Idea #1874.

**Files:** `q-count-receipt.html` · `q-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE Q RECEIPT instance (prefix `qrc-`, counting the PAGE Q instance `q-` already standing on that page) + feed-counts.html FEED Q RECEIPT instance (prefix `fqrc-`, counting the FEED Q instance `fq-` already standing on that page). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: dfn-count-receipt (Idea #1887, banked Dec 20).
