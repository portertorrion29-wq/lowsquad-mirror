# COMPONENT — bookmark-toggle

**What:** A one-tap on-device bookmark for a page's own door. One tap keeps the door on the visitor's own on-device list (localStorage under the instance key, a JSON list of {door, href} built only from the visitor's own taps); tap again removes that door from that list. The status counts only from the visitor's own list read back from storage on that device — this door kept (1) or not kept (0), plus the list total read back. It never prints a house bookmark count or a number of members who kept the door — the house never receives the list and cannot prove either. Banked Dec 18, 2026 (builder-update-20min round, capability run #25) — the queued-next named in the share-count-receipt README. Idea #756 banked in the idea surge before building.

**Files:** `bookmark-toggle.html` (tokenized snippet + toggle script) · `bookmark-toggle.css` (reference extract — live rules are the `.bookmark-toggle*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the bookmark door belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}` and its own `{{KEY}}`.
2. `{{DOOR}}` / `{{HREF}}` name the page's own verified door only. True lines only (verified house copy, no phone numbers).
3. The part saves only on the visitor's own device, sends nothing to the house, and never prints LIVE unverified.

**Honest scope:** bookmark-toggle is a client-side on-device bookmark pattern for one page — it keeps a door in the visitor's own browser storage and claims nothing past the list read back on that device.

**Used by:** components.html (working LIBRARY DOOR instance, prefix `bm-`, key `lowsquad-bookmarks-v1`, door COMPONENTS / components.html). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — bookmark-toggle is a client-side on-device pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the reading-progress component (a slim bar counted only from the visitor's own scroll through the page it runs on — no reading claimed past that scroll, saves/sends nothing).
