# COMPONENT — audio-count-receipt

**What:** A receipt strip counted only from the audio-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody listened to an audio element. Saves nothing, sends nothing. Banked Dec 19, 2026 in the idea surge as Idea #1727 before building; built Dec 19, 2026 (builder-update-20min round, following th-count-receipt #1711).

**Files:** `audio-count-receipt.html` · `audio-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE AUDIO RECEIPT instance (prefix `audrc-`) + feed-counts.html FEED AUDIO RECEIPT instance (prefix `faudrc-`). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: a new plain count or receipt in the same honest pattern.
