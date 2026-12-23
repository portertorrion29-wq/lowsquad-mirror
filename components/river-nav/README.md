# COMPONENT — river-nav

**What:** Prev/next navigation for a snap-scroll river shell, with a true CARD X OF Y position line counted from the cards actually in that shell. IntersectionObserver tracks the card most in view; buttons scroll inside the same shell (stay-inside). Respects prefers-reduced-motion. Saves nothing, sends nothing, never prints LIVE unverified.

**Files:** `river-nav.html` · `river-nav.css` (reference extract — live rules in shared `style.css`).

**Used by:** feed.html FEED RIVER NAV instance (prefix `frivnav-`, shell `feedShell`) + components.html DEMO RIVER NAV instance (prefix `rivnav-`, shell `rivnav-demo`). Banked and used in the same run, Dec 19, 2026 (builder-capability-expansion-2h, 19:34 MST).

**Live-feed gain:** THE FEED gains keyboard/touch-friendly card-by-card navigation on top of free scroll — visitors who cannot swipe comfortably can still walk the whole river card by card, and the position line is always true for the shell on screen.

**Meter note:** no gap closes. Remaining meter: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: a new honest capability in the same pattern (aside-count-receipt remains queued from the count family).
