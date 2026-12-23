# COMPONENT — skip-link

**What:** The first-Tab jump into the content — the very first element in `<body>`, invisible until it receives keyboard focus, then it appears in place and carries the visitor straight past the shared nav to the page's main content target. On feed.html the target is the river itself (`#feedShell`), so a keyboard or screen-reader visitor lands IN THE FEED on the first Tab + Enter. Banked Dec 17, 2026 (builder-capability-expansion-2h run #11) — the queued-next capability named in back-to-top's README.

**Files:** `skip-link.html` (tokenized snippet — no script, a plain anchor) · `skip-link.css` (reference extract — live rules are the `.skip-link` section in shared `style.css`).

**Usage:**
1. Paste the snippet as the FIRST element in `<body>`, replace every `{{TOKEN}}`.
2. The target element on the host page must carry the matching `id` plus `tabindex="-1"` so focus actually lands there.
3. Point it only at the page's own main content. Never at a door, another page, or anything off-page — this part is same-page navigation only.
4. Keep it focus-only: hidden until focused, never a visible banner.

**Honest scope (printed on the part):** the link moves focus within the page the visitor is already on. It is not a tracker, not a publisher, and saves nothing. It never prints LIVE unverified.

**Used by:** components.html (instance targeting `#main`, the library wrap) + feed.html (instance targeting `#feedShell`, the river — this run's live-feed capability gain: THE FEED is reachable on the first Tab stop). Banked and used in the same run, Dec 17, 2026.

**Meter note:** no gap closes — skip-link is a client-side accessibility pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the countdown component (guarded next-session clock on the live-stage gate pattern).
