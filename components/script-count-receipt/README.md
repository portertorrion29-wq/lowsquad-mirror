# COMPONENT — script-count-receipt

**What:** A receipt strip counted only from the script-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody ran a script. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following section-count-receipt) as Idea #2121.

**Files:** `script-count-receipt.html` · `script-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE SCRIPT count instance (prefix `pscr-`) + PAGE SCRIPT RECEIPT instance (prefix `pscrrc-`, counting `pscr-`) + feed-counts.html FEED SCRIPT RECEIPT instance (prefix `fscrrc-`, counting the standing FEED SCRIPT instance `fscnt-`). Banked and used in the same round, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: style-count-receipt (Idea #2123, banked Dec 20, 2026).
