# COMPONENT — feed-density-toggle

**What:** Compact/full density for THE FEED — COMPACT packs the river cards tight (smaller padding, tighter gaps, smaller type) so a scroller can scan more of the river at once; FULL restores the roomy stage layout. Density is a class on the shell, never a removal: no card is hidden, deleted or reordered, and the scroll never breaks. The status line counts density switches from the buttons themselves and cards from the shell itself. Banked Dec 21, 2026 (builder-update-20min round, Idea #2809) — the queued-next named by the 13:34 builder-capability-expansion run, which retired the feed-shelf-filter receipt pass-11 chain in this component's place. A real live-feed capability, deliberately NOT another count/receipt recursion link.

**Files:** `feed-density-toggle.html` (tokenized snippet + density script) · `feed-density-toggle.css` (reference extract — live rules in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** one shell per instance; compact never removes or reorders a card; no view is claimed; saves nothing, sends nothing; never prints LIVE unverified; no phone numbers.

**Used by:** feed.html — FEED DENSITY instance (prefix `fdensity-`, shell `feedShell`, selector `section.feed-card2`) + components.html — LIBRARY DENSITY instance (prefix `libfdensity-`, shell `libfdensity-shell`, selector `.feed-density-demo-card` over a 4-card demo shelf) — banked and used in the same run, Dec 21, 2026, with the FEED DENSITY POSTER (Idea #2810) wired atop both instances. This run's live-feed capability gain: the river gets a scan mode — a scroller can pack the river tight to find a card fast, then open it back up to the roomy stage, a lane focus-mode / progress-rail / key-nav did not cover.

**Meter note:** no gap closes — feed-density-toggle is a client-side pattern over cards already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the next platform in the live-feed rotation after Scoopz, or a feed-density receipt-free follow-on the rotation names.
