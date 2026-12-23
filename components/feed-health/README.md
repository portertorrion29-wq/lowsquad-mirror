# COMPONENT — feed-health

**What:** The dead-card detector for THE FEED. It fetches the house feed registry (`feed-data.json`, same origin) and checks every entry the way QA checks it by hand: (1) structure — id + title present, no duplicate ids, status reads verified; (2) target — every entry carries at least one target (native `src`, official `embedSrc`, `sourceUrl`, or door buttons); (3) native files — every relative house target is probed with a same-origin HEAD request, and any target that does not answer OK is flagged by id on the page, never silently hidden. Banked Dec 20, 2026 (builder-capability-expansion-2h run, 23:34 MST) as the queued-next named by the video-wall run — a real feed capability, continuing the break from the count/receipt recursion chain.

**Files:** `feed-health.html` (tokenized snippet + check script) · `feed-health.css` (reference extract — live `.feed-health*` rules sit in shared `style.css` as one dated section).

**Honest limits (printed in the part itself):** cross-origin embeds are checked structurally only (present + https) — the part never claims a remote platform player is alive, and never prints LIVE unverified. It reads only the house registry, saves nothing, sends nothing (HEAD probes go to our own origin only), and carries no phone numbers.

**Server-side twin (this run's audit):** the same checks run by hand over the registry at build time — 233 entries, all marked verified, 0 duplicate ids, 0 entries with no target, 12/12 native house files present on disk, all relative door/embed targets present. The client instance re-runs the live version of that audit in the visitor's browser.

**Used by:** components.html — FEED HEALTH instance (prefix `fh-`, data `feed-data.json`) — banked and used in the same run, Dec 20, 2026. This run's live-feed capability gain: the river now carries its own dead-card detector, so a broken house card gets flagged in the open instead of showing dead.

**Meter note:** no gap closes — feed-health is a client-side detector over the registry already in the build. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the feed-freshness component (newest-verified stamp — prints the registry's generated date + the newest entry's verified date counted from the data itself, so a stale river says so).
