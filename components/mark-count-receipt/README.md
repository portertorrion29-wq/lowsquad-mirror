# COMPONENT — mark-count-receipt

**What:** A receipt strip counted only from the mark-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read, noticed, or acted on a highlight. Saves nothing, sends nothing. Built Dec 19, 2026 (builder-update-20min round, following progress-count-receipt; Idea #1570).

**Files:** `mark-count-receipt.html` · `mark-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE MARK RECEIPT instance (prefix `markrc-`) + feed.html FEED MARK RECEIPT instance (prefix `fmarkrc-`). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: code-count-receipt (Idea #1572) in the same honest pattern.
