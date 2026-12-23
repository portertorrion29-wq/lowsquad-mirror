# COMPONENT — feed-up-next

**What:** The UP NEXT rail for THE FEED — it tracks the card the visitor is on in one named shell and lists the next cards after it (badge + caption read from each card itself) as buttons that glide the river straight to that card. At the last card it says so plainly and offers the FIRST CARD door instead of wrapping silently. An IntersectionObserver over the shell keeps position in step with scrolling; a MutationObserver picks up cards the feed engine adds live; reduced-motion visitors get instant jumps. Banked Dec 21, 2026 (builder-capability-expansion-2h run) — a real live-feed capability, deliberately NOT another count/receipt recursion link.

**Files:** `feed-up-next.html` (tokenized snippet + rail script) · `feed-up-next.css` (reference extract — live rules in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** one shell per instance; titles and counts come from the shell's own cards only, never a viewing claim; saves nothing, sends nothing; never prints LIVE unverified; no phone numbers.

**Used by:** feed.html — FEED UP-NEXT instance (prefix `fun-`, shell `feedShell`, selector `section.feed-card2`, next 3) + components.html — LIBRARY UP-NEXT instance (prefix `libun-`, shell `libun-shell`, selector `.feed-up-next-demo-card` over a 4-card demo shelf) — banked and used in the same run, Dec 21, 2026. This run's live-feed capability gain: a scroller always sees what plays next and can jump the river without losing their place — the queue lane key-nav and prev/next did not cover.

**Meter note:** no gap closes — feed-up-next is a client-side pattern over cards already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: a feed-loop-guard / end-of-river door is NOT next (the rail already doors back to card 1); next real lane is a registry-driven feed-shelf for partner-doors.html from feed-data.json door entries.
