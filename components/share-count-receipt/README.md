# COMPONENT — share-count-receipt

**What:** A receipt strip counted only from the share-lane instances actually present on the page it runs on. The script scans the page for share-card rows (`.share-card`), copy-button (`.copy-button`), print-button (`.print-button`), download-button (`.download-button`), and save-button (`.save-button`) instances, counts each lane from the instances themselves, and prints each lane's count plus the total. A lane with no instance on the page counts 0, printed plain. It never prints a house-wide share total, a number of shares made, or a number of people reached — a page cannot prove any of those. Banked Dec 18, 2026 (builder-update-20min round, capability run #24) — the queued-next named in the save-button README and on components.html. Idea #750 banked in the idea surge before building.

**Files:** `share-count-receipt.html` (tokenized snippet + counting script) · `share-count-receipt.css` (reference extract — live rules are the `.share-count-receipt*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the receipt belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. Place it AFTER the share-lane instances it counts — the script counts what is on the page when it runs.
3. True lines only (verified house copy, no phone numbers); the part saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** share-count-receipt is a client-side counting pattern for one page — it proves the share lane's size on that page and claims nothing past it.

**Used by:** components.html (working PAGE RECEIPT instance, prefix `scr-` — on that page it counts 1 share row, 1 copy door, 1 print door, 1 download door, and 1 save door, total 5, counted from the page itself). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — share-count-receipt is a client-side receipt pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the bookmark-toggle component (a one-tap on-device bookmark for a page's own door — tap to keep the door on the visitor's own device list, counted only from the visitor's own list, the house never receives it).
