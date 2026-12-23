# COMPONENT — link-count

**What:** A plain count of every link actually on the page it runs on. The script counts every link (`a[href]`) on that page and prints the classes counted from the page itself — total links, distinct house doors (relative .html hrefs), distinct outside doors (http/https hrefs), and in-page anchors. It is a count of the page's links only; it never claims anybody followed a link, opened a door, or went anywhere. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-capability-expansion-2h run #30) — the queued-next named in the door-count README.

**Files:** `link-count.html` (tokenized snippet + counting script) · `link-count.css` (reference extract — live rules are the `.link-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the link cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the links actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** link-count is a client-side link count for one page — it counts how many links that page carries, in the classes above, and claims nothing about any visitor. House and outside classes are counted distinct, so they do not sum to the total.

**Used by:** components.html (working PAGE LINKS instance, prefix `lc-`) + feed.html (working FEED LINKS instance, prefix `flc-` — THE FEED's own links counted on the river page itself, this run's live-feed capability gain). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — link-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the image-count component (a plain count of the images actually on the page it runs on, counted from the page itself; a count of the page's images only, never a claim anybody saw one; saves/sends nothing).
