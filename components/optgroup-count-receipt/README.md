# COMPONENT — optgroup-count-receipt

**What:** A receipt strip counted only from the optgroup-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read an optgroup count. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following noscript-count-receipt) as Idea #2155.

**Files:** `optgroup-count-receipt.html` · `optgroup-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE OPTGROUP count instance (prefix `pog-`) + PAGE OPTGROUP RECEIPT instance (prefix `pogrc-`) + feed-counts.html FEED OPTGROUP RECEIPT instance (prefix `fogrc-`, counting the standing FEED OPTGROUP instance `fog-`). Banked and used in the same round, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: input-element-count-receipt (Idea #2163, banked Dec 20, 2026).
