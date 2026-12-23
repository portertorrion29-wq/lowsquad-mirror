# COMPONENT — input-element-count

**What:** A plain count of the input elements actually on the page it runs on — total / carrying a type attribute / carrying a class, counted from the page itself. Never a claim anybody typed in or submitted one. Saves nothing, sends nothing. Distinct from `input-count/` (#1060, total / title / type). Banked Dec 19, 2026 in the idea surge as Idea #1432 before building; built Dec 19, 2026 (builder-update-20min round, following button-count-receipt #1428).

**Files:** `input-element-count.html` · `input-element-count.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE INPUT ELEMENT instance (prefix `iel-`) + feed.html FEED INPUT ELEMENT instance (prefix `fiel-`) + live.html LIVE INPUT ELEMENT instance (prefix `liel-`) + games.html GAMES INPUT ELEMENT instance (prefix `giel-`). Banked and used in the same round, Dec 19, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: input-count-receipt (Idea #1436).
