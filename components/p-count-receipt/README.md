# COMPONENT — p-count-receipt

**What:** A receipt strip counted only from the p-count instances actually present on the page it runs on. The script scans the page for `.p-count` instances, lists each by box id, and prints the total for that page only. It never prints a house-wide total and never claims anybody read one. It saves nothing and sends nothing. Banked Dec 19, 2026 in the idea surge as Idea #1388 before building; built Dec 19, 2026 (builder-update-20min round, following p-count #1385).

**Files:** `p-count-receipt.html` (tokenized snippet + counting script) · `p-count-receipt.css` (reference extract — live rules are the `.p-count-receipt*` section in shared `style.css`).

**Usage:**
1. Paste the snippet after the p-count instances it receipts, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the instances actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Used by:** components.html (working PAGE RECEIPT instance, prefix `parc-` — on that page it lists the PAGE P instance, prefix `par-`, box `par-box`). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes — p-count-receipt is a client-side receipt pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the div-count components receipt (Idea #1398).
