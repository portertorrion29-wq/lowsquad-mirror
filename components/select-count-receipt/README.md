# COMPONENT — select-count-receipt

**What:** A receipt strip counted only from the select-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody chose or submitted a selection. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following option-count-receipt) as Idea #2048.

**Files:** `select-count-receipt.html` · `select-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE SELECT count instance (prefix `psel-`) + PAGE SELECT RECEIPT instance (prefix `pselrc-`) + feed-counts.html FEED SELECT RECEIPT instance (prefix `fselrc-`, counting the standing FEED SELECT instance `fsel-`). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: textarea-count-receipt (Idea #2057, banked Dec 20, 2026).
