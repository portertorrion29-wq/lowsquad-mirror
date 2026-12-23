# COMPONENT — heading-count

**What:** A plain count of the headings actually on the page it runs on. The script counts every heading element on that page (h1 / h2 / h3 / h4 / h5 / h6) and prints the classes counted from the page itself: total headings, H1 headings, H2 headings, H3 headings, H4 headings, H5 headings, and H6 headings. It is a count of the page's headings only; it never claims anybody read, followed, or understood anything. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-capability-expansion-2h run #36) — the queued-next named in the button-count README. Idea #841 banked in the idea surge before building.

**Files:** `heading-count.html` (tokenized snippet + counting script) · `heading-count.css` (reference extract — live rules are the `.heading-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the heading cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the headings actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** heading-count is a client-side heading count for one page — it counts how many headings that page carries, in the levels above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE HEADINGS instance, prefix `hc-`) + feed.html (working FEED HEADINGS instance, prefix `fhc-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — heading-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the section-count component (a plain count of the section elements actually on the page it runs on, counted from the page itself; a count of the page's sections only, never a claim anybody read one; saves/sends nothing).
