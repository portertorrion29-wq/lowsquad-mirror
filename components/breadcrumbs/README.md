# COMPONENT — breadcrumbs

**What:** The you-are-here trail — a short breadcrumb line at the top of a page that names the page's own true place in the house: HOME BASE first, then the real section doors that lead here, then this page itself as the last crumb. The last crumb is not a link (you are already here, `aria-current="page"`); every earlier crumb is a real house door that resolves inside the build. A small script counts the crumbs from the trail itself and paints the status line — the count is never typed in ahead of the build. Banked Dec 17, 2026 (builder-capability-expansion-2h run #13) — the queued-next capability named in the countdown README.

**Files:** `breadcrumbs.html` (tokenized snippet + counting script) · `breadcrumbs.css` (reference extract — live rules are the `.breadcrumbs*` section in shared `style.css`).

**Usage:**
1. Paste the snippet near the top of the page's main content, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. Build the trail from the page's OWN true place: first crumb is HOME BASE (`index.html`), middle crumbs are the real section doors the page belongs to (delete the second-crumb `<li>` for a one-level page, or add one for a deeper page), last crumb is this page's own label with no link.
3. Every ancestor href must resolve to a real page in the build — QA checks them like any other internal link. Never print a trail to a page that does not exist.
4. Crumbs point inside the house only — never off-site, never at a platform.

**Honest scope (printed on the part):** the trail names where the visitor already is and doors them back up the house. It saves nothing, sends nothing, stores nothing, and never prints LIVE unverified.

**Used by:** components.html (working HOUSE TRAIL instance, prefix `crumb-`: HOME BASE › COMPONENTS) + feed.html (working FEED TRAIL instance, prefix `fcrumb-`: HOME BASE › THE FEED) — the feed instance is this run's live-feed capability gain: the river now opens with its own you-are-here trail, so a visitor landing deep in the scroll always sees the way back to HOME BASE in one tap. Banked and used in the same run, Dec 17, 2026.

**Meter note:** no gap closes — breadcrumbs is a client-side navigation pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the pagination component (numbered page doors for long shelves, counted from the pages themselves).
