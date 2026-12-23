# COMPONENT — br-count-receipt

**What:** A receipt strip counted only from the br-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read a br element. A br element is a void line-break marker and carries no text. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following wbr-count-receipt) as Idea #1967.

**Files:** `br-count-receipt.html` · `br-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE BR RECEIPT instance (prefix `brrc-`, counting the PAGE BR instance `br-` already standing on that page) + feed-counts.html FEED BR RECEIPT instance (prefix `fbrrc-`, counting the FEED BR instance `fbr-` already standing on that page). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: hr-count-receipt (Idea #1974, banked Dec 20).
