# COMPONENT — base-count-receipt

**What:** A receipt strip counted only from the base-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody used a base element. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following title-count-receipt) as Idea #1833.

**Files:** `base-count-receipt.html` · `base-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE BASE RECEIPT instance (prefix `basrc-`, counting the PAGE BASE instance `bas-` already standing on that page) + feed-counts.html FEED BASE RECEIPT instance (prefix `fbasrc-`, counting the FEED BASE instance `fbas-` already standing on that page). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: col-count-receipt (Idea #1840, banked Dec 20).
