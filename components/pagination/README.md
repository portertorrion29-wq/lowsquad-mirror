# COMPONENT — pagination

**What:** Numbered page doors for long shelves — a shelf of items is split into pages by the part's own script: it counts the items, deals them a set number to a page, and builds one numbered door per page plus PREV / NEXT. Only the current page's items show; off-page items stay in the DOM hidden — hidden is never deleted. The current door carries `aria-current="page"`, and the status line counts PAGE X OF Y and the item total from the items themselves — never typed in ahead of the build. Banked Dec 17, 2026 (builder-capability-expansion-2h run #14) — the queued-next capability named in the breadcrumbs README.

**Files:** `pagination.html` (tokenized snippet + pager script) · `pagination.css` (reference extract — live rules are the `.pagination*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the long shelf lives, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}` and pick its `{{PAGE_SIZE}}`.
2. Each shelf item is one element carrying class `pagination-item` — any inner markup (a card, a door, a feed tile). Items door to real house pages or verified platform doors only; QA checks them like any other link.
3. Numbered doors and PREV / NEXT are native buttons; arrow keys move between the numbered doors. No drag library, no framework.
4. The part saves nothing, sends nothing, stores nothing, and never prints LIVE unverified.

**Honest scope (printed on the part):** pagination is an on-device viewing pattern for one page's own shelf — it does not fetch, load, or publish anything. Server-side paged shelves ride the same backend meter as everything else.

**Used by:** components.html (working FEED PAGES instance, prefix `pg-`, page size 3, six verified feed doors: THE FEED, LIVE STAGE, CINEMA, MUSIC, RADIO, GAMES) — this run's live-feed capability gain: the feed's own doors now page in place on the library page, counted from the doors themselves. Banked and used in the same run, Dec 17, 2026.

**Meter note:** no gap closes — pagination is a client-side navigation pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the modal-dialog component (an in-page dialog that opens over the page, traps focus, and returns it — stay-inside).
