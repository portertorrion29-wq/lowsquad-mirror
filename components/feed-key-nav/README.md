# COMPONENT — feed-key-nav

**What:** Keyboard navigation for THE FEED — the river walked by keys, staying inside the house. J / ArrowDown = next card, K / ArrowUp = previous, Home = first, End = last, over the cards of one named shell on the page it runs on. Keys are ignored while typing in a field, with a modifier held, or while a dialog is open. Position (CARD X OF Y) is counted from the cards themselves and kept in step by an IntersectionObserver over the same shell, so keys and scrolling never disagree. Reduced-motion visitors get instant jumps. Banked as Idea #2591 Dec 21, 2026; built Dec 21, 2026 (builder-capability-expansion-2h run) — a real live-feed capability, deliberately NOT another count/receipt recursion link (the feed-hashtag-filter receipt pass-8 chain is retired as queued-next in its place).

**Files:** `feed-key-nav.html` (tokenized snippet + key script) · `feed-key-nav.css` (reference extract — live rules in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** one shell per instance; counts are the shell's own cards only, never a viewing claim; saves nothing, sends nothing; never prints LIVE unverified; no phone numbers.

**Used by:** feed.html — FEED KEY-NAV instance (prefix `fkn-`, shell `feedShell`, selector `section.feed-card2`) + components.html — LIBRARY KEY-NAV instance (prefix `libkn-`, shell `libkn-shell`, selector `.feed-key-nav-demo-card` over a 3-card demo shelf) — banked and used in the same run, Dec 21, 2026. This run's live-feed capability gain: the river is fully walkable by keyboard — the accessibility lane the button-only river-nav did not cover.

**Meter note:** no gap closes — feed-key-nav is a client-side pattern over cards already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: feed-card-share — per-card share/copy doors on each river card from the registry's own verified door URLs (official share intents only).
