# COMPONENT — feed-verified-filter-receipt

**What:** The verified-date filter, receipted — pass 1. Counts only the `feed-verified-filter` instances actually on the page it runs on, listed by box id, total for that page only. Banked as Idea #3158 Dec 22, 2026; built Dec 22, 2026 (builder-update-20min round, 03:01 MST).

**Files:** `feed-verified-filter-receipt.html` (tokenized snippet + count script) · `feed-verified-filter-receipt.css` (reference extract — live rules in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** never a house-wide total, never claims anybody used the filter or viewed a card, never prints LIVE unverified; saves/sends nothing; no phone numbers.

**Used by:** feed.html — FEED VERIFIED FILTER RECEIPT instance (prefix `fverifiedrc-`, counting the standing `fverified-` instance) and components.html — LIBRARY VERIFIED FILTER RECEIPT instance (prefix `libfverifiedrc-`, counting the standing `libfverified-` instance), with the FEED VERIFIED FILTER RECEIPT POSTER (Idea #3164) wired atop both — Dec 22, 2026.

**Meter note:** no gap closes. Remaining: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-verified-filter receipt pass-2 card (Idea #3165), or feed-status-filter the first run the registry carries a second status, or the next platform in the live-feed rotation after Scoopz.
