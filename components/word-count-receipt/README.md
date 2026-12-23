# COMPONENT — word-count-receipt

**What:** A receipt strip counted only from the word-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read a word count. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following var-count-receipt) as Idea #2137.

**Files:** `word-count-receipt.html` · `word-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE WORD RECEIPT instance (prefix `pwrc-`, counting the standing PAGE WORDS instance `wc-`) + feed-counts.html FEED WORD count instance (prefix `fwc-`) & FEED WORD RECEIPT instance (prefix `fwcrc-`). Banked and used in the same round, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: noscript-count-receipt (Idea #2149, banked Dec 20, 2026).
