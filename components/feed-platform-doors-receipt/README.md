# COMPONENT — feed-platform-doors-receipt

**What:** A receipt card for the feed-platform-doors instances (Idea #2668): counts only the `feed-platform-doors` instances actually on the page it runs on, listed by box id, total for that page only. Banked as Idea #2670 Dec 21, 2026; built Dec 21, 2026 (builder-update-20min round).

**Files:** `feed-platform-doors-receipt.html` (tokenized snippet + count script) · `feed-platform-doors-receipt.css` (reference extract — live rules in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** never a house-wide total, never claims anybody opened a door or viewed a platform, never prints LIVE unverified; saves/sends nothing; no phone numbers.

**Used by:** feed.html — FEED PLATFORM DOORS RECEIPT instance (prefix `fpdoorsrc-`, counting the standing `fpdoors-` instance) and components.html — LIBRARY PLATFORM DOORS RECEIPT instance (prefix `libfpdoorsrc-`, counting the standing `libpdoors-` instance), with the FEED PLATFORM DOORS RECEIPT POSTER (Idea #2681) wired atop both — Dec 21, 2026.

**Meter note:** no gap closes. Remaining: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-platform-doors-receipt pass-2 card (Idea #2682).
