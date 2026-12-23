# COMPONENT — reading-progress

**What:** A slim progress bar counted only from the visitor's own scroll through the page it runs on. As the visitor scrolls, the bar fills and the status prints the percent scrolled — counted live from that visitor's own scroll position on that device (scroll depth over the page's own scrollable height). It never claims the visitor read, understood, or finished anything past that scroll — scrolling is all it can prove, and scrolling is all it prints. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round, capability run #26) — the queued-next named in the bookmark-toggle README. Idea #762 banked in the idea surge before building.

**Files:** `reading-progress.html` (tokenized snippet + scroll script) · `reading-progress.css` (reference extract — live rules are the `.reading-progress*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the progress bar belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the visitor's own scroll on that page, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** reading-progress is a client-side scroll-depth cue for one page — it shows how far the visitor has scrolled that page and claims nothing past that scroll.

**Used by:** components.html (working PAGE PROGRESS instance, prefix `rp-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — reading-progress is a client-side scroll pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the reading-time component (an honest minutes estimate counted from the words actually on the page it runs on — an estimate of the page, never a claim that anybody read it; saves/sends nothing).
