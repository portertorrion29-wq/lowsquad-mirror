# COMPONENT — print-button

**What:** A one-tap print door for a page's own printable pack. The pack section carries only the page's own true printable lines; the PRINT button opens the browser's own print dialog (`window.print()`). The status counts print dialogs opened this visit from the taps themselves — a dialog opened is NOT a page printed, and the part never claims paper landed. Banked Dec 18, 2026 (builder-update-20min round, capability run #20) — the queued-next named in the copy-button README. Idea #727 banked in the idea surge before building; the #717 receipt-strip idea rides this status line (attempted vs. landed is stated plain: dialogs opened are counted, prints are never claimed).

**Files:** `print-button.html` (tokenized snippet + print script) · `print-button.css` (reference extract — live rules are the `.print-button*` section in shared `style.css`, including the `@media print` rule that keeps the pack clean on paper).

**Usage:**
1. Paste the snippet where the printable pack belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. The pack carries only true, printable house copy (verified doors, verified numbers, the Squad's Rule). No phone numbers, ever.
3. The part saves nothing, sends nothing, stores nothing, and never prints LIVE unverified.

**Honest scope:** print-button is a client-side print pattern for one page — it opens the visitor's own print dialog for what the page itself carries, and claims nothing past the dialog opening.

**Used by:** components.html (working HOUSE PACK instance, prefix `pb-` — the pack carries the three verified house doors, the true-numbers strip Spotify 334 / DROPS 64 of 200 / 204 channels / FB Group 408, Squad House $65K / $0 raised, and the Squad's Rule verbatim). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — print-button is a client-side print pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the download-button component (a one-tap download door for a file the page itself hosts, counted from downloads the browser actually starts).
