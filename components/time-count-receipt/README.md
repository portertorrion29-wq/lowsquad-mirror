# COMPONENT — time-count-receipt

**What:** A receipt strip counted only from the time-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read or used a time element. Saves nothing, sends nothing. Banked Dec 19, 2026 in the idea surge as Idea #1587 before building; built Dec 19, 2026 (builder-update-20min round, following time-count #871).

**Files:** `time-count-receipt.html` · `time-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE TIME RECEIPT instance (prefix `tmrc-`) + feed.html FEED TIME RECEIPT instance (prefix `ftmrc-`), with a new feed.html FEED TIMES instance (prefix `ftm-`) so the river page carries a time-count instance of its own to receipt. Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: details-count-receipt (Idea #1593, banked in the surge this run).
