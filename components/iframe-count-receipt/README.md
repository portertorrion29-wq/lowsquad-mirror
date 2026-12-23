# COMPONENT — iframe-count-receipt

**What:** A receipt strip counted only from the iframe-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody viewed anything through an iframe element. Saves nothing, sends nothing. Banked Dec 19, 2026 in the idea surge as Idea #1734 before building; built Dec 19, 2026 (builder-update-20min round, following audio-count-receipt #1727).

**Files:** `iframe-count-receipt.html` · `iframe-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE IFRAME RECEIPT instance (prefix `ifrrc-`) + feed-counts.html FEED IFRAME RECEIPT instance (prefix `fifrrc-`). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: embed-count-receipt (Idea #1736).
