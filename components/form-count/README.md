# COMPONENT — form-count

**What:** A plain count of the forms and form fields actually on the page it runs on. The script counts every form element on that page and every form field on that page (input / select / textarea / button elements) and prints the classes counted from the page itself — total forms, total fields, input fields, select fields, textarea fields, and button elements. It is a count of the page's forms only; it never claims anybody filled, submitted, or sent anything, and it never reads or collects any field value. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round, capability run #34) — the queued-next named in the embed-count README. Idea #819 banked in the idea surge before building.

**Files:** `form-count.html` (tokenized snippet + counting script) · `form-count.css` (reference extract — live rules are the `.form-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the form cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the forms actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** form-count is a client-side form count for one page — it counts how many forms and fields that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE FORMS instance, prefix `fc-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — form-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the button-count component (a plain count of the button and link-button elements actually on the page it runs on, counted from the page itself; a count of the page's buttons only, never a claim anybody pressed one; saves/sends nothing).
