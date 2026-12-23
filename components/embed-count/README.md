# COMPONENT — embed-count

**What:** A plain count of the embedded frames actually on the page it runs on. The script counts every embedded frame (`iframe` / `embed` / `object` elements) on that page and prints the classes counted from the page itself — total embeds, iframe embeds, embed elements, object elements, and embeds carrying a source (a `src` or `data` attribute). It is a count of the page's embeds only; it never claims anybody opened one, watched anything, or went anywhere. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round, capability run #33) — the queued-next named in the video-count README. Idea #808 banked in the idea surge before building.

**Files:** `embed-count.html` (tokenized snippet + counting script) · `embed-count.css` (reference extract — live rules are the `.embed-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the embed cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the embeds actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** embed-count is a client-side embed count for one page — it counts how many embedded frames that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE EMBEDS instance, prefix `ec-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — embed-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the form-count component (a plain count of the forms and form fields actually on the page it runs on, counted from the page itself; a count of the page's forms only, never a claim anybody submitted one; saves/sends nothing).
