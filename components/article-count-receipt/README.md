# COMPONENT — article-count-receipt

**What:** A receipt strip counted only from the article-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read an article element. Saves nothing, sends nothing. Banked Dec 19, 2026 in the idea surge as Idea #1656 before building; built Dec 19, 2026 (builder-update-20min round, following aside-count-receipt #1645).

**Files:** `article-count-receipt.html` · `article-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE ARTICLE RECEIPT instance (prefix `artrc-`) + feed.html FEED ARTICLES instance (prefix `fac-`) and FEED ARTICLE RECEIPT instance (prefix `fartrc-`). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: list-count-receipt (Idea #1662, banked in the surge this run).
