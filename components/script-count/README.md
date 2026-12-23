# COMPONENT — script-count

**What:** A plain count of the script elements actually on the page it runs on. The script counts every script element on that page and prints the classes counted from the page itself: total script elements (script), script elements carrying a src attribute, and script elements carrying text. It is a count of the page's script elements only; it never claims anybody ran one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1260 (builder-update-20min round); built Dec 19, 2026 (builder-update-20min round, following noscript-count).

**Files:** `script-count.html` (tokenized snippet + counting script) · `script-count.css` (reference extract — live rules are the `.script-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the script cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the script elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** script-count is a client-side script count for one page — it counts how many script elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE SCRIPT instance, prefix `scnt-`) + feed.html (working FEED SCRIPT instance, prefix `fscnt-`). Banked Dec 19, 2026 and built/used Dec 19, 2026.

**Meter note:** no gap closes — script-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the style-count component (Idea #1266, a plain count of the style elements actually on the page it runs on, counted from the page itself; a count of the page's style elements only, never a claim anybody saw one; saves/sends nothing).
