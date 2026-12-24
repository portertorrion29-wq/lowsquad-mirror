# COMPONENT — feed-fallback-swap

**What:** A guarded player card that swaps itself for its verified door when the player does not answer — the river never shows a dead card. Reads feed-data.json, takes player entries carrying BOTH embedSrc and a verified sourceUrl (at bank time: 46 of 52 player entries, 241 registry entries total). If the iframe has not fired load within 9s, or fires error, the player area is replaced in place by a door card linking that entry's own sourceUrl; the status line counts swaps honestly. A TEST SWAP button forces the swap on the first card so the mechanism is provable on demand. Banked Dec 23, 2026, 21:34 MST (builder-capability-expansion-2h run).

**Files:** feed-fallback-swap.html · feed-fallback-swap.css (live rules in shared style.css).

**Honest limits:** a load event is wiring only, never a LIVE/playability claim; never LIVE unverified; saves/sends nothing; no phone numbers. Distinct from feed-health (detector/report) and feed-backup-coverage-board (coverage audit) — this component performs the swap at runtime.

**Used by:** feed.html FEED FALLBACK SWAP (prefix `ffswap-`) + components.html LIBRARY FALLBACK SWAP (prefix `libffswap-`), poster atop both.

**Queued-next:** feed-status-filter on a second registry status (registry still uniform verified), or wire the swapper into the main river cards in auto-feed.
