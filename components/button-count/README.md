# COMPONENT — button-count

**What:** A plain count of the buttons actually on the page it runs on. The script counts every button-like element on that page — button elements, input buttons (input type=button/submit/reset/image), link buttons (a elements carrying a btn/button class), and role=button elements — and prints the classes counted from the page itself: total buttons, button elements, input buttons, link buttons, and role-button elements. It is a count of the page's buttons only; it never claims anybody pressed, clicked, or activated anything. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round, capability run #35) — the queued-next named in the form-count README. Idea #830 banked in the idea surge before building.

**Files:** `button-count.html` (tokenized snippet + counting script) · `button-count.css` (reference extract — live rules are the `.button-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the button cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the buttons actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** button-count is a client-side button count for one page — it counts how many buttons that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE BUTTONS instance, prefix `bc-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — button-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the heading-count component (a plain count of the heading elements actually on the page it runs on, counted from the page itself; a count of the page's headings only, never a claim anybody read one; saves/sends nothing).
