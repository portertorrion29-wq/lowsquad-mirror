# COMPONENT — input-count

**What:** A plain count of the input elements actually on the page it runs on. The script counts every input element on that page and prints the classes counted from the page itself: total input elements (input), input elements carrying a title attribute, and input elements carrying a type attribute. An input element carries no text content, so no text class is counted. It is a count of the page's input elements only; it never claims anybody typed in or submitted one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-capability-expansion-2h run) — the queued-next named in the hr-count README. Idea #1060.

**Files:** `input-count.html` (tokenized snippet + counting script) · `input-count.css` (reference extract — live rules are the `.input-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the input cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the input elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** input-count is a client-side input count for one page — it counts how many input elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE INPUT instance, prefix `inp-`) + feed.html (working FEED INPUT instance, prefix `finp-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — input-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the select-count component (a plain count of the select elements actually on the page it runs on, counted from the page itself; a count of the page's select elements only, never a claim anybody chose an option in one; saves/sends nothing). Idea #1066 banked in the surge.
