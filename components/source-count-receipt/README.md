# COMPONENT — source-count-receipt

**What:** A receipt strip counted only from the source-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody played a source element. Saves nothing, sends nothing. Banked Dec 19, 2026 in the idea surge as Idea #1756 before building; built Dec 20, 2026 (builder-update-20min run, following param-count-receipt #1754).

**Files:** `source-count-receipt.html` · `source-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE SOURCE RECEIPT instance (prefix `srcrc-`, counting the PAGE SOURCE instance `src-` already standing on that page) + feed-counts.html FEED SOURCE RECEIPT instance (prefix `fsrcrc-`, counting the FEED SOURCE instance `fsrc-` already standing on that page). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: track-count-receipt.
