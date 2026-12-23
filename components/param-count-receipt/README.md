# COMPONENT — param-count-receipt

**What:** A receipt strip counted only from the param-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody loaded or used a param element. Saves nothing, sends nothing. Banked Dec 19, 2026 in the idea surge as Idea #1754 before building; built Dec 19, 2026 (builder-update-20min run, following object-count-receipt #1743).

**Files:** `param-count-receipt.html` · `param-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE PARAM RECEIPT instance (prefix `prmrc-`, counting the PAGE PARAM instance `prm-` already standing on that page) + feed-counts.html FEED PARAM RECEIPT instance (prefix `fprmrc-`, counting the FEED PARAM instance `fprm-` already standing on that page). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: source-count-receipt (Idea #1756).
