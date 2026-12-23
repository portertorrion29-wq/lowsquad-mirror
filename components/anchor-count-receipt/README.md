# COMPONENT — anchor-count-receipt

**What:** A receipt strip counted only from the anchor-count instances actually present on the page it runs on. The script scans the page for `.anchor-count` instances, lists each by box id, and prints the total for that page only. It never prints a house-wide total and never claims anybody read, used, opened, clicked, or followed one. It saves nothing and sends nothing. Banked Dec 19, 2026 in the idea surge as Idea #1419 before building; built Dec 19, 2026 (builder-update-20min round, following anchor-count #1415).

**Files:** `anchor-count-receipt.html` (tokenized snippet + counting script) · `anchor-count-receipt.css` (reference extract — live rules are the `.anchor-count-receipt*` section in shared `style.css`).

**Usage:**
1. Paste the snippet after the anchor-count instances it receipts, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the instances actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Used by:** components.html (working PAGE ANCHOR RECEIPT instance, prefix `arc-` — on that page it lists the PAGE ANCHOR instance, prefix `anc-`, box `anc-box`) + feed.html (working FEED ANCHOR RECEIPT instance, prefix `farc-` — on that page it lists the FEED ANCHOR instance, prefix `fanc-`, box `fanc-box`). Banked and used in the same round, Dec 19, 2026.

**Meter note:** no gap closes — anchor-count-receipt is a client-side receipt pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: a new plain count or receipt in the same honest pattern, named in the run log.
