# COMPONENT — meta-count-receipt

**What:** A receipt strip counted only from the meta-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read a meta element. Saves nothing, sends nothing. Banked Dec 20, 2026 in the idea surge as Idea #1788 before building; built Dec 20, 2026 (builder-update-20min round, following slot-count-receipt #1781).

**Files:** `meta-count-receipt.html` · `meta-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE META RECEIPT instance (prefix `mrc-`, counting the PAGE META instance `meta-` already standing on that page) + feed-counts.html FEED META RECEIPT instance (prefix `fmrc-`, counting the FEED META instance `fmeta-` already standing on that page). Banked and used in the same round, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: title-count-receipt (Idea #1795).
