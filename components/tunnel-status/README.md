# COMPONENT — tunnel-status

**What:** The honest state strip for THE TUNNEL. It counts and lists only the tunnel-state rows actually present on its own page (elements with class `tunnel-state`), grouped by `data-state`: authorized / up-on-box / blocked-on-box / not-claimed. Banked as Idea #2399 Dec 20, 2026; built Dec 20, 2026 (builder-update-20min round, 23:48 MST).

**Files:** `tunnel-status.html` (tokenized snippet + count script) · `tunnel-status.css` (reference extract — live `.tunnel-status*` rules sit in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** page-only total, never a house-wide claim; never prints a public radio/chat URL that does not play publicly; never prints LIVE unverified. It reads only its own page, saves nothing, sends nothing, and carries no phone numbers.

**Used by:** tunnel.html — TUNNEL STATUS instance (prefix `ts-`, counting the page's 4 standing state rows: ts-authorized, ts-up-on-box, ts-blocked-on-box, ts-not-claimed) — banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes — tunnel-status is a client-side honest-state pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the feed-freshness component (Idea #2406).
