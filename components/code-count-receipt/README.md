# COMPONENT — code-count-receipt

**What:** Receipt strip counted only from code-count instances on the page it runs on — listed by box id, page total only. Never house-wide, never claims anybody read/copied/ran code. Saves/sends nothing. Built Dec 19, 2026 (builder-update-20min, following mark-count-receipt; Idea #1572).

**Files:** `code-count-receipt.html` · `code-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE CODE RECEIPT (prefix `coderc-`) + feed.html FEED CODE RECEIPT (prefix `fcoderc-`). Same run, Dec 19, 2026.

**Meter note:** no gap closes. Meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: time-count-receipt (Idea #1587).
