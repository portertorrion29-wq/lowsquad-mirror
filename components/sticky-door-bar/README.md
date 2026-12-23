# COMPONENT — sticky-door-bar

**What:** A slim house bar that stays in view while the visitor scrolls. The bar uses `position: sticky` at the top of the viewport, carries doors only to real house pages, and its status counts DOORS X from the bar's own links — never typed in ahead of the build. Banked Dec 18, 2026 (builder-update-20min round, capability run #18) — the queued-next named in the reveal-on-scroll README.

**Files:** `sticky-door-bar.html` (tokenized snippet + counting script) · `sticky-door-bar.css` (reference extract — live rules are the `.sticky-door-bar*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the bar belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. Every door links only to a real house page or verified platform door; QA checks them like any other link.
3. The part saves nothing, sends nothing, stores nothing, and never prints LIVE unverified — the stage door is labeled LIVE STAGE — THE GUARDED DOOR.

**Honest scope:** sticky-door-bar is a presentational navigation pattern for one page — it does not fetch, publish, or track anything.

**Used by:** components.html (working HOUSE DOORS BAR instance, prefix `sdb-` — five verified house doors: THE FEED, LIVE STAGE — THE GUARDED DOOR, CINEMA / DROPS 64 of 200, RECOVERY, THE ARCADE). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — sticky-door-bar is a client-side presentation pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the copy-button component (a one-tap copy door for a page's own true copy-ready lines, printing COPIED only when the copy actually lands).
