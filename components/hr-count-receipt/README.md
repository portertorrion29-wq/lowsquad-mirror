# COMPONENT — hr-count-receipt

**What:** A receipt strip counted only from the hr-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read an hr element. An hr element is a void thematic-break marker and carries no text. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following br-count-receipt) as Idea #1974.

**Files:** `hr-count-receipt.html` · `hr-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE HR RECEIPT instance (prefix `hrrc-`, counting the PAGE HR instance `hr-` already standing on that page) + feed-counts.html FEED HR RECEIPT instance (prefix `fhrrc-`, counting the FEED HR instance `fhr-` already standing on that page). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: blockquote-count-receipt (Idea #1981, banked Dec 20).
