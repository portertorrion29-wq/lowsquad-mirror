# COMPONENT — button-element-count-receipt

**What:** A receipt strip counted only from the button-element-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody pressed a button. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-capability-expansion-2h run, following video-count-receipt) as Idea #2006.

**Files:** `button-element-count-receipt.html` · `button-element-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE BUTTON-ELEMENT RECEIPT instance (prefix `berc-`, counting that page's PAGE BUTTON-ELEMENT count instance `btnel-` added in the same run) + feed-counts.html FEED BUTTON-ELEMENT RECEIPT instance (prefix `fberc-`, counting the FEED BUTTON count instance `fbtn-` standing on that page). Banked and used in the same run, Dec 20, 2026. Distinct from `button-count-receipt/` (#1428), which receipts the same instance class on components.html + feed.html under its own name and prefixes.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: dialog-count-receipt (Idea #2017, banked Dec 20, 2026).
