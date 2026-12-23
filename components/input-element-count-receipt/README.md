# COMPONENT — input-element-count-receipt

**What:** A receipt strip counted only from the input-element-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read an input-element count. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-capability-expansion-2h run, following optgroup-count-receipt) as Idea #2163. Distinct from `input-count-receipt/`, which receipts the combined .input-element-count + .input-count family.

**Files:** `input-element-count-receipt.html` · `input-element-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE INPUT-ELEMENT count instance (prefix `piel-`) + PAGE INPUT-ELEMENT RECEIPT instance (prefix `pielrc-`) + feed-counts.html FEED INPUT-ELEMENT RECEIPT instance (prefix `fielrc-`, counting the standing FEED INPUT-ELEMENT instance `fiel-`). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: link-element-count-receipt (Idea #2174, banked Dec 20, 2026).
