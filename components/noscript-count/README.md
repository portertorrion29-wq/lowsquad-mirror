# COMPONENT — noscript-count

**What:** A plain count of the noscript elements actually on the page it runs on. The script counts every noscript element on that page and prints the classes counted from the page itself: total noscript elements (noscript), noscript elements carrying a title attribute, and noscript elements carrying text. It is a count of the page's noscript elements only; it never claims anybody read one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1254 (builder-update-20min round); built Dec 19, 2026 (builder-update-20min round, following iframe-count).

**Files:** `noscript-count.html` (tokenized snippet + counting script) · `noscript-count.css` (reference extract — live rules are the `.noscript-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the noscript cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the noscript elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** noscript-count is a client-side noscript count for one page — it counts how many noscript elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE NOSCRIPT instance, prefix `nos-`) + feed.html (working FEED NOSCRIPT instance, prefix `fnos-`). Banked Dec 19, 2026 and built/used Dec 19, 2026.

**Meter note:** no gap closes — noscript-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the script-count component (Idea #1260, a plain count of the script elements actually on the page it runs on, counted from the page itself; a count of the page's script elements only, never a claim anybody ran one; saves/sends nothing).
