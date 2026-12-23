# COMPONENT — feed-focus-mode

**What:** Cinema focus for THE FEED — one tap lights the card the visitor is on and dims the rest of the river in place, so the current card plays like a stage. An IntersectionObserver over the named shell tracks the current card and the light follows the scroll; a MutationObserver picks up cards the feed engine adds live. FOCUS OFF (the same button, or Esc while focus is on) restores every card — dimming is a class, never a removal: hidden is never deleted. The status line counts focus sessions from the toggles themselves and cards from the shell itself. Banked Dec 21, 2026 (builder-capability-expansion-2h run) — a real live-feed capability, deliberately NOT another count/receipt recursion link (the feed-shelf-filter receipt pass-11 chain named by the 20-min rounds is retired as this run's queued-next in its place).

**Files:** `feed-focus-mode.html` (tokenized snippet + focus script) · `feed-focus-mode.css` (reference extract — live rules in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** one shell per instance; the light follows the card most in view in that shell only; no view is claimed; saves nothing, sends nothing; never prints LIVE unverified; no phone numbers.

**Used by:** feed.html — FEED FOCUS instance (prefix `ffocus-`, shell `feedShell`, selector `section.feed-card2`) + components.html — LIBRARY FOCUS instance (prefix `libffocus-`, shell `libffocus-shell`, selector `.feed-focus-demo-card` over a 4-card demo shelf) — banked and used in the same run, Dec 21, 2026. This run's live-feed capability gain: the river gets a cinema mode — a scroller can drop the noise and watch one card at a time on a lit stage, a lane up-next / progress-rail / key-nav did not cover.

**Meter note:** no gap closes — feed-focus-mode is a client-side pattern over cards already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the next platform in the live-feed rotation after Scoopz, or a feed-density (compact/full) toggle if the rotation finds nothing new.
