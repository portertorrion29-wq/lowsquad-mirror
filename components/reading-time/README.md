# COMPONENT — reading-time

**What:** An honest minutes estimate counted from the words actually on the page it runs on. The script counts the words in the page's own visible text and prints an estimate in minutes at the printed reading rate (200 words per minute — the rate is printed on the card itself). It is an estimate of the page — its length — never a claim that anybody read it, spent that time on it, or finished anything. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round, capability run #27) — the queued-next named in the reading-progress README. Idea #773 banked in the idea surge before building.

**Files:** `reading-time.html` (tokenized snippet + counting script) · `reading-time.css` (reference extract — live rules are the `.reading-time*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the length cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}` and print its `{{RATE}}` on the card.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the words actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** reading-time is a client-side page-length estimate for one page — it estimates how long that page is at the printed rate and claims nothing about any reader.

**Used by:** components.html (working PAGE LENGTH instance, prefix `rt-`, rate 200). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — reading-time is a client-side estimate pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the word-count component (a plain count of the words actually on the page it runs on, counted from the page itself and printed with no minutes attached — a count of the page, never a claim about a reader; saves/sends nothing).
