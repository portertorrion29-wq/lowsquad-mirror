# COMPONENT — slot-count-receipt

**What:** A receipt strip counted only from the slot-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody used a slot element. Saves nothing, sends nothing. Banked Dec 20, 2026 in the idea surge as Idea #1781 before building; built Dec 20, 2026 (builder-update-20min round, following template-count-receipt #1769).

**Files:** `slot-count-receipt.html` · `slot-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE SLOT RECEIPT instance (prefix `slrc-`, counting the PAGE SLOT instance `slot-` already standing on that page) + feed-counts.html FEED SLOT RECEIPT instance (prefix `fslrc-`, counting the FEED SLOT instance `fslot-` already standing on that page). Banked and used in the same round, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: a new plain count or receipt in the same honest pattern.
