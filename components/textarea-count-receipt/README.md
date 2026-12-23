# COMPONENT — textarea-count-receipt

**What:** A receipt strip counted only from the textarea-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody typed in a textarea. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-capability-expansion-2h run, following select-count-receipt) as Idea #2057.

**Files:** `textarea-count-receipt.html` · `textarea-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE TEXTAREA count instance (prefix `ptarea-`) + PAGE TEXTAREA RECEIPT instance (prefix `ptarearc-`) + feed-counts.html FEED TEXTAREA RECEIPT instance (prefix `ftarearc-`, counting the standing FEED TEXTAREA instance `fta-`). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: label-count-receipt (Idea #2058, banked Dec 20, 2026).
