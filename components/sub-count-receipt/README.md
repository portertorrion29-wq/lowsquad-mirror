# COMPONENT — sub-count-receipt

**What:** A receipt strip counted only from the sub-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read a sub element. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following strong-count-receipt) as Idea #1928.

**Files:** `sub-count-receipt.html` · `sub-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE SUB RECEIPT instance (prefix `subrc-`, counting the PAGE SUB instance `sub-` already standing on that page) + feed-counts.html FEED SUB RECEIPT instance (prefix `fsubrc-`, counting the FEED SUB instance `fsub-` already standing on that page). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: sup-count-receipt (banked Dec 20, 2026 in the idea surge as the next unreceipted rung standing after sub in the library sequence).
