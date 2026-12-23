# COMPONENT — section-count-receipt

**What:** A receipt strip counted only from the section-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read a section. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-capability-expansion-2h run, following picture-count-receipt) as Idea #2110.

**Files:** `section-count-receipt.html` · `section-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE SECTION RECEIPT instance (prefix `psecrc-`, counting the standing PAGE SECTIONS instance `sc-`) + feed-counts.html FEED SECTION RECEIPT instance (prefix `fsecrc-`, counting the standing FEED SECTIONS instance `fsc-`). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: script-count-receipt (Idea #2111, banked Dec 20, 2026).
