# COMPONENT — i-count-receipt

**What:** A receipt strip counted only from the i-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read an i element. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following b-count-receipt) as Idea #1912.

**Files:** `i-count-receipt.html` · `i-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE I RECEIPT instance (prefix `irc-`, counting the PAGE I instance `i-` already standing on that page) + feed-counts.html FEED I RECEIPT instance (prefix `firc-`, counting the FEED I instance `fi-` already standing on that page). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: small-count-receipt (Idea #1914, banked Dec 20).
