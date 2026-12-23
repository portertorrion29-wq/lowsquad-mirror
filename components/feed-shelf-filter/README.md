# COMPONENT — feed-shelf-filter

**What:** Platform filter chips for the feed-shelf — sits directly above a feed-shelf instance, reads the shelf cards that instance actually rendered (`.feed-shelf-card` elements in the target shelf row, each carrying `data-platform` from the shelf script itself), and builds ALL + one chip per platform counted from those cards. Tapping a chip shows only that platform's card (others hide in place — hidden is never deleted); ALL restores every card.

**Files:** `feed-shelf-filter.html` (tokenized snippet + filter script) · `feed-shelf-filter.css` (reference extract — live rules in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** chips and counts read from the shelf cards on its own page only; never a view or filter-use claim about anybody; saves nothing, sends nothing; never prints LIVE unverified; no phone numbers.

**Used by:** partner-doors.html — PARTNER FEED SHELF FILTER instance (prefix `pdfilter-`, drives shelf row `pdshelf-row`) + components.html — LIBRARY FEED SHELF FILTER instance (prefix `libfilter-`, drives shelf row `libfshelf-row`) — banked and used Dec 21, 2026 (builder-update-20min round, Idea #2707). Supporting change the same round: the feed-shelf script now stamps `data-platform` on every card it renders (component + both live instances), which is what the filter counts from. This round's live-feed capability gain: the partner shelf is now filterable by platform, counted from the shelf itself.

**Meter note:** no gap closes — feed-shelf-filter is a client-side pattern over the shelf's own rendered cards. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-shelf platform filter receipt — pass 1 card (Idea #2712, banked by the Work Wave 30-min run).
