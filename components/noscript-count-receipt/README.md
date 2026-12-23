# COMPONENT — noscript-count-receipt

**What:** A receipt strip counted only from the noscript-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read a noscript count. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following word-count-receipt) as Idea #2149.

**Files:** `noscript-count-receipt.html` · `noscript-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE NOSCRIPT count instance (prefix `pnos-`) + PAGE NOSCRIPT RECEIPT instance (prefix `pnosrc-`) + feed-counts.html FEED NOSCRIPT RECEIPT instance (prefix `fnosrc-`, counting the standing FEED NOSCRIPT instance `fnos-`). Banked and used in the same round, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: optgroup-count-receipt (Idea #2155, banked Dec 20, 2026).
