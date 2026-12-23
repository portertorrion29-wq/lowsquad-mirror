# TAB SYSTEM — the house tab bar

Banked Dec 16, 2026 (Torrion's order: "Tabs that people can open up, people can add
tabs — like Google — they can open multiple tabs at a time. A lot of tabs.").
First used the same night on search.html (LOW SQUAD SEARCH).

## What it is
A browser-style tab system in vanilla JS + CSS, no keys, no accounts:
- Tab bar: brand-mark chips with titles, a + NEW TAB button, a × per tab,
  click to switch, the strip scrolls sideways when tabs overflow.
- Each tab holds its own state — one of three kinds:
  - `search` — a scope + query + rendered results (needs `window.LS_INDEX`,
    the house index array of {t, d, h}).
  - `page` — a house page in an iframe. LAZY: the frame's src is set only
    when the tab is first activated, so a dozen open tabs cost one load.
  - `door` — an honest door card for a third-party site that blocks framing:
    a note + a full-window button. NEVER a faked or broken frame.
- A search result spawns its page as a new tab (the "add tabs" flow).
- Persistence: sessionStorage key `lowsquad-search-tabs-v1`, descriptors
  only (no frame contents) — the visitor's own browser session state.

## How to use it on another page
1. Paste the markup from tab-system.html where the tabs belong.
2. Include tab-system.css and tab-system.js.
3. Set `window.LS_INDEX` before the JS if the page needs search tabs.
4. Drive it via `window.LSTABS`: applySearch(scope, query),
   spawnPageTab(href, title), spawnDoorTab(title, url, note), newSearchTab().

## QA
Open the host page with `#tabtest` appended: the system opens 12 page tabs
plus a door tab, switches, closes 3, and prints a PASS/FAIL line into
#tabtestResult.
