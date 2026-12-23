# COMPONENT — bdi-count-receipt

**What:** A receipt strip counted only from the bdi-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read or used one. Saves nothing, sends nothing. Built Dec 19, 2026 (builder-update-20min round, following bdi-count; Idea #1523).

**Files:** `bdi-count-receipt.html` · `bdi-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE BDI RECEIPT instance (prefix `bdirc-`) + feed.html FEED BDI RECEIPT instance (prefix `fbdirc-`). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: bdo-count (Idea #1528) in the same honest pattern.
