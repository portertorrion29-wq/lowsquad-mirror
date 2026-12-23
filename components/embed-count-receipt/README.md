# COMPONENT — embed-count-receipt

**What:** A receipt strip counted only from the embed-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody opened an embed element. Saves nothing, sends nothing. Banked Dec 19, 2026 in the idea surge as Idea #1736 before building; built Dec 19, 2026 (builder-update-20min round, following iframe-count-receipt #1734).

**Files:** `embed-count-receipt.html` · `embed-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE EMBED RECEIPT instance (prefix `embrc-`, counting the PAGE EMBEDS instance `ec-` added the same run — the embed-count instance already standing on components-receipts.html is a separate page's instance and is never counted here) + feed-counts.html FEED EMBED RECEIPT instance (prefix `fembrc-`, counting the FEED EMBEDS instance `fec-` added the same run). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: object-count-receipt (Idea #1743).
