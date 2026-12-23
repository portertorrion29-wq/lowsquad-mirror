# COMPONENT — link-element-count-receipt

**What:** A receipt strip counted only from the link-element-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read a link-element count. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following input-element-count-receipt) as Idea #2174 (first banked as Idea #2109). Distinct from `link-count-receipt/`, which receipts the link-count (a[href] anchor) family. With this build, every *-count component in the library (108) carries its own *-count-receipt — the receipt family is complete.

**Files:** `link-element-count-receipt.html` · `link-element-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE LINK-ELEMENT count instance (prefix `plnk-`) + PAGE LINK-ELEMENT RECEIPT instance (prefix `plnkrc-`) + feed-counts.html FEED LINK-ELEMENT RECEIPT instance (prefix `flnkrc-`, counting the standing FEED LINK ELEMENTS instance `flnk-`). Banked and used in the same round, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: link-element family poster (Idea #2175, built same round) — then a new plain count or receipt in the same honest pattern.
