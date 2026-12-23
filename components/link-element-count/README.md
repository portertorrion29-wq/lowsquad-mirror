# COMPONENT — link-element-count

**What:** A plain count of the link elements actually on the page it runs on. The script counts every link element (the HTML `<link>` element) on that page and prints the classes counted from the page itself: total link elements (link), link elements carrying a title attribute, and link elements carrying text. It is a count of the page's link elements only; it never claims anybody followed one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1277 (builder-update-20min round); built Dec 19, 2026 (builder-update-20min round, following style-count). Distinct from the Dec 18, 2026 `link-count/` component, which counts `a[href]` anchor links (prefixes `lc-`/`flc-`) — this component counts `<link>` elements only, so the folder carries the longer name and the old component is untouched.

**Files:** `link-element-count.html` (tokenized snippet + counting script) · `link-element-count.css` (reference extract — live rules are the `.link-element-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the link-element cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the link elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** link-element-count is a client-side link-element count for one page — it counts how many link elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE LINK ELEMENTS instance, prefix `lnk-`) + feed.html (working FEED LINK ELEMENTS instance, prefix `flnk-`). Banked Dec 19, 2026 and built/used Dec 19, 2026.

**Meter note:** no gap closes — link-element-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the meta-count component (Idea #1283, a plain count of the meta elements actually on the page it runs on, counted from the page itself; a count of the page's meta elements only, never a claim anybody read one; saves/sends nothing).
