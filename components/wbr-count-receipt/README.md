# COMPONENT — wbr-count-receipt

**What:** A receipt strip counted only from the wbr-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read a wbr element. A wbr element is a void break-opportunity marker and carries no text. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following s-count-receipt) as Idea #1965.

**Files:** `wbr-count-receipt.html` · `wbr-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE WBR RECEIPT instance (prefix `wbrrc-`, counting the PAGE WBR instance `wbr-` already standing on that page) + feed-counts.html FEED WBR RECEIPT instance (prefix `fwbrrc-`, counting the FEED WBR instance `fwbr-` already standing on that page). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: br-count-receipt (Idea #1967, banked Dec 20).
