# COMPONENT — mirror-status

**What:** The honest tile-count board for THE MIRROR. It counts only the tiles in THE MIRROR's own `BANK` array on its own page, grouped by kind (iframe = official embed, video = house native file, door = honest one-tap door), plus the page's stage frames. Banked as Idea #2432 Dec 20, 2026; built Dec 20, 2026 (builder-update-20min round, 23:48 MST).

**Files:** `mirror-status.html` (tokenized snippet + count script) · `mirror-status.css` (reference extract — live `.mirror-status*` rules sit in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** page-only total, never a house-wide claim; never claims a remote player is alive; never prints LIVE unverified for the house. It reads only its own page, saves nothing, sends nothing, and carries no phone numbers.

**Used by:** mirror.html — MIRROR STATUS instance (prefix `ms-`, counting the page's own BANK + 1 stage frame) — banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes — mirror-status is a client-side honest-count pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the stage-status strip (Idea #2434).
